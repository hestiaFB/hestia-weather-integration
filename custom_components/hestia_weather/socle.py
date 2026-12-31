"""Hestia-FB shared panel (socle v1): one sidebar entry « Hestia-FB » for every installed Hestia-FB brick.

Copied unchanged into each brick from hestia-ecosysteme/socle/ (see ECOSYSTEME.md § 8).
Several copies may run side by side: the newest one shows the panel and every brick
registers with it. Registrations are plain dicts, so copies of different versions
understand each other; no brick ever reads another brick's settings.
"""
from __future__ import annotations

import asyncio
import hashlib
import inspect
import logging
import math
import uuid
from pathlib import Path
from urllib.parse import unquote, urlsplit

import voluptuous as vol
from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.panel_custom import async_register_panel
from homeassistant.helpers import area_registry as ar, floor_registry as fl
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.storage import Store

from .engine import legacy

SOCLE_VERSION = (1, 31)
# Which copy of a same version is the newest: written by copier.sh when the socle changes (EMPREINTE), equal in ui.ts.
SOCLE_BUILD = "20261231.1208"
# 1.1: an optional `tab`, the tab's own name when it is not the brick's (« Météo » for Hestia Weather).
# 1.2: async_register_card, the brick's card on every dashboard, also as a dashboard resource.
# 1.3: the home page says « À découvrir » and « Voir » for the bricks not installed (same contract as 1.2).
# 1.4: guarded card bundles, extra module only as fallback, encoded resource migration.
# 1.5: the sidebar entry can be hidden (`set_sidebar`, kept in .storage); the panel itself stays reachable by its address.
# 1.6: grouped navigation and optional brick `navigation=1` capability; older bricks keep their overview link.
# 1.7: full-height shell and a persisted HA/Hestia-FB theme preference.
# 1.8: Weather navigation=2 groups its configuration under general settings, like Comfort.
# 1.9: HA themes keep visible structural outlines even when divider-color equals the page background.
# 1.10: a brick's first link is « Accueil »; Comfort navigation=2 adds « Bilan du logement » under it.
# 1.11: the Hestia-FB logo heads the menu (and the mobile bar).
#       Same contract, later fixes: the panel settings are written one at a time; the bricks' states are read together.
# 1.12: the panel is at /hestia (the former address leads there); the menu names each brick by its tab; ui.ts gives every brick the
#       same pages (pageHead, todoFrame, itemsFrame, stepMenu, stepFooter, extensionsFrame, versionsFrame).
#       A brick with `navigation: 3` also has its « Extensions » page (/hestia/<brique>/extensions): extensionCard, removeBlock.
# 1.13: the hub speaks Home Assistant's language (i18n.ts: t(), one dictionary per language; English for any other).
# 1.14: a brick's status may take the hub's language as a second argument: status(hass, language).
# 1.15: every technical name says Hestia-FB: websocket `hestia/…`, .storage/hestia_socle, the « hestia » appearance.
#       The former names live in the brick's legacy.py only: its migration carries the settings over.
# 1.16: a brick may give `migration(hass)`: the home page shows « Passage au nom Hestia » until every step is done and
#       the user closes it (`hestia/close_migration`, kept with the panel settings).
# 1.17: the hub speaks German (i18n-de.ts); a word a brick's dictionary lacks is read in English, not French.
# 1.18: ui.ts detectedFrame and askUrl: the integrations found but not read yet, « Demander » opens the brick's extension.yml form.
# 1.19: ui.ts noteBox and noteTag, the purple dotted « Encart d'information » (--nk-note, --nk-note-bg): something to read, hub only.
# 1.20: a brick may give its own `menu` ([[path, label, icon], …], CAHIER-HUB.md § 5): the hub shows it as is; ui.ts listSection,
#       listRow and saveBar, the lists and the save bar every page shares.
# 1.21: the structure answers at the touch: ☰ opens Home Assistant's menu, the bar's title opens the Hestia-FB drawer
#       (slides, pushed back with a finger), other bricks' groups fold; rows wait busy, the save bar says « Enregistré »,
#       tabs fade at the edge; common motion tokens (ETAT-DES-LIEUX-HUB.md § 7). No change to the bricks' contract.
# 1.22: the newest copy on the page gives every brick its pages (ETAT-DES-LIEUX-HUB.md § 9): a brick's tab imports ui.ts through
#       hub.ts, which takes the newest ui.ts loaded; ui.ts only ever adds. Of two copies of one version, the later SOCLE_BUILD
#       shows the panel. A brick still under its former name (socle 1.14, `niak_socle`) is listed in the hub, never shows its own.
#       The hub's script and the brick's tab are served at an address of their content (/hestia-socle/<domain>/<version>.<build>-<sum>/):
#       a cache that kept an older script under the brick's address (browser, or a proxy ignoring ?v=) can no longer leave
#       the page blank (another element name) nor an old tab in a new hub. A copy whose script on disk does not define its
#       own element (a file left from another version) never shows the panel: another brick's copy shows it.
# 1.23: quicker at the click (hestia-ecosysteme/docs/PLAN-OPTIMISATION-HUB.md): the hub no longer redraws at every change of
#       state in the home, only for its language and theme, and hands the open tab its new `hass` directly; the tab's
#       address object only changes with the address. ui.ts hassChanged(): a tab redraws only for the entities it shows.
#       The hub's fonts in woff2 (TTF kept as a fallback). No change to the bricks' contract.
# 1.24: the home page shows each brick as a door: its colour, its icon, the key figure of its summary, its state and
#       version; the links between bricks drawn as a small map. No change to the bricks' contract.
# 1.25: « Ma maison », one description of the home kept by the socle (.storage/hestia_home) and read by every brick
#       (async_home, version 1): its rooms (Home Assistant's areas, and rooms only Hestia knows), their surface, height,
#       window sides and heating, and the questions about the whole house. Written from the panel's « Ma maison » page;
#       a brick may hand over what it already knows (async_seed_home, never over an answer) and change one room
#       (async_set_room). Each change is announced (SIGNAL_HOME). Only « Ajouter une pièce » may create an area, at the
#       user's request; an area is never renamed nor removed. An added part: the bricks' contract is otherwise unchanged.
# 1.26: « Ma maison » asks more (still version 1, only added answers): the real energy label (dpe), the ventilation, when
#       the home is lived in (occupation), how old the insulation work is (travaux_age), and two more main heatings
#       (« clim » air-to-air heat pump, « plancher » electric floor heating). A brick reading `house` ignores an answer
#       it does not know; an older copy keeps them as they are.
# 1.27: a room may be « open to » another (a kitchen open to the living room): one space, its surface said once, its
#       heating that of the room it opens to. Each room gives `open_to` (None, or the id of the room it opens to) and
#       `space` (the id of its space's first room); the home gives `spaces`. Still version 1, only added keys.
# 1.29: a registration may say `complement_of` (a brick's domain): it adds to that brick and is not one itself (« Veilleur
#       malgré lui », a visual add-on of Hestia Weather). No door, no place on the map of the bricks nor in their state:
#       one line under « Compléments » on the home page, one link in its brick's menu. An older copy shows it as a brick.
# The shell's custom element carries its version: two copies never fight over one name.
ELEMENT = "hestia-socle-1-31"
KEY = "hestia_socle"
STORE_VERSION = 1
PANEL = "hestia"
# The address before 1.12: still opened from bookmarks, older dashboards and older copies; it leads to PANEL.
LEGACY_PANEL = legacy.PANEL
THEMES = ("ha", "hestia")
TITLE = "Hestia-FB"
ICON = "mdi:home-heart"
LEVELS = ("ok", "action", "unknown")
# Published bricks only: the home page never proposes a brick that does not exist yet.
CATALOGUE = (
    {"domain": "hestia_weather", "name": "Hestia Weather",
     "pitch": "La météo de votre station : prévisions, alertes, qualité de l’air et pollens.",
     "url": "https://github.com/hestiaFB/hestia-weather-integration"},
    {"domain": "hestia_comfort", "name": "Hestia Confort",
     "pitch": "Le confort de chaque pièce et le bon moment pour ouvrir, fermer ou aérer.",
     "url": "https://github.com/hestiaFB/hestia-comfort-integration"},
)
_LOGGER = logging.getLogger(__name__)


async def async_register_brick(hass, brick, shell_url):
    """Register a brick: {domain, name, slug, version, icon, module_url, element, status, legacy_path} and, since 1.1, `tab`.
    A visual add-on of another brick also gives `complement_of`, that brick's domain (1.29)."""
    data = hass.data.setdefault(KEY, {"bricks": {}, "panel": None})
    await _load_settings(hass, data)
    shell_url, brick = await _served(hass, shell_url, brick)
    data["bricks"][brick["domain"]] = {**brick, "socle": SOCLE_VERSION}
    if brick.get("legacy_path"):
        await _legacy_panel(hass, brick, shell_url)
    current = data.get("panel")
    if current is not None and _rank(current) >= (SOCLE_VERSION, SOCLE_BUILD):
        return
    if not await hass.async_add_executor_job(_defines_element, shell_url):
        _LOGGER.error("Le script du panneau Hestia-FB de %s ne définit pas %s : fichier d'une autre version ? "
                      "Réinstallez la brique. Le panneau reste à une autre brique.", brick["domain"], ELEMENT)
        return
    data["panel"] = {"socle": SOCLE_VERSION, "build": SOCLE_BUILD, "shell_url": shell_url, "domain": brick["domain"]}
    _hold_former(hass, shell_url, brick["domain"])
    # Re-registering replaces an older copy's handler: the newest socle answers.
    websocket_api.async_register_command(hass, _ws_overview)
    websocket_api.async_register_command(hass, _ws_set_sidebar)
    websocket_api.async_register_command(hass, _ws_set_theme)
    websocket_api.async_register_command(hass, _ws_close_migration)
    for command in (_ws_home, _ws_home_house, _ws_home_room, _ws_home_add_room, _ws_home_remove_room, _ws_home_aside):
        websocket_api.async_register_command(hass, command)
    await _show_panel(hass, shell_url, data["settings"]["sidebar"])


async def _served(hass, shell_url, brick):
    """The hub's script and the brick's tab at an address of their content, served from this brick's frontend folder.

    The panel asks for an element named after the socle's version: an older script found in a cache under the same
    address would define another name, and Home Assistant shows an empty page without an error. The address changes
    with any script of the folder (hub, tab, card the tab may load next to it).
    """
    if not getattr(hass, "http", None) or not hasattr(hass.http, "async_register_static_paths"):
        return shell_url, brick  # Isolated tests and headless setups have no frontend.
    folder = Path(__file__).parent / "frontend"
    content = await hass.async_add_executor_job(_content, folder)
    base = f"/hestia-socle/{folder.parent.name}/{SOCLE_VERSION[0]}.{SOCLE_VERSION[1]}.{SOCLE_BUILD}-{content}"
    served = hass.data.setdefault(f"{KEY}_served", set())
    if base not in served:
        await hass.http.async_register_static_paths([StaticPathConfig(base, str(folder), True)])
        served.add(base)

    def here(url):
        name = urlsplit(url or "").path.rsplit("/", 1)[-1]
        return f"{base}/{name}" if url and url.startswith("/") and (folder / name).is_file() else url
    return here(shell_url), {**brick, "module_url": here(brick.get("module_url"))}


def _defines_element(shell_url):
    """The hub's script in this brick's folder defines this copy's element; True when it cannot be read here (tests).

    Home Assistant creates the panel's element by name: a script of another version defines another name and the page
    stays empty, without an error (issue #48 of Hestia Confort).
    """
    script = Path(__file__).parent / "frontend" / urlsplit(shell_url).path.rsplit("/", 1)[-1]
    try:
        return ELEMENT.encode() in script.read_bytes()
    except OSError:
        return True


def _content(folder):
    """A short sum of the folder's scripts: the same files, the same address."""
    digest = hashlib.sha256()
    for script in sorted(folder.glob("*.js")):
        digest.update(script.name.encode() + b"\0" + script.read_bytes())
    return digest.hexdigest()[:10]


def _rank(panel):
    """The version, then the build: a copy before 1.22 has no build and loses to any 1.22 of its version."""
    return tuple(panel["socle"]), str(panel.get("build") or "")


def _former(hass):
    """The bricks still under their former name, kept by their own older copy of the socle (1.14 and before)."""
    key = getattr(legacy, "SOCLE_KEY", None)
    return hass.data.get(key, {}).get("bricks", {}) if key else {}


def _hold_former(hass, shell_url, domain):
    """An older copy under the former name finds the panel taken by a newer socle and leaves it alone.

    Before 1.15 the bricks registered under another key: without this, each copy showed /hestia in turn,
    the last one started winning, and the hub of the other one listed only its own brick.
    """
    key = getattr(legacy, "SOCLE_KEY", None)
    if key:
        hass.data.setdefault(key, {"bricks": {}, "panel": None})["panel"] = {"socle": SOCLE_VERSION, "shell_url": shell_url, "domain": domain}


async def _load_settings(hass, data):
    """What the user chose for the whole panel (shared by every brick): sidebar visibility and appearance."""
    if "theme" in data.get("settings", {}):
        return
    stored = None
    try:
        stored = await Store(hass, STORE_VERSION, KEY).async_load()
    except Exception:  # noqa: BLE001 - an unreadable file never keeps the panel from opening
        _LOGGER.warning("Réglages du panneau Hestia-FB illisibles : menu affiché par défaut", exc_info=True)
    settings = stored if isinstance(stored, dict) else {}
    data["settings"] = {"sidebar": data.get("settings", {}).get("sidebar", settings.get("sidebar", True)) is not False,
                        "theme": settings.get("theme") if settings.get("theme") in THEMES else "hestia",
                        "migration_closed": settings.get("migration_closed") is True}


async def _show_panel(hass, shell_url, sidebar):
    """The panel at /hestia, in the sidebar or not: hidden, it stays open to anyone who follows its address."""
    for path in (PANEL, LEGACY_PANEL):
        if frontend.async_panel_exists(hass, path):
            frontend.async_remove_panel(hass, path, warn_if_unknown=False)
    await async_register_panel(hass, frontend_url_path=PANEL, webcomponent_name=ELEMENT,
                               sidebar_title=TITLE if sidebar else None, sidebar_icon=ICON if sidebar else None,
                               module_url=shell_url, require_admin=True)
    # An older copy showed the panel at the former address: it now leads to /hestia, hidden from the sidebar.
    await async_register_panel(hass, frontend_url_path=LEGACY_PANEL, webcomponent_name=ELEMENT, module_url=shell_url,
                               require_admin=True, config={"redirect": f"/{PANEL}"})


def _settings_lock(hass):
    """One write of the panel settings at a time: two quick changes never lose one another."""
    return hass.data.setdefault(f"{KEY}_lock", asyncio.Lock())


async def async_set_sidebar(hass, visible):
    """Show or hide « Hestia-FB » in the sidebar, at once, and remember it."""
    data = hass.data.setdefault(KEY, {"bricks": {}, "panel": None})
    async with _settings_lock(hass):
        await _load_settings(hass, data)
        data["settings"]["sidebar"] = bool(visible)
        await Store(hass, STORE_VERSION, KEY).async_save(dict(data["settings"]))
    if data.get("panel"):
        await _show_panel(hass, data["panel"]["shell_url"], bool(visible))
    return bool(visible)


async def async_set_theme(hass, theme):
    """Remember the hub appearance without changing the Home Assistant theme."""
    if theme not in THEMES:
        raise ValueError("Thème Hestia-FB inconnu")
    data = hass.data.setdefault(KEY, {"bricks": {}, "panel": None})
    async with _settings_lock(hass):
        await _load_settings(hass, data)
        data["settings"]["theme"] = theme
        await Store(hass, STORE_VERSION, KEY).async_save(dict(data["settings"]))
    return theme


async def async_close_migration(hass):
    """« J'ai compris »: the « Passage au nom Hestia » frame is closed for good."""
    data = hass.data.setdefault(KEY, {"bricks": {}, "panel": None})
    async with _settings_lock(hass):
        await _load_settings(hass, data)
        data["settings"]["migration_closed"] = True
        await Store(hass, STORE_VERSION, KEY).async_save(dict(data["settings"]))
    return True


async def _migration(hass, brick):
    """One brick's « Passage au nom Hestia » (socle 1.16), or None: never what keeps the home page from opening."""
    if not callable(brick.get("migration")):
        return None
    try:
        async with asyncio.timeout(5):
            return await brick["migration"](hass)
    except Exception:  # noqa: BLE001 - one brick's failure never hides the others
        _LOGGER.exception("Passage au nom Hestia de %s illisible", brick.get("domain"))
        return None


async def _legacy_panel(hass, brick, shell_url):
    """The brick's former address stays valid, hidden from the sidebar, and leads to its tab.

    It also keeps the « Configurer » button of the integrations page working.
    """
    if frontend.async_panel_exists(hass, brick["legacy_path"]):
        return
    await async_register_panel(hass, frontend_url_path=brick["legacy_path"], webcomponent_name=ELEMENT,
                               module_url=shell_url, require_admin=True,
                               config={"redirect": f"/{PANEL}/{brick['slug']}"},
                               config_panel_domain=brick["domain"])


async def async_register_card(hass, url, version):
    """The brick's card on every dashboard, at the brick's version (`url` without query: /hestia_x-assets/hestia-x-card.js).

    Prefer the dashboard resource collection. YAML collections cannot be edited:
    only there (or on registration failure) use an extra module. Every card bundle
    must wait for home-assistant before executing, including Lit and decorators
    (card-build.mjs), so this fallback and cached older index pages are safe too.
    """
    async def resource(_hass):
        try:
            if await _card_resource(hass, url, f"{url}?v={version}"):
                return
        except Exception:  # noqa: BLE001 - fall back to the guarded card bundle
            _LOGGER.warning("Ressource de tableau de bord %s non enregistrée", url, exc_info=True)
        frontend.add_extra_js_url(hass, f"{url}?v={version}")

    async_at_started(hass, resource)


def _resources(hass):
    """The dashboard resources kept by the user interface; None when they are written in YAML."""
    lovelace = hass.data.get("lovelace")
    resources = lovelace.get("resources") if isinstance(lovelace, dict) else getattr(lovelace, "resources", None)
    return resources if hasattr(resources, "async_create_item") else None


def is_card_resource(candidate, url):
    """Recognize only this local asset, including percent-encoded workarounds."""
    try:
        parsed = urlsplit(str(candidate))
        return not parsed.scheme and not parsed.netloc and unquote(parsed.path) == url
    except ValueError:
        return False


async def _card_resource(hass, url, wanted):
    """One resource for the card, at its current address: created, updated after a new version, duplicates removed."""
    resources = _resources(hass)
    if resources is None:
        return False
    if not getattr(resources, "loaded", True):
        await resources.async_load()
        resources.loaded = True
    mine = [item for item in resources.async_items() if is_card_resource(item.get("url", ""), url)]
    for extra in mine[1:]:
        await resources.async_delete_item(extra["id"])
    if not mine:
        await resources.async_create_item({"res_type": "module", "url": wanted})
    elif mine[0].get("url") != wanted or mine[0].get("type") != "module":
        await resources.async_update_item(mine[0]["id"], {"res_type": "module", "url": wanted})
    return True


async def async_remove_card(hass, url):
    """The card's dashboard resource goes when the brick's last place or room does: nothing left points to it."""
    resources = _resources(hass)
    if resources is None:
        return
    if not getattr(resources, "loaded", True):
        await resources.async_load()
        resources.loaded = True
    for item in [i for i in resources.async_items() if is_card_resource(i.get("url", ""), url)]:
        await resources.async_delete_item(item["id"])


def _speaks(status) -> bool:
    """A status written for socle 1.14 or later takes the hub's language; an older brick's only takes hass."""
    try:
        return len(inspect.signature(status).parameters) >= 2
    except (TypeError, ValueError):
        return False


async def _status(hass, brick, language=None):
    try:
        async with asyncio.timeout(5):
            status = await (brick["status"](hass, language) if _speaks(brick["status"]) else brick["status"](hass))
        level = status.get("level")
        return {"level": level if level in LEVELS else "unknown",
                "summary": str(status.get("summary") or ""),
                "details": [str(d) for d in status.get("details", [])][:6],
                "links": [str(link) for link in status.get("links", [])][:6]}
    except Exception:  # noqa: BLE001 - one brick's failure never hides the others
        _LOGGER.exception("État de %s indisponible", brick.get("domain"))
        return {"level": "unknown", "summary": "État indisponible pour le moment.", "details": [], "links": []}


def _order(brick):
    """The catalogue's order; a brick under its former name takes its new name's place."""
    found = [i for i, c in enumerate(CATALOGUE) if brick["domain"] == c["domain"] or brick.get("name") == c["name"]]
    return (found[0] if found else len(CATALOGUE), brick["name"])


# ---- « Ma maison » (socle 1.25) -------------------------------------------------------------------------------------
# One description of the home for every brick, kept apart from the panel settings. Every copy of the socle from 1.25 reads
# and writes the same file: the cache and the lock live in hass.data, never in this module.
HOME_KEY = "hestia_home"
HOME_FORMAT = 1
SIGNAL_HOME = "hestia_home_updated"
# The house: one answer each. « Je ne sais pas » leaves no answer and marks the question as asked.
HOUSE_CHOICES = {
    "type": ("maison", "mitoyenne", "appartement"),
    "annee": ("avant_1948", "1948_1974", "1975_2000", "2001_2012", "apres_2012"),
    "vitrage": ("simple", "double", "triple"),
    "murs": ("lourds", "legers"),
    # 1.26: « pac » is an air-to-water heat pump, « clim » an air-to-air one, « plancher » an electric floor heating.
    # 1.28: « pac_geo » a ground or water source heat pump (eau-eau, géothermie), hardly tied to the outside air.
    "chauffage": ("poele_granules", "radiateurs", "plancher", "pac", "pac_geo", "clim", "gaz", "fioul", "bois"),
    "eau": ("ballon", "thermodynamique", "chaudiere", "solaire"),
    # 1.26: the real energy label when known, the ventilation, when the home is lived in, how old the insulation work is.
    "dpe": ("A", "B", "C", "D", "E", "F", "G"),
    "ventilation": ("aucune", "simple_flux", "double_flux"),
    "occupation": ("vide_journee", "teletravail", "toujours"),
    "travaux_age": ("moins_10", "plus_10"),
}
# Several answers each; an empty list is the answer « aucun ».
HOUSE_MULTI = {
    "travaux": ("combles", "murs", "fenetres", "plancher"),
    "appoint": ("radiateurs", "clim", "poele", "bois"),
}
# (lowest, highest): « surface » is the heated surface typed by hand, over the sum of the rooms.
HOUSE_NUMBERS = {"habitants": (1, 20), "surface": (10, 2000)}
HOUSE_KEYS = (*HOUSE_CHOICES, *HOUSE_MULTI, *HOUSE_NUMBERS)
ROOM_NUMBERS = {"surface": (1, 500), "height": (1.8, 8)}
SIDES = ("N", "E", "S", "O")
# 1.28: the windows' sides on eight points, and their bearing in degrees when known (0 north, 90 east). `sides` stays
# written with the four letters for the copies before 1.28; `facades` is the precise one.
FACADES = ("N", "NE", "E", "SE", "S", "SO", "O", "NO")
DEFAULT_HEIGHT = 2.5
# An area by one of these names is outside the house until the user takes it in.
OUTSIDE = {"jardin", "terrasse", "balcon", "exterieur", "extérieur", "dehors", "cour", "piscine", "potager", "allee", "allée",
           "garden", "terrace", "balcony", "outside", "outdoor", "yard", "patio", "pool", "garten", "balkon", "aussen", "außen"}
OWN_ROOM = "hestia."


def _home_lock(hass):
    return hass.data.setdefault(f"{HOME_KEY}_lock", asyncio.Lock())


def _number(value, low, high, name):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or not low <= value <= high:
        raise ValueError(f"Valeur hors des bornes : {name} ({low} à {high})")
    return round(float(value), 2)


def _clean_house(values):
    """The answers given, checked one by one; None removes an answer (« Je ne sais pas »)."""
    if not isinstance(values, dict) or set(values) - set(HOUSE_KEYS):
        raise ValueError("Réponse inconnue pour la maison")
    cleaned = {}
    for key, value in values.items():
        if value is None:
            cleaned[key] = None
        elif key in HOUSE_CHOICES:
            if value not in HOUSE_CHOICES[key]:
                raise ValueError(f"Réponse inconnue : {key}")
            cleaned[key] = value
        elif key in HOUSE_MULTI:
            if not isinstance(value, list) or any(v not in HOUSE_MULTI[key] for v in value):
                raise ValueError(f"Réponse inconnue : {key}")
            cleaned[key] = [v for v in HOUSE_MULTI[key] if v in value]
        else:
            number = _number(value, *HOUSE_NUMBERS[key], key)
            cleaned[key] = int(number) if key == "habitants" else number
    return cleaned


def _facade_angle(facade):
    return facade["azimuth"] if "azimuth" in facade else FACADES.index(facade["side"]) * 45


def _clean_facades(value):
    """The windows' sides: each {side} on eight points, or {azimuth} in degrees, whose side is then the nearest point."""
    if not isinstance(value, list) or len(value) > 16:
        raise ValueError("Côtés des fenêtres invalides")
    facades = []
    for item in value:
        if not isinstance(item, dict) or set(item) - {"side", "azimuth"}:
            raise ValueError("Côtés des fenêtres invalides")
        azimuth = item.get("azimuth")
        if azimuth is not None:
            if isinstance(azimuth, bool) or not isinstance(azimuth, (int, float)) or not math.isfinite(azimuth) or not 0 <= azimuth < 360:
                raise ValueError("Azimut des fenêtres : 0 à 359°")
            azimuth = int(round(azimuth)) % 360
            facade = {"side": FACADES[round(azimuth / 45) % 8], "azimuth": azimuth}
        elif item.get("side") in FACADES:
            facade = {"side": item["side"]}
        else:
            raise ValueError("Côtés des fenêtres invalides")
        if facade not in facades:
            facades.append(facade)
    return sorted(facades, key=_facade_angle)


def _four_sides(facades):
    """The four letters kept for the copies before 1.28: the nearest, or both on a diagonal (NE is north and east)."""
    near = set()
    for facade in facades:
        angle = _facade_angle(facade)
        for i, side in enumerate(SIDES):
            if abs((angle - i * 90 + 180) % 360 - 180) <= 45:
                near.add(side)
    return [s for s in SIDES if s in near]


def _clean_room(values, own):
    """One room's values, checked; None removes one. Only a room Hestia keeps itself has its own name and floor."""
    allowed = {*ROOM_NUMBERS, "sides", "facades", "heated", "open_to", *(("name", "floor_id") if own else ())}
    if not isinstance(values, dict) or set(values) - allowed:
        raise ValueError("Description de la pièce invalide")
    cleaned = {}
    for key, value in values.items():
        if value is None:
            cleaned[key] = None
        elif key in ROOM_NUMBERS:
            cleaned[key] = _number(value, *ROOM_NUMBERS[key], key)
        elif key == "sides":
            if not isinstance(value, list) or any(s not in SIDES for s in value):
                raise ValueError("Côtés des fenêtres invalides")
            cleaned[key] = [s for s in SIDES if s in value]
            if "facades" not in values:
                cleaned["facades"] = [{"side": s} for s in cleaned[key]]
        elif key == "facades":
            cleaned[key] = _clean_facades(value)
        elif key == "heated":
            if not isinstance(value, bool):
                raise ValueError("Pièce chauffée : oui ou non")
            cleaned[key] = value
        elif key == "open_to":
            if not isinstance(value, str) or not value:
                raise ValueError("Pièce inconnue")
            cleaned[key] = value
        elif key == "name":
            if not isinstance(value, str) or not value.strip() or len(value) > 60:
                raise ValueError("Donnez un nom à la pièce")
            cleaned[key] = value.strip()
        elif not isinstance(value, str):
            raise ValueError("Étage inconnu")
        else:
            cleaned[key] = value
    # The two ways of saying the windows' sides go together: removing one removes both, and `facades` decides.
    if "sides" in cleaned and cleaned["sides"] is None or "facades" in cleaned and cleaned["facades"] is None:
        cleaned["sides"] = cleaned["facades"] = None
    elif "facades" in values:
        cleaned["sides"] = _four_sides(cleaned["facades"])
    return cleaned


async def _home_data(hass):
    """The stored description, read once: what a newer copy wrote and this one does not know is kept as is."""
    cached = hass.data.get(HOME_KEY)
    if cached is not None:
        return cached
    stored = None
    try:
        stored = await Store(hass, STORE_VERSION, HOME_KEY).async_load()
    except Exception:  # noqa: BLE001 - an unreadable file never keeps the panel or a brick from starting
        _LOGGER.warning("Fiche « Ma maison » illisible : elle repart vide", exc_info=True)
    data = stored if isinstance(stored, dict) else {}
    for key, empty in (("house", {}), ("asked", []), ("rooms", {}), ("aside", {})):
        if not isinstance(data.get(key), type(empty)):
            data[key] = empty
    data.setdefault("format", HOME_FORMAT)
    return hass.data.setdefault(HOME_KEY, data)


async def _home_save(hass, data):
    await Store(hass, STORE_VERSION, HOME_KEY).async_save(data)
    async_dispatcher_send(hass, SIGNAL_HOME)


def _outside(name):
    return (name or "").strip().casefold() in OUTSIDE


def _home_view(hass, data):
    """What the bricks and the page read (version 1). The rooms follow Home Assistant's areas: a renamed area keeps its
    values, a removed one leaves the description."""
    floors = {f.floor_id: f for f in fl.async_get(hass).async_list_floors()}
    order = {fid: getattr(f, "level", None) for fid, f in floors.items()}
    rooms, aside = [], []
    for area in ar.async_get(hass).async_list_areas():
        own = data["rooms"].get(area.id, {})
        if data["aside"].get(area.id, _outside(area.name)):
            aside.append({"area_id": area.id, "name": area.name})
            continue
        rooms.append({"id": area.id, "area_id": area.id, "name": area.name, "floor_id": area.floor_id, **own})
    for key, own in data["rooms"].items():
        if key.startswith(OWN_ROOM) and isinstance(own, dict) and own.get("name"):
            rooms.append({**own, "id": key, "area_id": None})
    for room in rooms:
        room["floor"] = floors[room["floor_id"]].name if room.get("floor_id") in floors else None
        room["heated"] = room.get("heated", True) is not False
        room.setdefault("sides", [])
        room.setdefault("facades", [{"side": s} for s in room["sides"]])
        for key in ("surface", "height", "from", "open_to"):
            room.setdefault(key, None)
    # 1.27: a room open to another shares its space: the heating and, where it gives none, the height of that room.
    by_id = {r["id"]: r for r in rooms}
    for room in rooms:
        target = by_id.get(room["open_to"])
        if target is None or target is room or target["open_to"]:
            room["open_to"] = None
    for room in rooms:
        root = by_id[room["open_to"]] if room["open_to"] else room
        room["space"] = root["id"]
        if root is not room:
            room["heated"] = root["heated"]
    rooms.sort(key=lambda r: (order.get(r.get("floor_id")) is None, order.get(r.get("floor_id")) or 0, r["name"].casefold()))
    heated = [r for r in rooms if r["heated"]]
    measured = [r for r in heated if r["surface"]]
    summed = round(sum(r["surface"] for r in measured), 1) if measured else None
    typed = data["house"].get("surface")
    return {"version": 1, "house": dict(data["house"]), "asked": list(data["asked"]), "rooms": rooms, "aside": aside,
            "surface": typed or summed, "surface_source": "manual" if typed else "rooms" if summed else None,
            "rooms_surface": summed,
            "volume": round(sum(r["surface"] * (r["height"] or by_id[r["space"]]["height"] or DEFAULT_HEIGHT) for r in measured), 1)
            if measured else None, "spaces": _spaces(rooms, by_id),
            "floors": [{"floor_id": fid, "name": f.name} for fid, f in floors.items()]}


def _spaces(rooms, by_id):
    """The rooms grouped by space (socle 1.27): a room alone is a space of its own."""
    spaces = {}
    for room in rooms:
        spaces.setdefault(room["space"], []).append(room)
    out = []
    for key, members in spaces.items():
        root = by_id[key]
        members.sort(key=lambda r: r is not root)
        measured = [r["surface"] for r in members if r["surface"]]
        out.append({"id": key, "name": " · ".join(r["name"] for r in members), "rooms": [r["id"] for r in members],
                    "area_ids": [r["area_id"] for r in members if r["area_id"]], "surface": round(sum(measured), 1) if measured else None,
                    "height": root["height"], "heated": root["heated"]})
    return out


async def async_home(hass):
    """« Ma maison » for a brick (version 1): {house, asked, rooms, aside, surface, surface_source, rooms_surface, volume}.

    Each room: {id, area_id (None for a room only Hestia knows), name, floor_id, floor, surface, height, sides, heated, from}.
    A value nobody gave is None. Read it again at SIGNAL_HOME (homeassistant.helpers.dispatcher).
    """
    return _home_view(hass, await _home_data(hass))


async def async_set_house(hass, values):
    """The answers about the whole house; None for « Je ne sais pas ». Each question answered is marked as asked."""
    cleaned = _clean_house(values)
    async with _home_lock(hass):
        data = await _home_data(hass)
        for key, value in cleaned.items():
            if value is None:
                data["house"].pop(key, None)
            else:
                data["house"][key] = value
            if key not in data["asked"]:
                data["asked"].append(key)
        # No insulation work left (or not known): its age means nothing any more.
        if "travaux" in cleaned and not cleaned["travaux"]:
            data["house"].pop("travaux_age", None)
        await _home_save(hass, data)
    return await async_home(hass)


def _room_key(hass, data, room_id):
    if isinstance(room_id, str) and room_id.startswith(OWN_ROOM) and room_id in data["rooms"]:
        return room_id, True
    if isinstance(room_id, str) and ar.async_get(hass).async_get_area(room_id):
        return room_id, False
    raise ValueError("Cette pièce n’existe plus")


async def async_set_room(hass, room_id, values, source=None):
    """One room's surface, height, window sides or heating (None removes a value). A brick that writes says who it is
    (`source`, its domain): the page shows where the value came from."""
    async with _home_lock(hass):
        data = await _home_data(hass)
        key, own = _room_key(hass, data, room_id)
        cleaned = _clean_room(values, own)
        if cleaned.get("open_to"):
            # Open to a room that is itself open to another: to that one. The rooms open to this one follow it.
            target, _ = _room_key(hass, data, cleaned["open_to"])
            target = data["rooms"].get(target, {}).get("open_to") or target
            if target == key:
                raise ValueError("Une pièce ne peut pas être ouverte sur elle-même")
            cleaned["open_to"] = target
            for other in data["rooms"].values():
                if isinstance(other, dict) and other.get("open_to") == key:
                    other["open_to"] = target
        room = data["rooms"].setdefault(key, {})
        for name, value in cleaned.items():
            if value is None:
                room.pop(name, None)
            else:
                room[name] = value
        if source and cleaned:
            room["from"] = source
        elif not source:
            room.pop("from", None)
        await _home_save(hass, data)
    return await async_home(hass)


async def async_seed_home(hass, source, house=None, rooms=None):
    """What a brick already knows (its domain as `source`): it fills what the description lacks, never an answer given.
    `rooms` by area id: {surface, height, sides or facades}. Returns the number of values taken."""
    house = _clean_house({k: v for k, v in (house or {}).items() if v is not None})
    taken = 0
    async with _home_lock(hass):
        data = await _home_data(hass)
        for key, value in house.items():
            if key not in data["house"] and key not in data["asked"]:
                data["house"][key] = value
                taken += 1
        areas = ar.async_get(hass)
        for area_id, values in (rooms or {}).items():
            if not areas.async_get_area(area_id):
                continue
            try:
                cleaned = _clean_room({k: v for k, v in (values or {}).items() if k in (*ROOM_NUMBERS, "sides", "facades") and v not in (None, [])}, False)
            except ValueError:
                continue
            room = data["rooms"].setdefault(area_id, {})
            new = {k: v for k, v in cleaned.items() if k not in room and not (k in ("sides", "facades") and ("sides" in room or "facades" in room))}
            if new:
                room.update(new)
                room.setdefault("from", source)
                taken += len(new) - ("sides" in new and "facades" in new)  # the windows' sides count once
        if taken:
            await _home_save(hass, data)
    return taken


async def async_add_room(hass, name, floor_id=None, values=None, create_area=True):
    """« Ajouter une pièce »: a new Home Assistant area (asked for by the user), or a room only Hestia knows."""
    cleaned = _clean_room({"name": name, **(values or {})}, True)
    floors = {f.floor_id for f in fl.async_get(hass).async_list_floors()}
    if floor_id is not None and floor_id not in floors:
        raise ValueError("Cet étage n’existe plus")
    async with _home_lock(hass):
        data = await _home_data(hass)
        if create_area:
            areas = ar.async_get(hass)
            if areas.async_get_area_by_name(cleaned["name"]):
                raise ValueError("Une zone porte déjà ce nom dans Home Assistant")
            area = areas.async_create(cleaned.pop("name"), floor_id=floor_id)
            key = area.id
            data["aside"].pop(key, None)
            if _outside(area.name):
                data["aside"][key] = False
        else:
            key = OWN_ROOM + uuid.uuid4().hex[:12]
            cleaned["floor_id"] = floor_id
        data["rooms"][key] = {k: v for k, v in cleaned.items() if v is not None}
        await _home_save(hass, data)
    return key


async def async_remove_room(hass, room_id):
    """Only a room Hestia keeps itself goes: an area of Home Assistant is set aside, never removed."""
    async with _home_lock(hass):
        data = await _home_data(hass)
        if not (isinstance(room_id, str) and room_id.startswith(OWN_ROOM) and data["rooms"].pop(room_id, None) is not None):
            raise ValueError("Seule une pièce ajoutée dans Hestia se retire")
        await _home_save(hass, data)
    return await async_home(hass)


async def async_set_aside(hass, area_id, aside):
    """An area left out of the house (the garden), or taken back in."""
    async with _home_lock(hass):
        data = await _home_data(hass)
        area = ar.async_get(hass).async_get_area(area_id)
        if not area:
            raise ValueError("Cette zone n’existe plus")
        if bool(aside) == _outside(area.name):
            data["aside"].pop(area_id, None)
        else:
            data["aside"][area_id] = bool(aside)
        await _home_save(hass, data)
    return await async_home(hass)


async def _home_overview(hass):
    """The home page's line about « Ma maison »: never what keeps the page from opening."""
    try:
        return _home_summary(await async_home(hass))
    except Exception:  # noqa: BLE001
        _LOGGER.warning("Fiche « Ma maison » indisponible pour l'accueil", exc_info=True)
        return None


def _home_summary(view):
    """For the home page: how much of « Ma maison » is said."""
    # The age of the insulation work is only asked when some work was done.
    skipped = {"surface"} | (set() if view["house"].get("travaux") else {"travaux_age"})
    return {"asked": len([k for k in view["asked"] if k not in skipped]), "total": len(set(HOUSE_KEYS) - skipped),
            "rooms": len(view["rooms"]), "measured": len([r for r in view["rooms"] if r["heated"] and r["surface"]]),
            "heated": len([r for r in view["rooms"] if r["heated"]]), "surface": view["surface"]}


async def async_overview(hass, language=None):
    bricks = hass.data.get(KEY, {}).get("bricks", {})
    # A brick still under its former name is shown too, unless it is already there under its new one (during its move).
    slugs = {b["slug"] for b in bricks.values()}
    former = [b for b in _former(hass).values() if b.get("slug") not in slugs]
    listed = sorted([*bricks.values(), *former], key=_order)
    # Read together: a slow brick (5 s at most) does not add its wait to the others'.
    statuses = await asyncio.gather(*(_status(hass, brick, language) for brick in listed))
    result = [{**{k: brick.get(k) for k in ("domain", "name", "slug", "version", "icon", "module_url", "element", "tab", "navigation", "menu", "complement_of")},
               "status": status} for brick, status in zip(listed, statuses)]
    shown = {b["domain"] for b in listed} | {b["name"] for b in listed}
    others = [{**c, "installed": c["domain"] in hass.config.components,
               "settings_path": f"/config/integrations/integration/{c['domain']}"}
              for c in CATALOGUE if c["domain"] not in shown and c["name"] not in shown]
    settings = hass.data.get(KEY, {}).get("settings", {})
    migration = [m for m in await asyncio.gather(*(_migration(hass, brick) for brick in listed)) if m]
    return {"version": 1, "socle": list(SOCLE_VERSION), "bricks": result, "others": others, "sidebar": settings.get("sidebar", True),
            "theme": settings.get("theme", "hestia"),
            "migration": [] if settings.get("migration_closed") else migration,
            "home": await _home_overview(hass)}


@websocket_api.websocket_command({vol.Required("type"): "hestia/overview", vol.Optional("language"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_overview(hass, connection, msg):
    connection.send_result(msg["id"], await async_overview(hass, msg.get("language")))


@websocket_api.websocket_command({vol.Required("type"): "hestia/set_sidebar", vol.Required("visible"): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_set_sidebar(hass, connection, msg):
    connection.send_result(msg["id"], {"sidebar": await async_set_sidebar(hass, msg["visible"])})


@websocket_api.websocket_command({vol.Required("type"): "hestia/set_theme", vol.Required("theme"): vol.In(THEMES)})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_set_theme(hass, connection, msg):
    connection.send_result(msg["id"], {"theme": await async_set_theme(hass, msg["theme"])})


@websocket_api.websocket_command({vol.Required("type"): "hestia/close_migration"})
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_close_migration(hass, connection, msg):
    connection.send_result(msg["id"], {"closed": await async_close_migration(hass)})


def _home_command(schema):
    """A « Ma maison » command: a refused value answers with its reason, in French like the page."""
    def wrap(handler):
        @websocket_api.websocket_command(schema)
        @websocket_api.require_admin
        @websocket_api.async_response
        async def command(hass, connection, msg):
            try:
                connection.send_result(msg["id"], await handler(hass, msg))
            except ValueError as err:
                connection.send_error(msg["id"], "invalid_format", str(err))
        return command
    return wrap


@_home_command({vol.Required("type"): "hestia/home"})
async def _ws_home(hass, msg):
    return await async_home(hass)


@_home_command({vol.Required("type"): "hestia/home/house", vol.Required("values"): dict})
async def _ws_home_house(hass, msg):
    return await async_set_house(hass, msg["values"])


@_home_command({vol.Required("type"): "hestia/home/room", vol.Required("room_id"): str, vol.Required("values"): dict})
async def _ws_home_room(hass, msg):
    return await async_set_room(hass, msg["room_id"], msg["values"])


@_home_command({vol.Required("type"): "hestia/home/add_room", vol.Required("name"): str, vol.Optional("floor_id"): vol.Any(None, str),
                vol.Optional("values"): dict, vol.Optional("create_area", default=True): bool})
async def _ws_home_add_room(hass, msg):
    key = await async_add_room(hass, msg["name"], msg.get("floor_id"), msg.get("values"), msg["create_area"])
    return {"room_id": key, **await async_home(hass)}


@_home_command({vol.Required("type"): "hestia/home/remove_room", vol.Required("room_id"): str})
async def _ws_home_remove_room(hass, msg):
    return await async_remove_room(hass, msg["room_id"])


@_home_command({vol.Required("type"): "hestia/home/aside", vol.Required("area_id"): str, vol.Required("aside"): bool})
async def _ws_home_aside(hass, msg):
    return await async_set_aside(hass, msg["area_id"], msg["aside"])
