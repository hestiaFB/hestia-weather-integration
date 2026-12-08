"""A measuring beta: what Hestia Weather keeps in memory, noted every hour, to find why a small box fills up over days.

Every hour, a cheap reading (sizes and counts only, a few milliseconds on the event loop) goes to the log and to a list of
the last readings, shown in « Télécharger les diagnostics ». The count of every live object by type, which walks the whole
memory, is only made when the diagnostics are downloaded, in a worker thread.
"""
from __future__ import annotations

from collections import Counter, deque
from datetime import timedelta
import gc
from typing import Any
import weakref

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from .const import DOMAIN, LOGGER

INTERVAL = timedelta(hours=1)
KEPT = 24 * 7
"""A week of hourly readings: about 1 kB each, so well under 1 MB in all, and never more."""
_KEY = f"{DOMAIN}_memory_watch"

COORDINATORS: weakref.WeakSet[Any] = weakref.WeakSet()
"""Every place's coordinator still alive: more than the places configured means an old one is kept after a reload."""
SUBSCRIPTIONS = Counter()
"""Card subscriptions open, by command (websocket.py)."""


def _rss_mb() -> float | None:
    """The whole Home Assistant process, as the system sees it."""
    try:
        with open("/proc/self/status", encoding="ascii") as status:
            for line in status:
                if line.startswith("VmRSS:"):
                    return round(int(line.split()[1]) / 1024, 1)
    except OSError:
        return None
    return None


def _changes(series: dict[str, list[Any]]) -> int:
    return sum(len(rows) for rows in series.values())


def _place(c: Any) -> dict[str, Any]:
    data = c.data
    return {
        "history": _changes(c.history), "rain_history": _changes(c.rain_history), "statistics": len(c.statistics),
        "hours": len(c.hours), "days": len(c.days), "forecast_rows": sum(len(r) for r in c.forecast_rows.values()),
        "strikes": len(c.strikes), "listeners": len(getattr(c, "_listeners", {})), "stop_listeners": len(c._stop_listeners),
        "languages": {k: n for k, n in c._languages.items() if n}, "views": len(data.views) if data else 0,
        "records_listeners": len(c._records_listeners), "station_months": len(c.station_months), "place_months": len(c.place_months),
        "shade_cells": len(c.shade), "alerts": len(c.watch.states()),
    }


def _caches() -> dict[str, int]:
    from .engine import atmo, detection, series, station, station_place
    return {"detection_kept": len(detection._kept), "series_bars": len(series._bars), "series_joined": len(series._joined),
            "series_converted": len(series._converted), "series_held": len(series._held), "station_sorted": len(station._sorted),
            "atmo_normal": atmo._normal.cache_info().currsize, "station_wall": station_place.wall_window.cache_info().currsize}


def reading(hass: HomeAssistant) -> dict[str, Any]:
    """One cheap reading: sizes and counts, nothing copied."""
    loaded = [e for e in hass.config_entries.async_entries(DOMAIN) if getattr(e, "runtime_data", None) is not None]
    api = hass.data.get("hestia_weather_api")
    return {
        "at": dt_util.utcnow().isoformat(timespec="minutes"),
        "rss_mb": _rss_mb(),
        "places": len(loaded), "coordinators_alive": len(COORDINATORS),
        "subscriptions": dict(SUBSCRIPTIONS),
        "bricks_linked": sum(getattr(api, "_links", {}).values()) if api else 0,
        "bus_listeners": sum(hass.bus.async_listeners().values()),
        "tasks": len(getattr(hass, "_tasks", ())), "background_tasks": len(getattr(hass, "_background_tasks", ())),
        "gc_objects_tracked": sum(gc.get_count()),
        "caches": _caches(),
        "by_place": {e.title: _place(e.runtime_data) for e in loaded},
    }


def objects_by_type(limit: int = 40) -> dict[str, Any]:
    """Every live object counted by type (a worker thread: it walks the whole memory), and Hestia Weather's own apart."""
    counts: Counter[str] = Counter()
    ours: Counter[str] = Counter()
    for obj in gc.get_objects():
        kind = type(obj)
        module = kind.__dict__.get("__module__")
        module = module if isinstance(module, str) else "builtins"
        name = f"{module}.{kind.__qualname__}"
        counts[name] += 1
        if module.startswith("custom_components.hestia_weather"):
            ours[name] += 1
    return {"total": sum(counts.values()), "top": dict(counts.most_common(limit)), "hestia_weather": dict(ours.most_common(limit))}


@callback
def async_setup_memory_watch(hass: HomeAssistant) -> None:
    if _KEY in hass.data:
        return
    readings: deque[dict[str, Any]] = deque(maxlen=KEPT)
    hass.data[_KEY] = readings

    @callback
    def note(_: Any = None) -> None:
        try:
            now = reading(hass)
        except Exception as err:  # noqa: BLE001 - a measure must never disturb the weather
            LOGGER.debug("Memory reading failed: %s", err)
            return
        readings.append(now)
        places = now["by_place"]
        LOGGER.warning("Mesure mémoire : processus %s Mo, %s lieu(x), %s calculateur(s) en vie, abonnements %s, écouteurs %s, "
                       "tâches %s, historique %s relevés, caches %s", now["rss_mb"], now["places"], now["coordinators_alive"],
                       now["subscriptions"], now["bus_listeners"], now["tasks"] + now["background_tasks"],
                       sum(p["history"] + p["rain_history"] for p in places.values()), now["caches"])

    async_track_time_interval(hass, note, INTERVAL, cancel_on_shutdown=True)
    hass.loop.call_later(300, note)


def readings_of(hass: HomeAssistant) -> list[dict[str, Any]]:
    return list(hass.data.get(_KEY) or ())


