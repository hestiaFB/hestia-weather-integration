"""What each extension gives a place right now, for the panel's Extensions page (« Chez vous, en ce moment »).

Read from the same readers as the card, in the panel's language: one line for the list, a few rows for the extension's own page.
Nothing here is decided nor kept; an extension that is not chosen for the place has no entry."""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from typing import Any, Callable, Mapping
from zoneinfo import ZoneInfo

from . import fire, open_meteo, polleninfo, river, water, waqi
from .brief import read_vigilance
from .i18n import t
from .lightning import Lightning
from .settings import Settings
from .view import AirPanel, _air


@dataclass(frozen=True)
class Now:
    """What one extension says now."""
    line: str
    """« Moyen, 2 sur 6 », under its name in the list."""
    rows: tuple[tuple[str, str, str], ...] = ()
    """(label, detail, value) on its page."""
    ok: bool = True
    """False when it is chosen but does not answer."""

    def as_dict(self) -> dict[str, Any]:
        return {"line": self.line, "rows": [list(r) for r in self.rows], "ok": self.ok}


def _silent() -> Now:
    return Now(t("Ne répond pas pour le moment"), (), False)


def _index(panel: AirPanel) -> tuple[str, str]:
    """The level's word and « 2 sur 6 »; the worst measure when the overall index is missing."""
    seen = panel.primary if panel.primary is not None and panel.primary.value is not None else panel.worse.reading if panel.worse else None
    if seen is None or seen.value is None:
        return "", ""
    return seen.label, t("{value} sur {scale}", value=int(seen.value), scale=panel.scale)


def _top(panel: AirPanel) -> str:
    """The pollutants or species that weigh most today: « Ozone, Particules PM10 »; "" when nothing stands out."""
    levels = [(d.label, d.reading.value) for d in panel.details if d.reading.unit is None and d.reading.value is not None and not d.reading.stale]
    worst = max((v for _, v in levels), default=0)
    if worst <= (1 if panel.scale == 6 else 0):
        return ""
    names = [label for label, value in levels if value == worst]
    return ", ".join(t(n) for n in names) if len(names) <= 2 else ""


def _panels(today: tuple[AirPanel, ...], tomorrow: tuple[AirPanel, ...], kind: str) -> Now:
    now = next((p for p in today if p.kind == kind), None)
    next_day = next((p for p in tomorrow if p.kind == kind), None)
    word, index = _index(now) if now is not None else ("", "")
    if now is None or not word:
        return _silent()
    top = _top(now)
    details = " · ".join(x for x in (now.zone, top, t("ancien : publié il y a plus de 48 h") if now.stale else "") if x)
    rows = [(t("Aujourd’hui"), details, f"{word}, {index}")]
    if next_day is not None:
        later, later_index = _index(next_day)
        rows.append((t("Demain"), t("Donné par Open-Meteo") if next_day.source == open_meteo.NAME else "", f"{later}, {later_index}" if later else t("Pas encore publié")))
    return Now(f"{word}, {index}", tuple(rows), not now.stale)


def readings(get: Callable[[str], Any], settings: Settings, now: datetime, zone: ZoneInfo, platforms: Mapping[str, str],
             lightning: Lightning | None = None, air_forecast: open_meteo.Data | None = None, latitude: float | None = None,
             longitude: float | None = None, wind_from: float | None = None, forecast: tuple[int, int, str] | None = None) -> dict[str, Now]:
    """By extension (catalogue id, Atmo France split in « atmo-air » and « atmo-pollen »).

    `forecast`: how many hours and days the weather service gave, and when (« il y a 4 min »)."""
    out: dict[str, Now] = {}
    service = platforms.get(settings.weather_entity or "")
    if service in ("meteo_france", "pirateweather"):
        if forecast is None:
            out[service] = _silent()
        else:
            hours, days, when = forecast
            out[service] = Now(t("Prévisions reçues {when}", when=when),
                                   ((t("Prévisions"), t("{hours} heures, {days} jours", hours=hours, days=days), when),))
    if settings.vigilance_entity and platforms.get(settings.vigilance_entity) == "meteo_france":
        official = read_vigilance(settings, get, now, platforms)
        row = (t("Vigilance officielle"), "", t("Indisponible") if official is None else official.text if official.level else t("Aucune vigilance"))
        before = out.get("meteo_france")
        out["meteo_france"] = Now(before.line, (*before.rows, row), before.ok) if before else Now(row[2], (row,), official is not None)

    place, read = waqi.overlay(settings, get, air_forecast, now, zone)
    today, tomorrow = _air(read, place, now, zone, False), _air(read, place, now, zone, True)
    if settings.air_source == "waqi":
        if settings.waqi.get("waqi_air_entity"):
            out["waqi"] = _panels(today, tomorrow, "air")
    elif settings.air_source != "none" and settings.atmo.get("atmo_air_entity"):
        out["atmo-air"] = _panels(today, tomorrow, "air")
    if settings.pollen_source == "legacy":
        if settings.pollens:
            out[polleninfo.provider(settings)] = _panels(today, tomorrow, "pollen")
    elif settings.pollen_source != "none" and settings.atmo.get("atmo_pollen_entity"):
        out["atmo-pollen"] = _panels(today, tomorrow, "pollen")

    if settings.lightning_entity and lightning is not None:
        out["blitzortung"] = _lightning(lightning, now)
    if settings.water_restriction_entity:
        seen = water.read(get, settings)
        out["vigieau"] = Now(seen.text, ((t("Restrictions d’eau"), "", seen.text),)) if seen else _silent()
    if settings.fire_entity:
        fires = fire.read(get, settings, latitude, longitude, wind_from)
        around = t("Dans un rayon de {km} km", km=round(fires.radius)) if fires and fires.radius else ""
        out["pyroveille"] = Now(fires.text, ((t("Feux signalés"), around, fires.text),)) if fires else _silent()
    if settings.river_entity:
        flow = river.read(get, settings)
        out["crueveille"] = Now(flow.text, ((flow.station or t("Rivière"), flow.measure, flow.label),)) if flow else _silent()
    return out


def _lightning(seen: Lightning, now: datetime) -> Now:
    if not seen.available:
        return _silent()
    if seen.text:
        ago = max(0, round((now.timestamp() - seen.last) / 60)) if seen.last is not None else None
        return Now(seen.text, ((seen.text, t("{count} éclairs en 20 min", count=seen.count) if seen.count > 1 else t("{count} éclair en 20 min", count=seen.count),
                                    t("il y a {duration}", duration=t("{n} min", n=ago)) if ago else ""),))
    text = t("Plus d’éclair depuis {minutes} min.", minutes=max(1, round((now.timestamp() - max(s.at for s in seen.hour)) / 60))) if seen.hour else t("Aucun éclair dans l’heure.")
    # Said beside a name, without its full stop.
    return Now(text.rstrip("."), ((t("Éclairs"), "", text.rstrip(".")),))
