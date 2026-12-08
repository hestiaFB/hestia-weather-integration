"""The measuring beta: a cheap hourly reading of what Hestia Weather keeps, and the count of live objects for the diagnostics."""
import tempfile
import unittest

try:
    from homeassistant.config_entries import ConfigEntries, ConfigEntry, ConfigEntryState
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers import device_registry as dr, entity_registry as er
except ImportError:
    raise unittest.SkipTest('Home Assistant is not installed')

from custom_components.hestia_weather import memory_watch
from custom_components.hestia_weather.coordinator import HestiaWeatherCoordinator


class MemoryWatchTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.hass = HomeAssistant(self.temp.name)
        self.hass.config_entries = ConfigEntries(self.hass, {})
        await self.hass.config_entries.async_initialize()
        dr.async_setup(self.hass)
        await dr.async_load(self.hass)
        await er.async_load(self.hass)
        self.hass.states.async_set('weather.home', 'sunny', {})
        entry = ConfigEntry(domain='hestia_weather', title='Maison', unique_id='maison', version=1, minor_version=1, source='user',
                            data={}, options={'weather_entity': 'weather.home'}, discovery_keys={}, subentries_data=[])
        self.hass.config_entries._entries[entry.entry_id] = entry
        entry._async_set_state(self.hass, ConfigEntryState.SETUP_IN_PROGRESS, None)
        entry.runtime_data = HestiaWeatherCoordinator(self.hass, entry)

    async def asyncTearDown(self):
        await self.hass.async_stop()
        self.temp.cleanup()

    async def test_a_reading_counts_without_copying(self):
        now = memory_watch.reading(self.hass)
        self.assertEqual(now['places'], 1)
        self.assertGreaterEqual(now['coordinators_alive'], 1)
        self.assertIn('Maison', now['by_place'])
        self.assertIn('detection_kept', now['caches'])
        self.assertTrue(all(isinstance(v, (int, dict)) for v in now['by_place']['Maison'].values()))

    async def test_readings_are_capped_to_a_week(self):
        memory_watch.async_setup_memory_watch(self.hass)
        kept = self.hass.data[memory_watch._KEY]
        self.assertEqual(kept.maxlen, 24 * 7)

    def test_objects_are_counted_by_type(self):
        counted = memory_watch.objects_by_type(5)
        self.assertLessEqual(len(counted['top']), 5)
        self.assertGreater(counted['total'], 0)
