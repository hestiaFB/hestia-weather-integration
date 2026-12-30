"""What each extension says now, for the panel's Extensions page (engine/extension_now.py)."""
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from zoneinfo import ZoneInfo

from engine import extension_now, lightning
from engine.i18n import speaking
from engine.settings import Settings

ZONE = ZoneInfo("Europe/Paris")
NOW = datetime(2026, 12, 30, 12, 0, tzinfo=timezone.utc)


def state(value, **attributes):
    return SimpleNamespace(state=value, attributes=attributes, last_updated=NOW, last_reported=NOW)


def read(states, options, **extra):
    full = {k: SimpleNamespace(**{**vars(v), "entity_id": k}) for k, v in states.items()}
    settings = Settings.from_options({"weather_entity": "weather.maison", **options})
    return extension_now.readings(full.get, settings, NOW, ZONE, extra.pop("platforms", {}), **extra)


def test_nothing_chosen_says_nothing():
    assert read({}, {}) == {}


def test_forecast_and_vigilance_of_meteo_france():
    chosen = {"vigilance_entity": "sensor.vigilance"}
    states = {"sensor.vigilance": state("Jaune", attribution="Données fournies par Météo-France", Vent="Jaune")}
    platforms = {"weather.maison": "meteo_france", "sensor.vigilance": "meteo_france"}
    seen = read(states, chosen, platforms=platforms, forecast=(48, 14, "il y a 4 min"))["meteo_france"]
    assert seen.line == "Prévisions reçues il y a 4 min"
    assert seen.rows[0] == ("Prévisions", "48 heures, 14 jours", "il y a 4 min")
    assert seen.rows[1][0] == "Vigilance officielle" and "ent" in seen.rows[1][2]
    # The forecast has not come yet: said, never invented.
    late = read({}, {}, platforms={"weather.maison": "pirateweather"})["pirateweather"]
    assert not late.ok and late.line == "Ne répond pas pour le moment"
    # Another weather service has no page.
    assert read({}, {}, platforms={"weather.maison": "met"}, forecast=(1, 1, "")) == {}


ATMO = {"atmo_air_entity": "sensor.air", "atmo_air_tomorrow_entity": "sensor.air_j1", "atmo_pm10_entity": "sensor.pm10", "atmo_o3_entity": "sensor.o3",
        "atmo_pollen_entity": "sensor.pollen"}


def test_atmo_air_and_pollens_are_two_readings():
    zone = {"Nom de la zone": "Exemple", "Date de mise à jour": "2026-12-30T08:00:00"}
    states = {"sensor.air": state("2", **zone), "sensor.air_j1": state("1", **zone), "sensor.pm10": state("2", **zone), "sensor.o3": state("1", **zone),
              "sensor.pollen": state("1", **zone)}
    seen = read(states, ATMO)
    assert seen["atmo-air"].line == "Moyen, 2 sur 6"
    assert seen["atmo-air"].rows[0][0] == "Aujourd’hui" and "Exemple" in seen["atmo-air"].rows[0][1] and "PM10" in seen["atmo-air"].rows[0][1]
    assert seen["atmo-air"].rows[1] == ("Demain", "", "Bon, 1 sur 6")
    assert seen["atmo-pollen"].line == "Très faible, 1 sur 6"
    # One theme off: only that one goes.
    assert set(read(states, {**ATMO, "pollen_source": "none"})) == {"atmo-air"}
    assert set(read(states, {**ATMO, "air_source": "none"})) == {"atmo-pollen"}
    with speaking("en"):
        assert read(states, ATMO)["atmo-air"].line == "Fair, 2 out of 6"


def test_a_silent_or_old_source_is_said():
    assert read({"sensor.air": state("unavailable")}, ATMO)["atmo-air"].line == "Ne répond pas pour le moment"
    old = read({"sensor.air": state("2", **{"Date de mise à jour": (NOW - timedelta(days=3)).isoformat()})}, ATMO)["atmo-air"]
    assert not old.ok and "48 h" in old.rows[0][1]


def test_species_pollens_keep_their_own_scale():
    options = {"pollen_source": "legacy", "pollen_provider": "irm_kmi", "pollens": [{"id": "sensor.grass"}]}
    assert read({"sensor.grass": state("orange", friendly_name="Graminées")}, options)["irm_kmi"].line == "Modéré, 2 sur 4"


def test_lightning_calm_far_and_silent():
    chosen, at = {"lightning_entity": "sensor.d"}, NOW.timestamp()
    seen = lambda strikes, ok=True: read({}, chosen, lightning=lightning.read(strikes, at, ok))["blitzortung"]  # noqa: E731
    assert seen([]).line == "Aucun éclair dans l’heure"
    assert seen([lightning.Strike(at - 1800, 40)]).line == "Plus d’éclair depuis 30 min"
    far = seen([lightning.Strike(at - 120, 45, 0.0)])
    assert far.line == "Orage au loin : 45 km au nord" and far.rows[0][1:] == ("1 éclair en 20 min", "il y a 2 min")
    assert not seen([], False).ok


def test_water_fire_and_river():
    options = {"water_restriction_entity": "sensor.w", "fire_entity": "binary_sensor.f", "river_entity": "binary_sensor.r"}
    states = {"sensor.w": state("Pas de restriction"), "binary_sensor.f": state("off", radius_km=30, alerts=[]),
              "binary_sensor.r": state("off", risk_level="clear", station_name="La Loire à Orléans", water_level_m=2.1)}
    seen = read(states, options)
    assert seen["vigieau"].line == "Pas de restriction d’eau"
    assert seen["pyroveille"].line == "Aucun feu signalé dans le secteur" and seen["pyroveille"].rows[0][1] == "Dans un rayon de 30 km"
    assert seen["crueveille"].rows[0] == ("La Loire à Orléans", "2,10 m", "Rien à signaler")
    assert not any(r.ok for r in read({}, options).values())
