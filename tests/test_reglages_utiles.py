"""Every question of the panel serves something, and says what (Frank, 30 December 2026)."""
from __future__ import annotations

import ast
import json
import re
from dataclasses import fields
from pathlib import Path

import pytest

from engine.detection import NETATMO, STATION_FIELDS, STATION_MODELS, needless, station_groups
from engine.local import READINGS
from engine.settings import Settings

ROOT = Path(__file__).parent.parent / "custom_components" / "hestia_weather"
# Where a setting is chosen, said or stored: naming it there does not make it useful.
ASKED_IN = {"draft.py", "config_flow.py", "panel.py", "engine/settings.py", "engine/detection.py", "engine/health.py", "engine/families.py",
            "engine/i18n_en.py", "engine/i18n_de.py"}
# Settings that only say how the others were chosen, or how the station is described.
CHOICES = {"station_model", "station_device_id", "atmo_area", "atmo_pollen_area", "waqi_station", "waqi_place", "pollen_provider"}


def constant(name: str) -> set[str]:
    """The keys of a dictionary of draft.py, read without Home Assistant."""
    for node in ast.parse((ROOT / "draft.py").read_text(encoding="utf-8")).body:
        if isinstance(node, ast.Assign) and any(isinstance(x, ast.Name) and x.id == name for x in node.targets):
            return {k.value for k in node.value.keys}
    raise AssertionError(name)


def readers() -> str:
    return "\n".join(p.read_text(encoding="utf-8") for p in ROOT.rglob("*.py") if str(p.relative_to(ROOT)) not in ASKED_IN)


def test_every_station_sensor_asked_is_read() -> None:
    source = readers()
    asked = {f for model in STATION_MODELS for _, _, group in station_groups(model) for f in group}
    assert asked == set(STATION_FIELDS)
    values = {setting: name for name, (setting, _) in READINGS.items()}
    for field in asked:
        name = values.get(field)
        read = f"settings.{field}" in source or name is not None and re.search(rf'value\("{name}"\)', source)
        assert read, f"{field} is asked and read by nothing"


def test_every_other_setting_is_read() -> None:
    source = readers()
    for name in {f.name for f in fields(Settings)} - set(STATION_FIELDS) - CHOICES - {"event_rain_entity", "atmo", "waqi", "station_notes"}:
        assert re.search(rf"\b{name}\b", source), f"{name} is kept and read by nothing"


@pytest.mark.parametrize("lang", ["fr", "en", "de"])
def test_every_station_sensor_says_what_it_is_for(lang: str) -> None:
    words = json.loads((ROOT / "translations" / f"{lang}.json").read_text(encoding="utf-8"))
    for part in ("config", "options"):
        said: dict[str, str] = {}
        for section in words[part]["step"]["station_sensors"]["sections"].values():
            assert set(section["data"]) == set(section["data_description"])
            said |= section["data_description"]
        assert set(said) == set(STATION_FIELDS) and all(said.values())


def test_every_source_says_what_it_is_for() -> None:
    source = (ROOT / "draft.py").read_text(encoding="utf-8")
    asked = set(re.findall(r'self\._field\("(\w+)"', source))
    assert asked and asked <= constant("USE")


def test_the_rain_of_the_event_is_no_longer_asked_but_its_answer_stays() -> None:
    assert "event_rain_entity" not in STATION_FIELDS
    kept = Settings.from_options({"weather_entity": "weather.home", "event_rain_entity": "sensor.event"})
    assert kept.event_rain_entity == "sensor.event" and "sensor.event" not in kept.entity_ids()


def test_a_question_worked_out_alone_is_left_out() -> None:
    station = {"temperature_entity": "sensor.t", "humidity_entity": "sensor.h", "wind_gust_entity": "sensor.g", "rain_total_entity": "sensor.r"}
    alone = ("daily_rain_entity", "rain_24h_entity", "weekly_rain_entity", "monthly_rain_entity", "yearly_rain_entity", "max_daily_gust_entity",
             "temperature_trend_entity", "dew_point_entity")
    for field in alone:
        assert needless(field, station)
        # Chosen or recognised, it stays on the screen; nor can anything be worked out from an empty station.
        assert not needless(field, {**station, field: "sensor.x"}) and not needless(field, station, ["sensor.x"]) and not needless(field, {})
    # Without the history, only the dew point is worked out.
    assert [f for f in alone if needless(f, {**station, "station_history": False})] == ["dew_point_entity"]
    for field in ("temperature_entity", "wind_speed_entity", "rain_rate_entity", "pressure_entity", "illuminance_entity"):
        assert not needless(field, station)


def test_the_sun_and_the_season_are_asked_only_when_they_change_something() -> None:
    assert needless("sun_entity", {}) and needless("sun_entity", {"sun_entity": "sun.sun"}) and not needless("sun_entity", {"sun_entity": "sun.other"})
    assert needless("sun_elevation_entity", {}) and not needless("sun_elevation_entity", {"sun_elevation_entity": "sensor.sun"})
    assert needless("season_entity", {}) and not needless("season_entity", {}, ["sensor.season"])


def test_netatmo_keeps_its_questions() -> None:
    assert {f for _, _, group in station_groups(NETATMO) for f in group} <= set(STATION_FIELDS)
