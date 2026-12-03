import gzip
import hashlib
import hmac
import html
import json
import math
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import unicodedata
import warnings
import xml.etree.ElementTree as ET
from io import BytesIO
from datetime import datetime, timedelta, timezone
from email.parser import BytesParser
from email.policy import default
from email.utils import parsedate_to_datetime
from getpass import getpass
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import URLError
from urllib.parse import parse_qs, quote, unquote, urlencode, urlsplit
from urllib.request import Request as UrlRequest, urlopen as url_urlopen

from PIL import Image, UnidentifiedImageError

import database
from database import (
    DATABASE_PATH,
    database_connection,
    initialize_database,
    list_locations,
)


ROOT = Path(__file__).resolve().parent
UPLOAD_ROOT = Path(os.environ.get("CUIDACAO_UPLOAD_DIR", ROOT / "data" / "uploads"))
SESSION_TTL = timedelta(hours=12)
MAX_JSON_BODY = 64 * 1024
MAX_MURAL_BODY = 2 * 1024 * 1024
MAX_REPORT_BODY = 5 * 1024 * 1024 + 128 * 1024
MAX_PHOTO_SIZE = 5 * 1024 * 1024
REPORT_STATUSES = {
    "recebida": "Recebida",
    "em_analise": "Em análise",
    "encaminhada": "Encaminhada à equipe responsável",
    "em_atendimento": "Em atendimento",
    "concluida": "Concluída",
}
INCIDENT_TYPES = {
    "ambiental": {
        "Foco de dengue, água parada ou criadouro do mosquito",
        "Descarte irregular de resíduos sólidos ou entulho",
        "Queimada urbana ou foco de incêndio em vegetação",
        "Lançamento de efluentes em rios, canais ou praias",
        "Supressão ou poda predatória de vegetação nativa",
        "Terreno baldio com vegetação densa ou lixo",
        "Vazamento ou esgoto a céu aberto",
    },
    "animal": {
        "Abandono de animal em via pública ou imóvel desocupado",
        "Maus-tratos físicos ou privação de água e alimento",
        "Animal ferido em via pública necessitando de resgate",
        "Confinamento inadequado ou insalubridade severa",
    },
    "outros": set(),
}
CORS_ORIGINS_DEFAULT = {
    "capacitor://localhost",
    "http://localhost",
    "https://localhost",
    "ionic://localhost",
}
PHOTO_SIGNATURES = {
    "JPEG": ("image/jpeg", ".jpg"),
    "PNG": ("image/png", ".png"),
    "WEBP": ("image/webp", ".webp"),
}
MAX_PHOTO_DIMENSION = 5000
MAX_PHOTO_PIXELS = 16_000_000
REPORT_SUBMISSION_LIMIT = 3
REPORT_SUBMISSION_WINDOW = timedelta(minutes=5)
DEMO_ADMIN_ID = "demo-admin-001"
DEMO_CITIZEN_IDS = ("demo-citizen-001", "demo-citizen-002")
DEMO_USER_PASSWORD = "Cuidacao-demo-2026!"
DEMO_REPORT_PROTOCOLS = (
    "DEMO-PRESENTATION-001",
    "DEMO-PRESENTATION-002",
    "DEMO-PRESENTATION-003",
)
DEMO_PHOTO_KEY = "demo-evidence-001.png"
PUBLIC_FILES = {
    "/",
    "/index.html",
    "/script.js",
    "/style.css",
    "/manifest.json",
    "/manifest.webmanifest",
    "/favicon.ico",
    "/admin.html",
    "/admin.js",
    "/medicamentos-anvisa.json",
}
STATIC_MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".webp": "image/webp",
}
GZIP_MIN_BYTES = 1024
GZIP_COMPRESSIBLE_PREFIXES = (
    "text/",
    "application/javascript",
    "application/json",
    "application/manifest+json",
    "image/svg+xml",
)

DEFAULT_ACCESSIBILITY_PREFS = {
    "fontSize": "normal",
    "letterSpacing": "normal",
    "wordSpacing": "normal",
    "lineHeight": "normal",
    "theme": "light",
    "highContrast": False,
    "highlightLinks": False,
    "reduceMotion": False,
    "readableFont": False,
    "boldText": False,
    "largeTargets": False,
    "vlibras": False,
}
ALLOWED_A11Y_ENUMS = {
    "fontSize": {"compact", "normal", "large", "xlarge", "xxlarge"},
    "letterSpacing": {"normal", "wide", "xwide"},
    "wordSpacing": {"normal", "wide", "xwide"},
    "lineHeight": {"normal", "comfortable", "relaxed"},
    "theme": {"light", "dark", "high-contrast", "auto"},
}
A11Y_BOOL_KEYS = {
    "highContrast",
    "highlightLinks",
    "reduceMotion",
    "readableFont",
    "boldText",
    "largeTargets",
    "vlibras",
}

NEWS_CACHE = {"fetched_at": 0.0, "source": "Metrópoles Saúde", "items": []}
NEWS_CACHE_TTL_SECONDS = 600
METROPOLES_RSS_FEEDS = (
    ("https://www.metropoles.com/saude/feed", "Metrópoles Saúde"),
    ("https://g1.globo.com/rss/g1/ciencia-e-saude/", "G1 Saúde"),
)


def parse_accessibility_prefs(raw):
    merged = dict(DEFAULT_ACCESSIBILITY_PREFS)
    if not raw:
        return merged
    if isinstance(raw, str):
        try:
            raw = json.loads(raw)
        except json.JSONDecodeError:
            return merged
    if not isinstance(raw, dict):
        return merged
    for key, allowed_vals in ALLOWED_A11Y_ENUMS.items():
        val = raw.get(key)
        if isinstance(val, str) and val in allowed_vals:
            merged[key] = val
    for key in A11Y_BOOL_KEYS:
        if key in raw:
            merged[key] = bool(raw[key])
    return merged


def sanitize_accessibility_prefs(payload, current_raw=None):
    merged = parse_accessibility_prefs(current_raw)
    if not isinstance(payload, dict):
        return merged
    for key, allowed_vals in ALLOWED_A11Y_ENUMS.items():
        if key in payload:
            val = str(payload[key]).strip()
            if val in allowed_vals:
                merged[key] = val
    for key in A11Y_BOOL_KEYS:
        if key in payload:
            merged[key] = bool(payload[key])
    return merged


def _strip_html(raw_text):
    text = re.sub(r"<script[\s\S]*?</script>", " ", str(raw_text or ""), flags=re.I)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def _format_rss_date_ptbr(raw_date):
    if not raw_date:
        return "Hoje"
    try:
        dt = parsedate_to_datetime(raw_date)
        meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
        return f"{dt.day:02d} {meses[dt.month - 1]} {dt.year} • {dt.hour:02d}:{dt.minute:02d}"
    except (TypeError, ValueError):
        return str(raw_date)[:20]


def fetch_live_health_news(force_refresh=False):
    now = time.time()
    if (
        not force_refresh
        and NEWS_CACHE["items"]
        and (now - NEWS_CACHE["fetched_at"]) < NEWS_CACHE_TTL_SECONDS
    ):
        return NEWS_CACHE["items"], NEWS_CACHE["source"], True

    for feed_url, source_name in METROPOLES_RSS_FEEDS:
        try:
            req = UrlRequest(
                feed_url,
                headers={
                    "User-Agent": "Mozilla/5.0 (compatible; CuidAcaoPortal/1.0; +https://cuidacao-api.onrender.com/)",
                    "Accept": "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
                },
            )
            with url_urlopen(req, timeout=8) as resp:
                xml_bytes = resp.read()
            root = ET.fromstring(xml_bytes)
            items = []
            for idx, item_el in enumerate(root.findall(".//item")[:12]):
                title = _strip_html(item_el.findtext("title") or "")
                link = (item_el.findtext("link") or "").strip()
                pub_date = (item_el.findtext("pubDate") or "").strip()
                raw_desc = item_el.findtext("description") or ""
                content_encoded = ""
                img_url = ""
                for child in item_el:
                    tag_lower = child.tag.lower()
                    if tag_lower.endswith("encoded") and child.text:
                        content_encoded = child.text
                    elif tag_lower.endswith("content") or tag_lower.endswith("thumbnail"):
                        cand = child.attrib.get("url", "")
                        if cand and not img_url:
                            img_url = cand
                    elif tag_lower == "enclosure":
                        cand = child.attrib.get("url", "")
                        if cand and not img_url:
                            img_url = cand
                if not img_url:
                    img_match = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', content_encoded or raw_desc, re.I)
                    if img_match:
                        img_url = html.unescape(img_match.group(1))
                categories = [
                    _strip_html(cat.text)
                    for cat in item_el.findall("category")
                    if cat.text and _strip_html(cat.text)
                ]
                tag_label = (categories[0] if categories else source_name).upper()[:28]
                clean_desc = _strip_html(raw_desc)
                clean_full = _strip_html(content_encoded) or clean_desc
                if not title:
                    continue
                items.append(
                    {
                        "id": 5000 + idx,
                        "tag": tag_label,
                        "source": source_name,
                        "title": title,
                        "date": _format_rss_date_ptbr(pub_date),
                        "desc": clean_desc[:180],
                        "fullText": clean_full[:3500] or clean_desc,
                        "img": img_url,
                        "link": link or "https://www.metropoles.com/saude",
                    }
                )
            if items:
                NEWS_CACHE["fetched_at"] = now
                NEWS_CACHE["source"] = source_name
                NEWS_CACHE["items"] = items
                return items, source_name, False
        except (URLError, TimeoutError, ET.ParseError, OSError, ValueError):
            continue

    return NEWS_CACHE["items"], NEWS_CACHE["source"], True


def utc_now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def hash_token(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def hash_password(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=2**14,
        r=8,
        p=1,
        dklen=64,
    )
    return f"scrypt${salt.hex()}${derived.hex()}"


def verify_password(password, encoded):
    try:
        algorithm, salt_hex, digest_hex = encoded.split("$", 2)
        if algorithm != "scrypt":
            return False
        expected = bytes.fromhex(digest_hex)
        actual = hashlib.scrypt(
            password.encode("utf-8"),
            salt=bytes.fromhex(salt_hex),
            n=2**14,
            r=8,
            p=1,
            dklen=len(expected),
        )
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(actual, expected)


def normalized_email(value):
    return value.strip().casefold()


def valid_email(value):
    return len(value) <= 254 and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value) is not None


def validate_photo(data):
    if not data:
        raise ValueError("A fotografia está vazia.")
    if len(data) > MAX_PHOTO_SIZE:
        raise ValueError("A fotografia deve ter no máximo 5 MB.")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(BytesIO(data)) as image:
                image_format = image.format
                width, height = image.size
                if image_format not in PHOTO_SIGNATURES:
                    raise ValueError("Formato não permitido. Use JPEG, PNG ou WebP.")
                if (
                    width < 1
                    or height < 1
                    or width > MAX_PHOTO_DIMENSION
                    or height > MAX_PHOTO_DIMENSION
                    or width * height > MAX_PHOTO_PIXELS
                ):
                    raise ValueError("A imagem excede as dimensões máximas de 5000 × 5000 pixels.")
                image.verify()
            with Image.open(BytesIO(data)) as image:
                image.load()
    except ValueError:
        raise
    except (
        Image.DecompressionBombError,
        Image.DecompressionBombWarning,
        UnidentifiedImageError,
        OSError,
        SyntaxError,
    ) as error:
        raise ValueError("O arquivo não é uma imagem válida ou está corrompido.") from error
    content_type, extension = PHOTO_SIGNATURES[image_format]
    return content_type, extension, width, height


def demo_photo_bytes():
    image = Image.new("RGB", (640, 480), color=(72, 143, 92))
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()


GUARUJA_NEIGHBORHOOD_COORDS = (
    ("parque estuario", (-23.9372, -46.2778)),
    ("estuario", (-23.9372, -46.2778)),
    ("pereque", (-23.9364, -46.1836)),
    ("vicente de carvalho", (-23.9401, -46.2882)),
    ("paecara", (-23.9438, -46.2865)),
    ("pitangueiras", (-23.9936, -46.2564)),
    ("centro", (-23.9932, -46.2568)),
    ("enseada", (-23.9828, -46.2294)),
    ("vila maia", (-23.9895, -46.2635)),
    ("asturias", (-24.0068, -46.2645)),
    ("tombo", (-24.0145, -46.2738)),
    ("santa rosa", (-23.9852, -46.2764)),
    ("santo antonio", (-23.9869, -46.2695)),
    ("morrinhos", (-23.9628, -46.2590)),
    ("pernambuco", (-23.9634, -46.1889)),
    ("jardim boa esperanca", (-23.9462, -46.2748)),
    ("boa esperanca", (-23.9462, -46.2748)),
    ("vila ligia", (-23.9794, -46.2722)),
    ("vila julia", (-23.9721, -46.2455)),
    ("vila baiana", (-23.9756, -46.2408)),
    ("jardim virginia", (-23.9788, -46.2192)),
    ("jardim tejereba", (-23.9859, -46.2368)),
    ("conceicaozinha", (-23.9312, -46.2924)),
    ("mar e ceu", (-23.9542, -46.1972)),
    ("praia branca", (-23.8648, -46.1496)),
)


def _normalize_ascii_lower(value):
    text = str(value or "").strip().lower()
    normalized = unicodedata.normalize("NFD", text)
    return "".join(ch for ch in normalized if unicodedata.category(ch) != "Mn")


def resolve_guaruja_neighborhood_coords(neighborhood="", location=""):
    combined = f"{neighborhood or ''} {location or ''}"
    lat_lng_match = re.search(r"lat:\s*(-?\d+\.\d+)\s*,\s*lng:\s*(-?\d+\.\d+)", combined, re.I)
    if lat_lng_match:
        try:
            lat = float(lat_lng_match.group(1))
            lng = float(lat_lng_match.group(2))
            if -90 <= lat <= 90 and -180 <= lng <= 180:
                return round(lat, 6), round(lng, 6)
        except ValueError:
            pass
    haystack = _normalize_ascii_lower(combined)
    for key, coords in GUARUJA_NEIGHBORHOOD_COORDS:
        if key in haystack:
            return coords
    return (-23.9932, -46.2564)


# ---------------------------------------------------------------------------
# Geocodificação multi-provedor (ArcGIS World Geocoder -> ViaCEP -> Nominatim)
# ---------------------------------------------------------------------------
GEOCODE_EXTENT = (-46.36, -24.06, -46.12, -23.84)  # xmin, ymin, xmax, ymax (Guarujá / Baixada)
GEOCODE_EXTENT_PARAM = "-46.36,-24.06,-46.12,-23.84"
GEOCODE_TIMEOUT_SECONDS = 5
GEOCODE_CACHE_TTL_SECONDS = 600
GEOCODE_CACHE_MAX_ENTRIES = 500
GEOCODE_CACHE = {}
GEOCODE_CACHE_LOCK = threading.Lock()
GEOCODE_USER_AGENT = "CuidacaoGuaruja/1.0 (+https://cuidacao-api.onrender.com)"
GEOCODE_CITY_CONTEXT = "Guarujá, SP, Brasil"
LGPD_CONSENT_VERSION = "2026-12-lgpd-v1"
LGPD_DPO_EMAIL = "privacidade@cuidacao.org.br"
_PUBLIC_ADDR_PREFIX_NUM_RE = re.compile(
    r"(?:,?\s*pr[oó]x\.?\s*)?(?:,?\s*(?:n\s*[º°o]\.?|n\.|num(?:ero)?\.?|número\.?)\s*\d{1,5}[a-zA-Z]?)",
    re.I,
)
_PUBLIC_ADDR_COMMA_NUM_RE = re.compile(r",\s*\d{1,5}[a-zA-Z]?(?=(?:\s*[-,—]|\s*$))")
_PUBLIC_ADDR_INLINE_NUM_RE = re.compile(
    r"(\b(?:rua|r\.|avenida|av\.?|travessa|tv\.?|alameda|al\.?|praça|praca|estrada|est\.?|rodovia|viela)\s+[^,—-]+?)\s+(\d{1,5}[a-zA-Z]?)(?=(?:\s*[-,—]|\s*$))",
    re.I,
)


def _parse_bool_flag(value, default=False):
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return bool(value)
    if isinstance(value, str):
        norm = value.strip().lower()
        if norm in {"1", "true", "yes", "sim", "on"}:
            return True
        if norm in {"0", "false", "no", "nao", "não", "off", ""}:
            return False
    return default


def record_audit_log(
    connection,
    action,
    actor_user_id="",
    actor_email="",
    target_type="",
    target_id="",
    details="",
):
    """Registra evento de conformidade/auditoria LGPD na tabela audit_logs."""
    connection.execute(
        """
        INSERT INTO audit_logs(actor_user_id, actor_email, action, target_type, target_id, details, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            str(actor_user_id or ""),
            str(actor_email or ""),
            str(action or ""),
            str(target_type or ""),
            str(target_id or ""),
            str(details or "")[:500],
            utc_now(),
        ),
    )


def mask_public_address_number(location):
    """Mascara número exato de porta em endereços exibidos a terceiros (LGPD), mantendo rua, bairro e CEP."""
    text = str(location or "").strip()
    if not text:
        return ""
    masked = _PUBLIC_ADDR_PREFIX_NUM_RE.sub(" — número preservado (LGPD)", text)
    if masked == text:
        masked = _PUBLIC_ADDR_COMMA_NUM_RE.sub(" — número preservado (LGPD)", masked)
    if masked == text:
        masked = _PUBLIC_ADDR_INLINE_NUM_RE.sub(r"\1 — número preservado (LGPD)", masked)
    masked = re.sub(r"\s*—\s*número preservado \(LGPD\)(?:\s*—\s*número preservado \(LGPD\))+", " — número preservado (LGPD)", masked)
    return re.sub(r"\s{2,}", " ", masked).strip()


def deterministic_public_jitter(latitude, longitude, seed_key, delta=0.0005):
    """Aplica micro-deslocamento determinístico (~55 m) nas coordenadas públicas exibidas a terceiros."""
    digest = hashlib.sha256(f"lgpd-public:{seed_key}".encode("utf-8")).digest()
    angle = (int.from_bytes(digest[:4], "big") / 0xFFFFFFFF) * (2.0 * math.pi)
    dlat = math.sin(angle) * delta
    dlng = math.cos(angle) * delta
    return round(float(latitude) + dlat, 6), round(float(longitude) + dlng, 6)
ARCGIS_GEOCODE_BASE = "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer"
ARCGIS_OUT_FIELDS = "Match_addr,StAddr,AddNum,Nbrhd,City,Postal,Addr_type"
ARCGIS_PRECISE_TYPES = {"PointAddress", "StreetAddress", "StreetAddressExt", "Subaddress"}
ARCGIS_STREET_TYPES = {"StreetName", "StreetInt", "StreetMidBlock", "StreetBetween"}
VIACEP_BASE = "https://viacep.com.br/ws"
NOMINATIM_SEARCH_URL = "https://nominatim.openstreetmap.org/search"
APPROXIMATE_NUMBER_NOTE = "número aproximado na rua"

_CEP_RE = re.compile(r"\b(\d{5})-?(\d{3})\b")
_NUMBER_PREFIX_RE = re.compile(r"\b(?:n\s*[º°o]\.?|n\.|num(?:ero)?\.?|número\.?)\s*(\d{1,5}[a-zA-Z]?)\b", re.I)
_PLAIN_NUMBER_RE = re.compile(r"\d{1,5}[a-zA-Z]?")
_TRAILING_NUMBER_RE = re.compile(r"^(.*\D)\s+(\d{1,5}[a-zA-Z]?)$")
_STREET_TYPE_PREFIX_RE = re.compile(
    r"^(?:rua|r\.|avenida|av\.?|travessa|tv\.?|alameda|al\.?|praça|praca|pç\.?|estrada|est\.?|rodovia|rod\.?|viela|largo)\s+",
    re.I,
)
_REGION_TOKENS = {"sp", "sao paulo", "brasil", "brazil", "bra", "baixada santista"}
_LOWERCASE_WORDS = {"do", "da", "de", "dos", "das", "e", "di", "du"}


def _is_region_token(text):
    norm = _normalize_ascii_lower(text).replace("/", " ").replace("-", " ")
    norm = re.sub(r"\s+", " ", norm).strip()
    return "guaruja" in norm or norm in _REGION_TOKENS


def normalize_address_query(raw):
    """Normalize a free-text address typed by the user.

    - guarantees a space after commas ("Nascimento,23" -> "Nascimento, 23");
    - detects and preserves the house number ("23", "nº 150", "Rua X 862");
    - appends "Guarujá, SP, Brasil" only when no city was informed.
    """
    text = unicodedata.normalize("NFC", str(raw or "")).replace("\n", " ")
    text = re.sub(r"\s+", " ", text).strip()[:200]
    text = re.sub(r"\s*,\s*", ", ", text)
    text = re.sub(r"(?:,\s*){2,}", ", ", text).strip(" ,")

    cep = ""
    cep_match = _CEP_RE.search(text)
    if cep_match:
        cep = cep_match.group(1) + cep_match.group(2)

    number = ""
    prefix_match = _NUMBER_PREFIX_RE.search(text)
    if prefix_match:
        number = prefix_match.group(1)

    street = ""
    others = []
    has_city = False
    for part in (p.strip() for p in text.split(",")):
        cleaned = _NUMBER_PREFIX_RE.sub("", part).strip(" -") if prefix_match else part
        if not cleaned:
            continue
        if _CEP_RE.fullmatch(cleaned.replace(" ", "")) or re.fullmatch(r"(?:cep\s*)?\d{5}-?\d{3}", cleaned, re.I):
            continue
        if _PLAIN_NUMBER_RE.fullmatch(cleaned):
            if not number:
                number = cleaned
            continue
        if _is_region_token(cleaned):
            if "guaruja" in _normalize_ascii_lower(cleaned):
                has_city = True
            continue
        if not street:
            trailing = _TRAILING_NUMBER_RE.match(cleaned)
            if trailing and not number and len(trailing.group(1).split()) >= 2:
                cleaned, number = trailing.group(1).strip(), trailing.group(2)
            street = cleaned
        else:
            others.append(cleaned)

    neighborhood = others[0] if others else ""
    base_parts = [p for p in [street, number, *others] if p]
    city_suffix = "Guarujá, SP, Brasil" if not has_city else "Guarujá, SP"
    query = ", ".join(base_parts + [city_suffix]) if base_parts else ""
    street_query = ", ".join([p for p in [street, *others] if p] + [city_suffix]) if street else ""
    return {
        "original": str(raw or ""),
        "normalized": text,
        "street": street,
        "number": number,
        "neighborhood": neighborhood,
        "others": others,
        "cep": cep,
        "has_city": has_city,
        "query": query,
        "street_query": street_query,
        "suggest_text": ", ".join(base_parts),
    }


def tidy_street_name(name):
    words = str(name or "").split()
    tidy = []
    for index, word in enumerate(words):
        lower = word.lower()
        if index > 0 and lower in _LOWERCASE_WORDS:
            tidy.append(lower)
        else:
            tidy.append(word[:1].upper() + word[1:])
    return re.sub(r"^Avenida\b", "Av.", " ".join(tidy))


def format_address_label(street, number="", neighborhood="", city="Guarujá", uf="SP"):
    main = tidy_street_name(street)
    if main and number:
        main = f"{main}, {number}"
    city_part = f"{city}/{uf}" if city and uf else (city or "")
    hood = neighborhood if neighborhood and _normalize_ascii_lower(neighborhood) != _normalize_ascii_lower(city) else ""
    region = ", ".join(p for p in [hood, city_part] if p)
    if main and region:
        return f"{main} — {region}"
    return main or region


def point_in_geocode_extent(lat, lng):
    xmin, ymin, xmax, ymax = GEOCODE_EXTENT
    return ymin <= lat <= ymax and xmin <= lng <= xmax


def geocode_http_get_json(url, params=None, timeout=GEOCODE_TIMEOUT_SECONDS):
    """GET returning parsed JSON or None on any network/parse failure."""
    full_url = f"{url}?{urlencode(params)}" if params else url
    request = UrlRequest(
        full_url,
        headers={
            "User-Agent": GEOCODE_USER_AGENT,
            "Accept": "application/json",
            "Accept-Language": "pt-BR,pt;q=0.9",
        },
    )
    try:
        with url_urlopen(request, timeout=timeout) as response:
            return json.loads(response.read(2_000_000).decode("utf-8"))
    except Exception:  # noqa: BLE001 - provider failure must never break the API
        return None


def geocode_cache_get(key):
    with GEOCODE_CACHE_LOCK:
        entry = GEOCODE_CACHE.get(key)
    if entry and (time.time() - entry[0]) < GEOCODE_CACHE_TTL_SECONDS:
        return entry[1]
    return None


def geocode_cache_set(key, value):
    with GEOCODE_CACHE_LOCK:
        if len(GEOCODE_CACHE) >= GEOCODE_CACHE_MAX_ENTRIES:
            oldest = min(GEOCODE_CACHE, key=lambda k: GEOCODE_CACHE[k][0])
            GEOCODE_CACHE.pop(oldest, None)
        GEOCODE_CACHE[key] = (time.time(), value)


def _build_geocode_result(lat, lng, street, number, neighborhood, city, postal, precise, approximate, provider, **extra):
    result = {
        "lat": round(float(lat), 7),
        "lng": round(float(lng), 7),
        "label": format_address_label(street, number, neighborhood, city or "Guarujá", "SP"),
        "street": tidy_street_name(street),
        "number": number or "",
        "neighborhood": neighborhood or "",
        "city": city or "Guarujá",
        "postal": postal or "",
        "precise": bool(precise),
        "approximate": bool(approximate),
        "note": APPROXIMATE_NUMBER_NOTE if approximate else "",
        "provider": provider,
    }
    result.update(extra)
    return result


def _arcgis_candidate_to_result(candidate, parsed, provider="arcgis"):
    location = candidate.get("location") or {}
    try:
        lat = float(location.get("y"))
        lng = float(location.get("x"))
    except (TypeError, ValueError):
        return None
    if not point_in_geocode_extent(lat, lng):
        return None
    attrs = candidate.get("attributes") or {}
    addr_type = str(attrs.get("Addr_type") or "")
    score = float(candidate.get("score") or 0)
    if score < 75:
        return None
    if parsed.get("street") and addr_type not in ARCGIS_PRECISE_TYPES | ARCGIS_STREET_TYPES | {"POI"}:
        return None  # evita cair no centro genérico da cidade quando o usuário digitou uma rua
    match_addr = str(attrs.get("Match_addr") or candidate.get("address") or "")
    st_addr = str(attrs.get("StAddr") or match_addr.split(",")[0]).strip()
    add_num = str(attrs.get("AddNum") or "").strip()
    street_name = st_addr
    if add_num:
        street_name = re.sub(rf"[\s,]*\b{re.escape(add_num)}\b\s*$", "", st_addr).strip() or st_addr
    user_number = parsed.get("number", "")
    precise = addr_type in ARCGIS_PRECISE_TYPES and bool(add_num)
    number = add_num if precise else user_number
    approximate = bool(user_number) and (not precise or add_num.lower() != user_number.lower())
    if approximate:
        number = user_number
    city = str(attrs.get("City") or "Guarujá")
    neighborhood = parsed.get("neighborhood") or str(attrs.get("Nbrhd") or "")
    return _build_geocode_result(
        lat, lng, street_name, number, neighborhood, city, attrs.get("Postal") or "",
        precise and not approximate, approximate, provider,
        addrType=addr_type, score=round(score, 2), matchAddress=match_addr,
    )


def _result_sort_key(result):
    return (
        "guaruja" not in _normalize_ascii_lower(result.get("city", "")),
        not result.get("precise"),
        -float(result.get("score") or 0),
    )


def arcgis_find_address(parsed, magic_key="", single_line="", provider="arcgis"):
    params = {
        "f": "json",
        "SingleLine": single_line or parsed["query"],
        "outFields": ARCGIS_OUT_FIELDS,
        "searchExtent": GEOCODE_EXTENT_PARAM,
        "countryCode": "BRA",
        "maxLocations": "5",
    }
    if magic_key:
        params["magicKey"] = magic_key
    data = geocode_http_get_json(f"{ARCGIS_GEOCODE_BASE}/findAddressCandidates", params)
    if not isinstance(data, dict):
        return None
    results = [
        r for r in (_arcgis_candidate_to_result(c, parsed, provider) for c in data.get("candidates") or []) if r
    ]
    if not results:
        return None
    results.sort(key=_result_sort_key)
    return results[0]


def viacep_lookup_cep(cep):
    if not re.fullmatch(r"\d{8}", cep or ""):
        return None
    data = geocode_http_get_json(f"{VIACEP_BASE}/{cep}/json/")
    if not isinstance(data, dict) or data.get("erro"):
        return None
    return data


def viacep_search_street(street):
    bare = _STREET_TYPE_PREFIX_RE.sub("", str(street or "").strip())
    if len(bare) < 3:
        return None
    data = geocode_http_get_json(f"{VIACEP_BASE}/SP/Guaruja/{quote(bare)}/json/")
    if not isinstance(data, list) or not data:
        return None
    target = _normalize_ascii_lower(bare)
    for item in data:
        if target in _normalize_ascii_lower(item.get("logradouro", "")):
            return item
    return data[0]


def nominatim_geocode(street, number="", neighborhood="", city="Guarujá", provider="nominatim"):
    """Street + number first; then street only, keeping the typed number as approximate."""
    if not street:
        return None
    base = {
        "format": "jsonv2",
        "addressdetails": "1",
        "limit": "5",
        "countrycodes": "br",
        "viewbox": "-46.36,-23.84,-46.12,-24.06",
        "bounded": "1",
        "accept-language": "pt-BR",
    }
    region = {"city": city or "Guarujá", "state": "São Paulo", "country": "Brasil"}
    attempts = []
    if number:
        attempts.append(dict(base, street=f"{number} {street}", **region))
    attempts.append(dict(base, street=street, **region))
    if neighborhood:
        attempts.append(dict(base, q=f"{street}, {neighborhood}, {city or 'Guarujá'}, SP"))
    for params in attempts:
        data = geocode_http_get_json(NOMINATIM_SEARCH_URL, params)
        if not isinstance(data, list):
            continue
        candidates = []
        for item in data:
            try:
                lat = float(item.get("lat"))
                lng = float(item.get("lon"))
            except (TypeError, ValueError):
                continue
            address = item.get("address") or {}
            road = address.get("road") or address.get("pedestrian") or ""
            if not point_in_geocode_extent(lat, lng) or not road:
                continue
            item_city = address.get("city") or address.get("town") or address.get("municipality") or "Guarujá"
            candidates.append(("guaruja" not in _normalize_ascii_lower(item_city), lat, lng, road, address, item_city))
        if not candidates:
            continue
        candidates.sort(key=lambda c: c[0])
        _, lat, lng, road, address, item_city = candidates[0]
        house = str(address.get("house_number") or "").strip()
        precise = bool(number) and house.lower() == number.lower()
        approximate = bool(number) and not precise
        hood = neighborhood or address.get("suburb") or address.get("neighbourhood") or ""
        return _build_geocode_result(
            lat, lng, road, number, hood, item_city, address.get("postcode") or "",
            precise, approximate, provider,
        )
    return None


def _geocode_from_viacep(via, parsed, provider_prefix="viacep"):
    street = str(via.get("logradouro") or "").strip()
    if not street:
        return None
    city = via.get("localidade") or "Guarujá"
    neighborhood = parsed.get("neighborhood") or via.get("bairro") or ""
    number = parsed.get("number", "")
    sub_parsed = dict(parsed, street=street, neighborhood=neighborhood)
    single_line = ", ".join(p for p in [street, number, via.get("bairro") or "", city, via.get("uf") or "SP"] if p)
    result = arcgis_find_address(sub_parsed, single_line=single_line, provider=f"{provider_prefix}+arcgis")
    if not result:
        result = nominatim_geocode(street, number, neighborhood, city, provider=f"{provider_prefix}+nominatim")
    if result and via.get("cep") and len(re.sub(r"\D", "", str(result.get("postal") or ""))) < 8:
        result["postal"] = via["cep"]
    return result


def geocode_search_address(raw, magic_key=""):
    parsed = normalize_address_query(raw)
    if not parsed["street"] and not parsed["cep"]:
        return None, parsed
    cache_key = ("search", parsed["query"].casefold(), parsed["cep"], magic_key or "")
    cached = geocode_cache_get(cache_key)
    if cached:
        return cached, parsed

    result = None
    if parsed["cep"] and not parsed["street"]:
        via = viacep_lookup_cep(parsed["cep"])
        if via:
            result = _geocode_from_viacep(via, parsed)
    else:
        result = arcgis_find_address(parsed, magic_key=magic_key)
        if not result and magic_key:
            result = arcgis_find_address(parsed)
        if not result and parsed["cep"]:
            via = viacep_lookup_cep(parsed["cep"])
            if via:
                result = _geocode_from_viacep(via, parsed)
        if not result:
            via = viacep_search_street(parsed["street"])
            if via:
                result = _geocode_from_viacep(via, parsed)
        if not result:
            result = nominatim_geocode(parsed["street"], parsed["number"], parsed["neighborhood"])

    if result:
        geocode_cache_set(cache_key, result)
    return result, parsed


def _parse_arcgis_suggestion_text(text):
    segments = [s.strip() for s in str(text or "").split(",") if s.strip()]
    if not segments:
        return "", "", "", ""
    street, number = segments[0], ""
    trailing = _TRAILING_NUMBER_RE.match(street)
    if trailing:
        street, number = trailing.group(1).strip(), trailing.group(2)
    city = ""
    neighborhood = ""
    rest = [s for s in segments[1:] if s.upper() != "BRA" and not _CEP_RE.fullmatch(s) and not re.fullmatch(r"\d{5}", s)]
    for index, seg in enumerate(rest):
        if "guaruja" in _normalize_ascii_lower(seg):
            city = "Guarujá"
            neighborhood = rest[index - 1] if index > 0 else ""
            break
    if not city and rest:
        # Formato ArcGIS: "<rua>, <bairro>, <cidade>, <estado>" ou "<rua>, <cidade>, <estado>"
        state_less = [s for s in rest if _normalize_ascii_lower(s) not in {"sao paulo", "sp"}]
        city = state_less[-1] if state_less else ""
        neighborhood = state_less[-2] if len(state_less) >= 2 else ""
    return street, number, neighborhood, city


def geocode_suggest_addresses(raw, limit=6):
    parsed = normalize_address_query(raw)
    if len(parsed["normalized"]) < 3:
        return [], parsed
    cache_key = ("suggest", parsed["normalized"].casefold())
    cached = geocode_cache_get(cache_key)
    if cached is not None:
        return cached, parsed

    items = []
    user_number = parsed["number"]
    if parsed["cep"] and not parsed["street"]:
        via = viacep_lookup_cep(parsed["cep"])
        if via and via.get("logradouro"):
            city = via.get("localidade") or "Guarujá"
            items.append({
                "label": format_address_label(via["logradouro"], user_number, via.get("bairro", ""), city, via.get("uf") or "SP"),
                "sub": f"CEP {via.get('cep') or parsed['cep']} • ViaCEP",
                "text": ", ".join(p for p in [via["logradouro"], user_number, via.get("bairro", ""), city, via.get("uf") or "SP"] if p),
                "magicKey": "",
                "number": user_number,
                "approximate": False,
                "provider": "viacep",
            })
    else:
        suggest_candidates = [parsed["suggest_text"] or parsed["normalized"]]
        if parsed["street"] and parsed["others"]:
            shorter = ", ".join(p for p in [parsed["street"], user_number] if p)
            if shorter and shorter not in suggest_candidates:
                suggest_candidates.append(shorter)
        arcgis_items = []
        for suggest_q in suggest_candidates:
            data = geocode_http_get_json(
                f"{ARCGIS_GEOCODE_BASE}/suggest",
                {
                    "f": "json",
                    "text": suggest_q,
                    "searchExtent": GEOCODE_EXTENT_PARAM,
                    "location": "-46.25,-23.97",
                    "countryCode": "BRA",
                    "maxSuggestions": "8",
                },
            )
            for suggestion in (data or {}).get("suggestions", []) if isinstance(data, dict) else []:
                if suggestion.get("isCollection"):
                    continue
                text = suggestion.get("text", "")
                street, number, neighborhood, city = _parse_arcgis_suggestion_text(text)
                if not street or _is_region_token(street):
                    continue
                in_guaruja = "guaruja" in _normalize_ascii_lower(city)
                approximate = bool(user_number) and number.lower() != user_number.lower()
                shown_number = user_number if approximate else number
                display_hood = neighborhood or parsed["neighborhood"]
                item = {
                    "label": format_address_label(street, shown_number, display_hood, city or "Guarujá", "SP"),
                    "sub": (
                        f"Número {user_number} aproximado na rua • toque para localizar"
                        if approximate else "Endereço em Guarujá/SP" if in_guaruja else "Baixada Santista/SP"
                    ),
                    "text": (
                        ", ".join(p for p in [street, user_number, display_hood, city or "Guarujá", "SP"] if p)
                        if approximate else text
                    ),
                    "magicKey": "" if approximate else suggestion.get("magicKey", ""),
                    "number": shown_number,
                    "approximate": approximate,
                    "provider": "arcgis",
                    "_rank": (not in_guaruja, approximate),
                }
                arcgis_items.append(item)
            if arcgis_items:
                break
        arcgis_items.sort(key=lambda it: it["_rank"])
        for item in arcgis_items:
            item.pop("_rank", None)
        items.extend(arcgis_items)

        if not items:
            nom_queries = [q for q in (parsed["query"], parsed["street_query"]) if q]
            for nom_q in dict.fromkeys(nom_queries):
                data = geocode_http_get_json(
                    NOMINATIM_SEARCH_URL,
                    {
                        "format": "jsonv2",
                        "addressdetails": "1",
                        "limit": "5",
                        "countrycodes": "br",
                        "viewbox": "-46.36,-23.84,-46.12,-24.06",
                        "bounded": "1",
                        "accept-language": "pt-BR",
                        "q": nom_q,
                    },
                )
                for entry in data if isinstance(data, list) else []:
                    try:
                        lat = float(entry.get("lat"))
                        lng = float(entry.get("lon"))
                    except (TypeError, ValueError):
                        continue
                    address = entry.get("address") or {}
                    road = address.get("road") or address.get("pedestrian") or ""
                    if not road or not point_in_geocode_extent(lat, lng):
                        continue
                    house = str(address.get("house_number") or "")
                    approximate = bool(user_number) and house.lower() != user_number.lower()
                    shown_number = user_number or house
                    hood = parsed["neighborhood"] or address.get("suburb") or address.get("neighbourhood") or ""
                    items.append({
                        "label": format_address_label(road, shown_number, hood, address.get("city") or "Guarujá", "SP"),
                        "sub": f"Número {user_number} aproximado na rua" if approximate else "OpenStreetMap",
                        "text": ", ".join(p for p in [road, shown_number, hood, "Guarujá", "SP"] if p),
                        "magicKey": "",
                        "number": shown_number,
                        "approximate": approximate,
                        "provider": "nominatim",
                        "lat": round(lat, 7),
                        "lng": round(lng, 7),
                    })
                if items:
                    break

    unique = []
    seen = set()
    for item in items:
        key = _normalize_ascii_lower(item["label"])
        if key in seen:
            continue
        seen.add(key)
        unique.append(item)
    unique = unique[:limit]
    if unique:
        geocode_cache_set(cache_key, unique)
    return unique, parsed


def distance_meters(latitude_a, longitude_a, latitude_b, longitude_b):
    """Approximate distance used only to select a nearby local map point."""
    earth_radius = 6_371_000
    lat_a = math.radians(latitude_a)
    lat_b = math.radians(latitude_b)
    delta_lat = math.radians(latitude_b - latitude_a)
    delta_lng = math.radians(longitude_b - longitude_a)
    value = (
        math.sin(delta_lat / 2) ** 2
        + math.cos(lat_a) * math.cos(lat_b) * math.sin(delta_lng / 2) ** 2
    )
    return earth_radius * 2 * math.atan2(math.sqrt(value), math.sqrt(1 - value))


class CuidacaoRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        origin = self.headers.get("Origin", "").rstrip("/")
        if origin and self.is_allowed_origin(origin):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Credentials", "true")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type, X-CSRF-Token")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
            self.send_header("Access-Control-Max-Age", "86400")
            self.send_header("Vary", "Origin, Accept-Encoding")
        else:
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; "
            "img-src 'self' data: blob: https:; "
            "style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com https://cdn.jsdelivr.net https://vlibras.gov.br; "
            "script-src 'self' 'unsafe-inline' https://unpkg.com https://cdn.jsdelivr.net https://vlibras.gov.br; "
            "font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net https://vlibras.gov.br; "
            "frame-src 'self' https://vlibras.gov.br; "
            "connect-src 'self' https://cuidacao-api.onrender.com https://viacep.com.br https://brasilapi.com.br https://nominatim.openstreetmap.org https://api.bigdatacloud.net https://api.rss2json.com https://cdn.jsdelivr.net https://vlibras.gov.br; "
            "media-src 'self' data: blob:; "
            "worker-src 'self' blob:; "
            "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
        )
        super().end_headers()

    def is_allowed_origin(self, origin):
        clean = origin.rstrip("/")
        configured = os.environ.get("CUIDACAO_ALLOWED_ORIGINS")
        allowed = (
            {item.strip().rstrip("/") for item in configured.split(",") if item.strip()}
            if configured is not None
            else set(CORS_ORIGINS_DEFAULT)
        )
        allowed.update({
            "https://yayayyayyay.github.io",
            "https://cuidacao.netlify.app",
            "https://localhost",
            "http://localhost",
            "capacitor://localhost",
            "ionic://localhost",
        })
        public_origin = os.environ.get("PUBLIC_ORIGIN", "").rstrip("/")
        if public_origin:
            allowed.add(public_origin)
        if clean in allowed or "*" in allowed:
            return True
        if clean.startswith("https://") and clean.endswith(".netlify.app"):
            return True
        if clean.startswith("https://") and clean.endswith(".github.io"):
            return True
        if clean.startswith("https://") and clean.endswith(".onrender.com"):
            return True
        return False

    def client_accepts_gzip(self):
        accept_encoding = self.headers.get("Accept-Encoding", "").lower()
        return "gzip" in accept_encoding

    def maybe_gzip(self, body, content_type):
        if (
            self.client_accepts_gzip()
            and len(body) > GZIP_MIN_BYTES
            and content_type.startswith(GZIP_COMPRESSIBLE_PREFIXES)
        ):
            return gzip.compress(body, compresslevel=6), True
        return body, False

    def resolve_public_file(self, path):
        if path in PUBLIC_FILES:
            rel = "index.html" if path == "/" else path.lstrip("/")
            candidate = (ROOT / rel).resolve()
            if candidate.parent == ROOT.resolve() and candidate.is_file():
                return candidate
            return None
        icon_match = re.fullmatch(r"/icons/([A-Za-z0-9._-]+\.(?:png|svg|ico|webp))", path)
        if icon_match:
            icons_root = (ROOT / "icons").resolve()
            candidate = (icons_root / icon_match.group(1)).resolve()
            if candidate.parent == icons_root and candidate.is_file():
                return candidate
        team_match = re.fullmatch(r"/assets/equipe/([A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp))", path)
        if team_match:
            equipe_root = (ROOT / "assets" / "equipe").resolve()
            candidate = (equipe_root / team_match.group(1)).resolve()
            if candidate.parent == equipe_root and candidate.is_file():
                return candidate
        return None

    def static_cache_control(self, file_path):
        ext = file_path.suffix.lower()
        if ext in {".png", ".jpg", ".jpeg", ".svg", ".ico", ".webp"}:
            return "public, max-age=86400"
        if ext in {".css", ".js"} or file_path.name == "medicamentos-anvisa.json":
            return "public, max-age=3600"
        return "no-cache"

    def serve_public_file(self, path, head_only=False):
        file_path = self.resolve_public_file(path)
        if not file_path:
            self.send_error(404, "Arquivo não encontrado.")
            return
        ext = file_path.suffix.lower()
        content_type = STATIC_MIME_TYPES.get(ext, "application/octet-stream")
        raw_body = file_path.read_bytes()
        body, is_gzip = self.maybe_gzip(raw_body, content_type)
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", self.static_cache_control(file_path))
        if is_gzip:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def send_json(self, status_code, payload, headers=()):
        raw_body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        content_type = "application/json; charset=utf-8"
        body, is_gzip = self.maybe_gzip(raw_body, content_type)
        self.send_response(status_code)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", "no-cache, no-store")
        if is_gzip:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(body)))
        for name, value in headers:
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def error_json(self, status_code, message):
        self.send_json(status_code, {"status": "error", "message": message})

    def read_body(self, limit):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.error_json(400, "Tamanho da requisição inválido.")
            return None
        if length < 0:
            self.error_json(400, "Tamanho da requisição inválido.")
            return None
        if length > limit:
            self.error_json(413, "A requisição excede o limite permitido.")
            return None
        return self.rfile.read(length)

    def read_json(self, limit=MAX_JSON_BODY):
        body = self.read_body(limit)
        if body is None:
            return None
        try:
            payload = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.error_json(400, "O corpo JSON da requisição é inválido.")
            return None
        if not isinstance(payload, dict):
            self.error_json(400, "O corpo da requisição deve ser um objeto JSON.")
            return None
        return payload

    def cookie_value(self, name):
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except (ValueError, TypeError):
            return None
        morsel = cookie.get(name)
        return morsel.value if morsel else None

    def secure_cookie(self):
        configured = os.environ.get("COOKIE_SECURE")
        if configured is not None:
            return configured == "1"
        return urlsplit(os.environ.get("PUBLIC_ORIGIN", "")).scheme == "https"

    def cookie_headers(self, session_token, csrf_token, clear=False):
        secure = "; Secure" if self.secure_cookie() else ""
        max_age = "0" if clear else str(int(SESSION_TTL.total_seconds()))
        session_value = "" if clear else session_token
        csrf_value = "" if clear else csrf_token
        return (
            (
                "Set-Cookie",
                f"cuidacao_session={session_value}; Path=/; HttpOnly; SameSite=Strict; Max-Age={max_age}{secure}",
            ),
            (
                "Set-Cookie",
                f"cuidacao_csrf={csrf_value}; Path=/; SameSite=Strict; Max-Age={max_age}{secure}",
            ),
        )

    def require_same_origin(self):
        if self.headers.get("Sec-Fetch-Site", "").lower() == "cross-site":
            origin = self.headers.get("Origin", "").rstrip("/")
            if not origin or not self.is_allowed_origin(origin):
                self.error_json(403, "Requisição de outra origem não permitida.")
                return False
        origin = self.headers.get("Origin")
        if not origin:
            return True
        public_origin = os.environ.get("PUBLIC_ORIGIN", "").rstrip("/")
        if public_origin:
            expected = public_origin
        else:
            proto = "https" if self.secure_cookie() else "http"
            expected = f"{proto}://{self.headers.get('Host', '')}"
        if origin.rstrip("/") != expected and not self.is_allowed_origin(origin):
            self.error_json(403, "Requisição de outra origem não permitida.")
            return False
        return True

    def current_session(self):
        authorization = self.headers.get("Authorization", "")
        if authorization:
            match = re.fullmatch(r"Bearer ([A-Za-z0-9_-]+)", authorization)
            if not match:
                return None
            token = match.group(1)
            auth_method = "bearer"
        else:
            token = self.cookie_value("cuidacao_session")
            auth_method = "cookie"
        if not token:
            return None
        now = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                """
                SELECT s.token_hash, s.csrf_hash, s.expires_at,
                       u.id, u.name, u.email, u.neighborhood, u.role,
                       u.avatar_storage_key, u.avatar_content_type,
                       u.accessibility_prefs,
                       u.privacy_consent_version, u.privacy_consent_at,
                       u.adult_declared, u.sync_accessibility_opt_in
                FROM sessions s JOIN users u ON u.id = s.user_id
                WHERE s.token_hash = ? AND s.expires_at > ?
                """,
                (hash_token(token), now),
            ).fetchone()
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
        if not row:
            return None
        session = dict(row)
        session["_auth_method"] = auth_method
        return session

    def require_session(self, roles=None):
        session = self.current_session()
        if not session:
            self.error_json(401, "Entre na sua conta para continuar.")
            return None
        if roles and session["role"] not in roles:
            self.error_json(403, "Você não tem permissão para esta operação.")
            return None
        return session

    def require_csrf(self, session):
        if not self.require_same_origin():
            return False
        header_token = self.headers.get("X-CSRF-Token", "")
        cookie_token = self.cookie_value("cuidacao_csrf")
        if (
            not header_token
            or (
                session.get("_auth_method") == "cookie"
                and (
                    not cookie_token
                    or not hmac.compare_digest(cookie_token, header_token)
                )
            )
            or not hmac.compare_digest(hash_token(header_token), session["csrf_hash"])
        ):
            self.error_json(403, "Token de segurança inválido. Atualize a página e tente novamente.")
            return False
        return True

    def user_payload(self, session):
        sync_opt_in = bool(session.get("sync_accessibility_opt_in"))
        prefs = parse_accessibility_prefs(session.get("accessibility_prefs")) if sync_opt_in else parse_accessibility_prefs("{}")
        payload = {
            "id": session["id"],
            "name": session["name"],
            "email": session["email"],
            "neighborhood": session["neighborhood"],
            "role": session["role"],
            "accessibility_prefs": prefs,
            "privacy_consent_version": session.get("privacy_consent_version") or "",
            "privacy_consent_at": session.get("privacy_consent_at") or "",
            "adult_declared": bool(session.get("adult_declared")),
            "sync_accessibility_opt_in": sync_opt_in,
            "syncAccessibilityOptIn": sync_opt_in,
        }
        if session.get("avatar_storage_key"):
            payload["avatarUrl"] = f"/api/v1/auth/avatar?v={session['avatar_storage_key']}"
        return payload

    def create_session(self, user_id):
        raw_token = secrets.token_urlsafe(32)
        csrf_token = secrets.token_urlsafe(32)
        created_at = utc_now()
        expires_at = (datetime.now(timezone.utc) + SESSION_TTL).isoformat(timespec="seconds")
        with database_connection(DATABASE_PATH) as connection:
            connection.execute(
                "INSERT INTO sessions(token_hash, user_id, csrf_hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?)",
                (hash_token(raw_token), user_id, hash_token(csrf_token), created_at, expires_at),
            )
            user = connection.execute(
                """
                SELECT id, name, email, neighborhood, role, avatar_storage_key, avatar_content_type,
                       accessibility_prefs, privacy_consent_version, privacy_consent_at,
                       adult_declared, sync_accessibility_opt_in
                FROM users WHERE id = ?
                """,
                (user_id,),
            ).fetchone()
        return raw_token, csrf_token, self.user_payload(dict(user))

    def login_bucket_key(self, email):
        remote = self.client_address[0] if self.client_address else ""
        return hash_token(f"{remote}\0{email}")

    def login_is_limited(self, bucket_key):
        now = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT locked_until FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
        return bool(row and row["locked_until"] and row["locked_until"] > now)

    def record_login_failure(self, bucket_key):
        now = datetime.now(timezone.utc)
        now_text = now.isoformat(timespec="seconds")
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT failures, window_started_at FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
            if not row or datetime.fromisoformat(row["window_started_at"]) < now - timedelta(minutes=15):
                failures = 1
                window_started_at = now_text
            else:
                failures = row["failures"] + 1
                window_started_at = row["window_started_at"]
            locked_until = (
                (now + timedelta(minutes=15)).isoformat(timespec="seconds")
                if failures >= 5
                else None
            )
            connection.execute(
                """
                INSERT INTO login_attempts(bucket_key, failures, window_started_at, locked_until)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(bucket_key) DO UPDATE SET
                  failures = excluded.failures,
                  window_started_at = excluded.window_started_at,
                  locked_until = excluded.locked_until
                """,
                (bucket_key, failures, window_started_at, locked_until),
            )

    def clear_login_failures(self, bucket_key):
        with database_connection(DATABASE_PATH) as connection:
            connection.execute("DELETE FROM login_attempts WHERE bucket_key = ?", (bucket_key,))

    def record_report_submission(self, user_id):
        now = datetime.now(timezone.utc)
        now_text = now.isoformat(timespec="seconds")
        window_start = now - REPORT_SUBMISSION_WINDOW
        bucket_key = hash_token(f"report\0{user_id}")
        with database_connection(DATABASE_PATH) as connection:
            connection.execute("BEGIN IMMEDIATE")
            row = connection.execute(
                "SELECT failures, window_started_at, locked_until FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
            if row and row["locked_until"] and row["locked_until"] > now_text:
                return False
            if row and datetime.fromisoformat(row["window_started_at"]) > window_start:
                failures = row["failures"] + 1
                started_at = row["window_started_at"]
            else:
                failures = 1
                started_at = now_text
            locked_until = (
                (now + REPORT_SUBMISSION_WINDOW).isoformat(timespec="seconds")
                if failures >= REPORT_SUBMISSION_LIMIT
                else None
            )
            connection.execute(
                """
                INSERT INTO login_attempts(bucket_key, failures, window_started_at, locked_until)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(bucket_key) DO UPDATE SET
                  failures = excluded.failures,
                  window_started_at = excluded.window_started_at,
                  locked_until = excluded.locked_until
                """,
                (bucket_key, failures, started_at, locked_until),
            )
        return True

    def parse_multipart_report(self):
        body = self.read_body(MAX_REPORT_BODY)
        if body is None:
            return None
        content_type = self.headers.get("Content-Type", "")
        if not content_type.lower().startswith("multipart/form-data;"):
            self.error_json(415, "Envie a denúncia como formulário multipart.")
            return None
        message = BytesParser(policy=default).parsebytes(
            f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("ascii")
            + body
        )
        if not message.is_multipart():
            self.error_json(400, "Formulário de denúncia inválido.")
            return None
        fields = {}
        photo = None
        for part in message.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if not name:
                continue
            if part.get_filename() is not None:
                if photo is not None:
                    self.error_json(400, "Envie no máximo uma fotografia.")
                    return None
                data = part.get_payload(decode=True) or b""
                if not data:
                    continue
                try:
                    detected_type, extension, _, _ = validate_photo(data)
                except ValueError as error:
                    status = 413 if len(data) > MAX_PHOTO_SIZE else 415
                    self.error_json(status, str(error))
                    return None
                photo = (data, detected_type, extension)
            else:
                data = part.get_payload(decode=True) or b""
                try:
                    fields[name] = data.decode("utf-8")
                except UnicodeDecodeError:
                    self.error_json(400, "Os campos do formulário devem usar UTF-8.")
                    return None
        return fields, photo

    def report_payload(self, connection, report, viewer=None):
        history = connection.execute(
            """
            SELECT h.previous_status, h.new_status, h.changed_at, u.name AS changed_by
            FROM report_status_history h
            LEFT JOIN users u ON u.id = h.changed_by_user_id
            WHERE h.report_id = ? ORDER BY h.id
            """,
            (report["id"],),
        ).fetchall()
        photos = connection.execute(
            "SELECT id, content_type, file_size FROM report_photos WHERE report_id = ?",
            (report["id"],),
        ).fetchall()
        author = connection.execute(
            "SELECT name, email FROM users WHERE id = ?",
            (report["user_id"],),
        ).fetchone()
        result = dict(report)
        if result.get("latitude") is None or result.get("longitude") is None:
            fb_lat, fb_lng = resolve_guaruja_neighborhood_coords(
                result.get("neighborhood", ""),
                result.get("location", ""),
            )
            result["latitude"] = fb_lat
            result["longitude"] = fb_lng
        is_anonymous = bool(result.get("is_anonymous", 0))
        result["is_anonymous"] = is_anonymous
        result["isAnonymous"] = is_anonymous

        is_owner_or_admin = (
            viewer is None
            or viewer.get("role") == "admin"
            or str(viewer.get("id", "")) == str(report["user_id"])
        )
        if is_owner_or_admin:
            result["autor_id"] = report["user_id"]
            result["author_name"] = author["name"] if author else ""
            result["author_email"] = author["email"] if author else ""
            result["location_masked"] = False
            result["coords_approximate_lgpd"] = False
        else:
            # Terceiros (outros moradores): preserva privacidade (LGPD Arts. 6º e 17)
            result["location"] = mask_public_address_number(result.get("location", ""))
            result["location_masked"] = True
            j_lat, j_lng = deterministic_public_jitter(
                result["latitude"],
                result["longitude"],
                result.get("protocol") or report["id"],
            )
            result["latitude"] = j_lat
            result["longitude"] = j_lng
            result["coords_approximate_lgpd"] = True
            result["author_email"] = ""
            if is_anonymous:
                result["user_id"] = ""
                result["autor_id"] = ""
                result["author_name"] = "Cidadão Anônimo"
            else:
                result["autor_id"] = report["user_id"]
                result["author_name"] = author["name"] if author else ""

        result.setdefault("neighborhood", "")
        result.setdefault("updated_at", "")
        result["status_label"] = REPORT_STATUSES[result["status"]]
        result["history"] = [
            {
                **dict(item),
                "changed_by": "Cidadão Anônimo" if (not is_owner_or_admin and is_anonymous) else item["changed_by"],
                "previous_status_label": REPORT_STATUSES.get(item["previous_status"]) if item["previous_status"] else None,
                "new_status_label": REPORT_STATUSES[item["new_status"]],
            }
            for item in history
        ]
        result["photos"] = (
            [
                {
                    **dict(photo),
                    "url": f"/api/v1/reports/{report['protocol']}/photos/{photo['id']}",
                }
                for photo in photos
            ]
            if is_owner_or_admin
            else []
        )
        return result

    def get_report_by_protocol(self, connection, protocol, user):
        if user["role"] == "admin":
            return connection.execute(
                "SELECT * FROM reports WHERE protocol = ?",
                (protocol,),
            ).fetchone()
        return connection.execute(
            "SELECT * FROM reports WHERE protocol = ? AND user_id = ?",
            (protocol, user["id"]),
        ).fetchone()

    def handle_register(self):
        if not self.require_same_origin():
            return
        payload = self.read_json()
        if payload is None:
            return
        name = str(payload.get("name", "")).strip()
        email = normalized_email(str(payload.get("email", "")))
        neighborhood = str(payload.get("neighborhood", "")).strip()
        password = payload.get("password", "")
        privacy_consent = payload.get("privacyConsent") is True or payload.get("privacy_consent") is True
        adult_declared = payload.get("adultDeclared") is True or payload.get("adult_declared") is True
        sync_a11y_opt_in = 1 if (
            payload.get("syncAccessibilityOptIn") is True or payload.get("sync_accessibility_opt_in") is True
        ) else 0
        if not privacy_consent:
            self.error_json(
                400,
                "É obrigatório ler e aceitar a Política de Privacidade (LGPD) para criar sua conta.",
            )
            return
        if not adult_declared:
            self.error_json(
                400,
                "É obrigatório declarar ter 18 anos ou mais, ou possuir autorização do responsável legal (Art. 14 da LGPD).",
            )
            return
        if not 2 <= len(name) <= 120:
            self.error_json(400, "Informe um nome com 2 a 120 caracteres.")
            return
        if not valid_email(email):
            self.error_json(400, "Informe um e-mail válido.")
            return
        if len(neighborhood) > 100:
            self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
            return
        if not isinstance(password, str) or not 6 <= len(password) <= 128:
            self.error_json(400, "A senha deve ter entre 6 e 128 caracteres.")
            return
        user_id = secrets.token_hex(16)
        now = utc_now()
        try:
            with database_connection(DATABASE_PATH) as connection:
                connection.execute(
                    """
                    INSERT INTO users(
                      id, name, email, neighborhood, password_hash, role,
                      privacy_consent_version, privacy_consent_at, adult_declared,
                      sync_accessibility_opt_in, created_at
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
                    """,
                    (
                        user_id,
                        name,
                        email,
                        neighborhood,
                        hash_password(password),
                        "admin" if email == "admin@cuidacao.org.br" else "citizen",
                        LGPD_CONSENT_VERSION,
                        now,
                        sync_a11y_opt_in,
                        now,
                    ),
                )
                record_audit_log(
                    connection,
                    action="user_register_consent",
                    actor_user_id=user_id,
                    actor_email=email,
                    target_type="user",
                    target_id=user_id,
                    details=f"Cadastro com aceite LGPD ({LGPD_CONSENT_VERSION}) e declaração Art. 14.",
                )
        except sqlite3.IntegrityError:
            self.error_json(409, "Já existe uma conta com este e-mail.")
            return
        token, csrf_token, user = self.create_session(user_id)
        self.send_json(
            201,
            {"status": "success", "user": user, "token": token, "csrfToken": csrf_token},
            self.cookie_headers(token, csrf_token),
        )

    def handle_login(self):
        if not self.require_same_origin():
            return
        payload = self.read_json()
        if payload is None:
            return
        email = normalized_email(str(payload.get("email", "")))
        password = payload.get("password", "")
        if not valid_email(email) or not isinstance(password, str) or len(password) > 128:
            self.error_json(400, "Informe um e-mail e uma senha válidos.")
            return
        bucket_key = self.login_bucket_key(email)
        if self.login_is_limited(bucket_key):
            self.error_json(429, "Muitas tentativas. Aguarde 15 minutos e tente novamente.")
            return
        with database_connection(DATABASE_PATH) as connection:
            user = connection.execute(
                "SELECT id, password_hash FROM users WHERE email = ? COLLATE NOCASE",
                (email,),
            ).fetchone()
        if not user:
            self.record_login_failure(bucket_key)
            self.error_json(404, 'Conta não encontrada, se ainda não criou, crie uma na aba "Criar Conta"')
            return
        if not verify_password(password, user["password_hash"]):
            self.record_login_failure(bucket_key)
            self.error_json(401, "Senha incorreta para esta conta.")
            return
        self.clear_login_failures(bucket_key)
        if email == "admin@cuidacao.org.br":
            with database_connection(DATABASE_PATH) as connection:
                connection.execute(
                    "UPDATE users SET role = 'admin' WHERE id = ? AND role != 'admin'",
                    (user["id"],),
                )
        token, csrf_token, user_payload = self.create_session(user["id"])
        self.send_json(
            200,
            {"status": "success", "user": user_payload, "token": token, "csrfToken": csrf_token},
            self.cookie_headers(token, csrf_token),
        )

    def handle_profile_update(self, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        allowed_fields = {
            "name",
            "neighborhood",
            "current_password",
            "new_password",
            "accessibility_prefs",
        }
        if not payload or not set(payload).issubset(allowed_fields):
            self.error_json(400, "Campos inválidos na atualização do perfil.")
            return
        name = str(payload.get("name", session["name"])).strip()
        neighborhood = str(payload.get("neighborhood", session["neighborhood"])).strip()
        current_password = payload.get("current_password", "")
        new_password = payload.get("new_password", "")
        new_prefs = None
        if "accessibility_prefs" in payload:
            if not isinstance(payload["accessibility_prefs"], dict):
                self.error_json(400, "Preferências de acessibilidade inválidas.")
                return
            new_prefs = sanitize_accessibility_prefs(
                payload["accessibility_prefs"], session.get("accessibility_prefs")
            )
        if not 2 <= len(name) <= 120:
            self.error_json(400, "Informe um nome com 2 a 120 caracteres.")
            return
        if len(neighborhood) > 100:
            self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
            return
        changing_password = bool(current_password or new_password)
        if changing_password:
            if not isinstance(current_password, str) or not isinstance(new_password, str):
                self.error_json(400, "Informe a senha atual e a nova senha.")
                return
            if not current_password:
                self.error_json(400, "Informe sua senha atual para definir uma nova senha.")
                return
            if not 8 <= len(new_password) <= 128:
                self.error_json(400, "A nova senha deve ter entre 8 e 128 caracteres.")
                return
        with database_connection(DATABASE_PATH) as connection:
            if changing_password:
                user_row = connection.execute(
                    "SELECT password_hash FROM users WHERE id = ?",
                    (session["id"],),
                ).fetchone()
                if not user_row or not verify_password(current_password, user_row["password_hash"]):
                    self.error_json(401, "A senha atual informada está incorreta.")
                    return
                connection.execute(
                    "UPDATE users SET name = ?, neighborhood = ?, password_hash = ? WHERE id = ?",
                    (name, neighborhood, hash_password(new_password), session["id"]),
                )
            else:
                connection.execute(
                    "UPDATE users SET name = ?, neighborhood = ? WHERE id = ?",
                    (name, neighborhood, session["id"]),
                )
            if new_prefs is not None:
                connection.execute(
                    "UPDATE users SET accessibility_prefs = ?, sync_accessibility_opt_in = 1 WHERE id = ?",
                    (json.dumps(new_prefs, ensure_ascii=False), session["id"]),
                )
            updated_user = connection.execute(
                """
                SELECT id, name, email, neighborhood, role, avatar_storage_key, avatar_content_type,
                       accessibility_prefs, privacy_consent_version, privacy_consent_at,
                       adult_declared, sync_accessibility_opt_in
                FROM users WHERE id = ?
                """,
                (session["id"],),
            ).fetchone()
        self.send_json(200, {"status": "success", "user": self.user_payload(dict(updated_user))})

    def handle_preferences_update(self, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        has_opt_in_key = "syncAccessibilityOptIn" in payload or "sync_accessibility_opt_in" in payload
        if has_opt_in_key:
            raw_opt = payload.get("syncAccessibilityOptIn", payload.get("sync_accessibility_opt_in"))
            if not isinstance(raw_opt, bool):
                self.error_json(400, "O campo syncAccessibilityOptIn deve ser booleano.")
                return
            sync_opt_in = raw_opt
        else:
            sync_opt_in = True

        with database_connection(DATABASE_PATH) as connection:
            if not sync_opt_in:
                # Art. 11 LGPD: opt-out limpa preferências de acessibilidade no banco; permanece apenas localStorage
                updated_prefs = parse_accessibility_prefs("{}")
                connection.execute(
                    "UPDATE users SET sync_accessibility_opt_in = 0, accessibility_prefs = '{}' WHERE id = ?",
                    (session["id"],),
                )
            else:
                raw_prefs = payload.get("accessibility_prefs", payload)
                if not isinstance(raw_prefs, dict):
                    self.error_json(400, "Envie um objeto JSON válido de preferências.")
                    return
                updated_prefs = sanitize_accessibility_prefs(raw_prefs, session.get("accessibility_prefs"))
                connection.execute(
                    "UPDATE users SET sync_accessibility_opt_in = 1, accessibility_prefs = ? WHERE id = ?",
                    (json.dumps(updated_prefs, ensure_ascii=False), session["id"]),
                )
            updated_user = connection.execute(
                """
                SELECT id, name, email, neighborhood, role, avatar_storage_key, avatar_content_type,
                       accessibility_prefs, privacy_consent_version, privacy_consent_at,
                       adult_declared, sync_accessibility_opt_in
                FROM users WHERE id = ?
                """,
                (session["id"],),
            ).fetchone()
        self.send_json(
            200,
            {
                "status": "success",
                "syncAccessibilityOptIn": sync_opt_in,
                "sync_accessibility_opt_in": sync_opt_in,
                "preferences": updated_prefs,
                "accessibility_prefs": updated_prefs,
                "user": self.user_payload(dict(updated_user)),
            },
        )

    def handle_export_data(self, session):
        with database_connection(DATABASE_PATH) as connection:
            user_row = connection.execute(
                """
                SELECT id, name, email, neighborhood, role, accessibility_prefs,
                       privacy_consent_version, privacy_consent_at,
                       adult_declared, sync_accessibility_opt_in, created_at
                FROM users WHERE id = ?
                """,
                (session["id"],),
            ).fetchone()
            if not user_row:
                self.error_json(404, "Conta não encontrada.")
                return
            report_rows = connection.execute(
                "SELECT * FROM reports WHERE user_id = ? ORDER BY created_at DESC",
                (session["id"],),
            ).fetchall()
            reports = [self.report_payload(connection, r, viewer=session) for r in report_rows]
            mural_rows = connection.execute(
                "SELECT * FROM community_posts WHERE user_id = ? ORDER BY created_at DESC, id DESC",
                (session["id"],),
            ).fetchall()
            mural_posts = [self.mural_payload(p) for p in mural_rows]
            record_audit_log(
                connection,
                action="user_data_export",
                actor_user_id=session["id"],
                actor_email=session["email"],
                target_type="user",
                target_id=session["id"],
                details=f"Exportação de dados LGPD ({len(reports)} denúncias, {len(mural_posts)} posts).",
            )
        sync_opt = bool(user_row["sync_accessibility_opt_in"])
        export_payload = {
            "status": "success",
            "exported_at": utc_now(),
            "controller": {
                "name": "Portal cuidAÇÃO — Guarujá/SP",
                "dpo_email": LGPD_DPO_EMAIL,
                "legal_basis": "Lei nº 13.709/2018 (LGPD) — Arts. 18 e 19",
            },
            "profile": {
                "id": user_row["id"],
                "name": user_row["name"],
                "email": user_row["email"],
                "neighborhood": user_row["neighborhood"],
                "role": user_row["role"],
                "created_at": user_row["created_at"],
            },
            "consent": {
                "privacy_consent_version": user_row["privacy_consent_version"] or "",
                "privacy_consent_at": user_row["privacy_consent_at"] or "",
                "adult_declared": bool(user_row["adult_declared"]),
                "sync_accessibility_opt_in": sync_opt,
            },
            "accessibility_prefs": parse_accessibility_prefs(user_row["accessibility_prefs"]) if sync_opt else {},
            "reports": reports,
            "mural_posts": mural_posts,
        }
        self.send_json(
            200,
            export_payload,
            headers=[
                ("Content-Disposition", 'attachment; filename="cuidacao-meus-dados-lgpd.json"'),
            ],
        )

    def handle_delete_own_account(self, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        password = payload.get("password")
        confirm_text = str(payload.get("confirmText") or payload.get("confirm_text") or "").strip().upper()
        files_to_remove = []
        with database_connection(DATABASE_PATH) as connection:
            user_row = connection.execute(
                "SELECT id, email, role, password_hash, avatar_storage_key FROM users WHERE id = ?",
                (session["id"],),
            ).fetchone()
            if not user_row:
                self.error_json(404, "Conta não encontrada.")
                return
            if password is not None:
                if not isinstance(password, str) or not password or not verify_password(password, user_row["password_hash"]):
                    self.error_json(400, "A senha atual informada está incorreta.")
                    return
            elif confirm_text != "EXCLUIR":
                self.error_json(400, "Informe sua senha atual para confirmar a exclusão definitiva da conta.")
                return

            if user_row["role"] == "admin":
                admin_count = connection.execute(
                    "SELECT COUNT(*) FROM users WHERE role = 'admin'"
                ).fetchone()[0]
                if admin_count <= 1:
                    self.error_json(400, "Não é possível excluir a conta pois você é o único administrador ativo do sistema.")
                    return

            if user_row["avatar_storage_key"]:
                files_to_remove.append(user_row["avatar_storage_key"])
            photo_rows = connection.execute(
                """
                SELECT rp.storage_key
                FROM report_photos rp
                JOIN reports r ON r.id = rp.report_id
                WHERE r.user_id = ?
                """,
                (user_row["id"],),
            ).fetchall()
            for prow in photo_rows:
                if prow["storage_key"]:
                    files_to_remove.append(prow["storage_key"])

            email_hash = hashlib.sha256(str(user_row["email"]).lower().encode("utf-8")).hexdigest()[:12]
            connection.execute("DELETE FROM reports WHERE user_id = ?", (user_row["id"],))
            connection.execute("DELETE FROM sessions WHERE user_id = ?", (user_row["id"],))
            connection.execute("DELETE FROM community_posts WHERE user_id = ?", (user_row["id"],))
            connection.execute("DELETE FROM notifications WHERE user_id = ?", (user_row["id"],))
            connection.execute("DELETE FROM users WHERE id = ?", (user_row["id"],))
            record_audit_log(
                connection,
                action="user_self_delete",
                actor_user_id=user_row["id"],
                actor_email=f"sha256:{email_hash}",
                target_type="user",
                target_id=user_row["id"],
                details="Autoexclusão da conta e eliminação de dados pessoais solicitada pelo titular (Art. 18 LGPD).",
            )
        for storage_key in files_to_remove:
            if storage_key and storage_key != DEMO_PHOTO_KEY:
                (UPLOAD_ROOT / storage_key).unlink(missing_ok=True)
        self.send_json(
            200,
            {"status": "success", "deleted": True, "message": "Sua conta e seus dados foram excluídos com sucesso."},
            self.cookie_headers("", "", clear=True),
        )

    def handle_avatar_update(self, session):
        if not self.require_csrf(session):
            return
        parsed = self.parse_multipart_report()
        if not parsed:
            return
        _, photo = parsed
        if not photo:
            self.error_json(400, "Escolha uma imagem para o perfil.")
            return
        data, content_type, extension = photo
        storage_key = secrets.token_hex(24) + extension
        UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
        photo_path = UPLOAD_ROOT / storage_key
        try:
            with photo_path.open("xb") as uploaded_file:
                uploaded_file.write(data)
            photo_path.chmod(0o600)
            with database_connection(DATABASE_PATH) as connection:
                old = connection.execute("SELECT avatar_storage_key FROM users WHERE id = ?", (session["id"],)).fetchone()
                connection.execute("UPDATE users SET avatar_storage_key = ?, avatar_content_type = ? WHERE id = ?", (storage_key, content_type, session["id"]))
            if old and old["avatar_storage_key"]:
                (UPLOAD_ROOT / old["avatar_storage_key"]).unlink(missing_ok=True)
        except OSError:
            photo_path.unlink(missing_ok=True)
            self.error_json(500, "Não foi possível salvar a foto do perfil.")
            return
        self.send_json(200, {"status": "success", "avatarUrl": f"/api/v1/auth/avatar?v={storage_key}"})

    def handle_create_report(self, session):
        if not self.require_csrf(session):
            return
        content_type = self.headers.get("Content-Type", "").lower()
        photo = None
        if content_type.startswith("application/json"):
            payload = self.read_json(MAX_MURAL_BODY)
            if payload is None:
                return
            fields = {
                "category": str(payload.get("category") or payload.get("categoria") or "").strip().lower(),
                "incident_type": str(payload.get("incident_type") or payload.get("tipo") or "").strip(),
                "location": str(payload.get("location") or payload.get("local") or "").strip(),
                "neighborhood": str(payload.get("neighborhood") or payload.get("bairro") or "").strip(),
                "description": str(payload.get("description") or payload.get("descricao") or "").strip(),
                "latitude": "" if payload.get("latitude") is None else str(payload.get("latitude")).strip(),
                "longitude": "" if payload.get("longitude") is None else str(payload.get("longitude")).strip(),
                "is_anonymous": "1" if _parse_bool_flag(payload.get("isAnonymous", payload.get("is_anonymous", False))) else "0",
            }
            if fields["category"] in {"proteção animal", "protecao animal"}:
                fields["category"] = "animal"
        else:
            parsed = self.parse_multipart_report()
            if parsed is None:
                return
            fields, photo = parsed
        category = fields.get("category", "")
        incident_type = fields.get("incident_type", "").strip()
        location = fields.get("location", "").strip()
        neighborhood = fields.get("neighborhood", "").strip()
        description = fields.get("description", "").strip()
        latitude_text = fields.get("latitude", "").strip()
        longitude_text = fields.get("longitude", "").strip()
        is_anonymous = 1 if _parse_bool_flag(fields.get("isAnonymous", fields.get("is_anonymous", False))) else 0
        latitude = longitude = None
        if category not in INCIDENT_TYPES:
            self.error_json(400, "Selecione uma categoria válida.")
            return
        if category == "outros":
            if not 3 <= len(incident_type) <= 160:
                self.error_json(400, "Especifique o tipo da ocorrência (3 a 160 caracteres).")
                return
        elif incident_type not in INCIDENT_TYPES[category]:
            self.error_json(400, "Selecione um tipo de ocorrência válido para a categoria.")
            return
        if not 3 <= len(location) <= 300:
            self.error_json(400, "O local deve ter de 3 a 300 caracteres.")
            return
        if len(neighborhood) > 100:
            self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
            return
        if not 10 <= len(description) <= 2000:
            self.error_json(400, "A descrição deve ter de 10 a 2000 caracteres.")
            return
        if bool(latitude_text) != bool(longitude_text):
            self.error_json(400, "Informe latitude e longitude juntas.")
            return
        if latitude_text:
            try:
                latitude = float(latitude_text)
                longitude = float(longitude_text)
            except ValueError:
                self.error_json(400, "As coordenadas informadas são inválidas.")
                return
            if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
                self.error_json(400, "As coordenadas informadas são inválidas.")
                return
        else:
            latitude, longitude = resolve_guaruja_neighborhood_coords(neighborhood, location)
        if photo and len(photo[0]) > MAX_PHOTO_SIZE:
            self.error_json(413, "A fotografia deve ter no máximo 5 MB.")
            return
        if not self.record_report_submission(session["id"]):
            self.error_json(
                429,
                "Limite de denúncias atingido. Aguarde 5 minutos antes de enviar outra.",
            )
            return

        created_at = utc_now()
        protocol = f"DEN-{datetime.now(timezone.utc).year}-{secrets.token_hex(5).upper()}"
        photo_id = secrets.token_hex(16) if photo else None
        storage_key = secrets.token_hex(24) + photo[2] if photo else None
        photo_path = UPLOAD_ROOT / storage_key if storage_key else None
        if photo_path:
            UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
            try:
                with photo_path.open("xb") as uploaded_file:
                    uploaded_file.write(photo[0])
                photo_path.chmod(0o600)
            except OSError:
                photo_path.unlink(missing_ok=True)
                self.log_error("Não foi possível armazenar a fotografia da denúncia")
                self.error_json(500, "Não foi possível armazenar a fotografia.")
                return

        try:
            with database_connection(DATABASE_PATH) as connection:
                cursor = connection.execute(
                    """
                    INSERT INTO reports(
                      protocol, user_id, category, incident_type, location, neighborhood, description,
                      latitude, longitude, is_anonymous, created_at, updated_at, status
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'recebida')
                    """,
                    (
                        protocol,
                        session["id"],
                        category,
                        incident_type,
                        location,
                        neighborhood,
                        description,
                        latitude,
                        longitude,
                        is_anonymous,
                        created_at,
                        created_at,
                    ),
                )
                report_id = cursor.lastrowid
                connection.execute(
                    """
                    INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                    VALUES (?, NULL, 'recebida', ?, ?)
                    """,
                    (report_id, session["id"], created_at),
                )
                if photo:
                    connection.execute(
                        """
                        INSERT INTO report_photos(id, report_id, storage_key, content_type, file_size, created_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                        """,
                        (photo_id, report_id, storage_key, photo[1], len(photo[0]), created_at),
                    )
                connection.execute(
                    """
                    INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                    VALUES (?, ?, 'report_received', ?, ?)
                    """,
                    (session["id"], report_id, f"Denúncia {protocol} recebida.", created_at),
                )
                report = connection.execute("SELECT * FROM reports WHERE id = ?", (report_id,)).fetchone()
                result = self.report_payload(connection, report, viewer=session)
        except sqlite3.IntegrityError:
            if photo_path:
                photo_path.unlink(missing_ok=True)
            self.error_json(400, "Não foi possível registrar os dados informados.")
            return
        except sqlite3.Error:
            if photo_path:
                photo_path.unlink(missing_ok=True)
            self.log_error("Falha ao salvar denúncia no SQLite")
            self.error_json(500, "Não foi possível registrar a denúncia.")
            return
        self.send_json(201, {"status": "success", "data": result})

    def handle_status_update(self, protocol, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        if set(payload) != {"status"} or payload.get("status") not in REPORT_STATUSES:
            self.error_json(400, "Envie somente um status válido.")
            return
        new_status = payload["status"]
        changed_at = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            report = connection.execute(
                "SELECT * FROM reports WHERE protocol = ?",
                (protocol,),
            ).fetchone()
            if not report:
                self.error_json(404, "Denúncia não encontrada.")
                return
            previous_status = report["status"]
            if previous_status == new_status:
                self.error_json(409, "A denúncia já está nesse status.")
                return
            connection.execute(
                "UPDATE reports SET status = ? WHERE id = ?",
                (new_status, report["id"]),
            )
            connection.execute(
                """
                INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (report["id"], previous_status, new_status, session["id"], changed_at),
            )
            connection.execute(
                """
                INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                VALUES (?, ?, 'report_status', ?, ?)
                """,
                (
                    report["user_id"],
                    report["id"],
                    f"O protocolo {protocol} foi atualizado para: {REPORT_STATUSES[new_status]}.",
                    changed_at,
                ),
            )
            if session["role"] == "admin" and report["user_id"] != session["id"]:
                record_audit_log(
                    connection,
                    action="admin_update_report_status",
                    actor_user_id=session["id"],
                    actor_email=session["email"],
                    target_type="report",
                    target_id=protocol,
                    details=f"Status alterado de '{previous_status}' para '{new_status}'.",
                )
            updated = connection.execute("SELECT * FROM reports WHERE id = ?", (report["id"],)).fetchone()
            result = self.report_payload(connection, updated, viewer=session)
        self.send_json(200, {"status": "success", "data": result})

    def find_report_any(self, connection, identifier):
        if str(identifier).isdigit():
            row = connection.execute(
                "SELECT * FROM reports WHERE id = ?",
                (int(identifier),),
            ).fetchone()
            if row:
                return row
        return connection.execute(
            "SELECT * FROM reports WHERE protocol = ?",
            (str(identifier),),
        ).fetchone()

    def handle_update_report(self, identifier, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json(MAX_MURAL_BODY)
        if payload is None:
            return
        with database_connection(DATABASE_PATH) as connection:
            report = self.find_report_any(connection, identifier)
            if not report:
                self.error_json(404, "Denúncia não encontrada.")
                return
            if report["user_id"] != session["id"] and session["role"] != "admin":
                self.error_json(403, "Apenas o autor da denúncia ou um administrador pode editá-la.")
                return

            raw_cat = payload.get("category", payload.get("categoria", report["category"]))
            category = str(raw_cat).strip().lower()
            if category in {"proteção animal", "protecao animal"}:
                category = "animal"
            incident_type = str(payload.get("incident_type", payload.get("tipo", report["incident_type"]))).strip()
            location = str(payload.get("location", payload.get("local", report["location"]))).strip()
            neighborhood = str(
                payload.get("neighborhood", payload.get("bairro", report["neighborhood"] if "neighborhood" in report.keys() else ""))
            ).strip()
            description = str(payload.get("description", payload.get("descricao", report["description"]))).strip()

            latitude = report["latitude"]
            longitude = report["longitude"]
            if "latitude" in payload or "longitude" in payload:
                lat_val = payload.get("latitude")
                lng_val = payload.get("longitude")
                if lat_val is None and lng_val is None:
                    latitude = longitude = None
                else:
                    try:
                        latitude = float(lat_val)
                        longitude = float(lng_val)
                    except (TypeError, ValueError):
                        self.error_json(400, "As coordenadas informadas são inválidas.")
                        return
                    if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
                        self.error_json(400, "As coordenadas informadas são inválidas.")
                        return

            if category not in INCIDENT_TYPES:
                self.error_json(400, "Selecione uma categoria válida.")
                return
            if not 3 <= len(incident_type) <= 160:
                self.error_json(400, "O tipo da ocorrência deve ter entre 3 e 160 caracteres.")
                return
            if category in {"ambiental", "animal"} and incident_type not in INCIDENT_TYPES[category]:
                # Permite edição se for um tipo conhecido ou texto livre consistente
                if len(incident_type) < 5:
                    self.error_json(400, "Selecione um tipo de ocorrência válido para a categoria.")
                    return
            if not 3 <= len(location) <= 300:
                self.error_json(400, "O local deve ter de 3 a 300 caracteres.")
                return
            if len(neighborhood) > 100:
                self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
                return
            if not 3 <= len(description) <= 2000:
                self.error_json(400, "A descrição deve ter de 3 a 2000 caracteres.")
                return

            if latitude is None or longitude is None:
                latitude, longitude = resolve_guaruja_neighborhood_coords(neighborhood, location)

            new_status = report["status"]
            if "status" in payload and session["role"] == "admin":
                candidate_status = str(payload.get("status", "")).strip()
                if candidate_status in REPORT_STATUSES:
                    new_status = candidate_status

            existing_anon = int(report["is_anonymous"]) if "is_anonymous" in report.keys() else 0
            if "isAnonymous" in payload or "is_anonymous" in payload:
                is_anonymous = 1 if _parse_bool_flag(payload.get("isAnonymous", payload.get("is_anonymous"))) else 0
            else:
                is_anonymous = existing_anon

            updated_at = utc_now()
            connection.execute(
                """
                UPDATE reports
                SET category = ?, incident_type = ?, location = ?, neighborhood = ?,
                    description = ?, latitude = ?, longitude = ?, is_anonymous = ?, updated_at = ?, status = ?
                WHERE id = ?
                """,
                (
                    category,
                    incident_type,
                    location,
                    neighborhood,
                    description,
                    latitude,
                    longitude,
                    is_anonymous,
                    updated_at,
                    new_status,
                    report["id"],
                ),
            )
            if new_status != report["status"]:
                connection.execute(
                    """
                    INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (report["id"], report["status"], new_status, session["id"], updated_at),
                )
            if session["role"] == "admin" and report["user_id"] != session["id"]:
                record_audit_log(
                    connection,
                    action="admin_update_report",
                    actor_user_id=session["id"],
                    actor_email=session["email"],
                    target_type="report",
                    target_id=report["protocol"],
                    details=f"Edição administrativa da denúncia {report['protocol']} (status={new_status}).",
                )
            updated = connection.execute("SELECT * FROM reports WHERE id = ?", (report["id"],)).fetchone()
            result = self.report_payload(connection, updated, viewer=session)
        self.send_json(200, {"status": "success", "data": result})

    def handle_delete_report(self, identifier, session):
        if not self.require_csrf(session):
            return
        with database_connection(DATABASE_PATH) as connection:
            report = self.find_report_any(connection, identifier)
            if not report:
                self.error_json(404, "Denúncia não encontrada.")
                return
            if report["user_id"] != session["id"] and session["role"] != "admin":
                self.error_json(403, "Apenas o autor da denúncia ou um administrador pode excluí-la.")
                return
            photos = connection.execute(
                "SELECT storage_key FROM report_photos WHERE report_id = ?",
                (report["id"],),
            ).fetchall()
            connection.execute("DELETE FROM reports WHERE id = ?", (report["id"],))
            if session["role"] == "admin" and report["user_id"] != session["id"]:
                record_audit_log(
                    connection,
                    action="admin_delete_report",
                    actor_user_id=session["id"],
                    actor_email=session["email"],
                    target_type="report",
                    target_id=report["protocol"],
                    details=f"Exclusão administrativa da denúncia {report['protocol']}.",
                )
        for photo in photos:
            if photo["storage_key"] and photo["storage_key"] != DEMO_PHOTO_KEY:
                (UPLOAD_ROOT / photo["storage_key"]).unlink(missing_ok=True)
        self.send_json(200, {"status": "success", "deleted": report["protocol"]})

    def mural_payload(self, row):
        try:
            supporters = json.loads(row["supporters_json"] or "[]")
        except json.JSONDecodeError:
            supporters = []
        try:
            feedbacks = json.loads(row["feedbacks_json"] or "[]")
        except json.JSONDecodeError:
            feedbacks = []
        return {
            "id": row["id"],
            "autor_id": row["user_id"],
            "user_id": row["user_id"],
            "autor": row["author_name"],
            "autorEmail": row["author_email"],
            "tema": row["topic"],
            "bairro": row["neighborhood"],
            "texto": row["content"],
            "imagem": row["image_data"],
            "curtidas": row["likes"],
            "apoiadores": supporters,
            "feedbacks": feedbacks,
            "createdAt": row["created_at"],
            "updatedAt": row["updated_at"],
        }

    def handle_list_mural(self):
        query = parse_qs(urlsplit(self.path).query)
        neighborhood = query.get("neighborhood", query.get("bairro", [""]))[0].strip()
        with database_connection(DATABASE_PATH) as connection:
            if neighborhood:
                rows = connection.execute(
                    """
                    SELECT * FROM community_posts
                    WHERE lower(neighborhood) LIKE lower(?)
                    ORDER BY created_at DESC, id DESC LIMIT 200
                    """,
                    (f"%{neighborhood[:100]}%",),
                ).fetchall()
            else:
                rows = connection.execute(
                    "SELECT * FROM community_posts ORDER BY created_at DESC, id DESC LIMIT 200"
                ).fetchall()
        data = [self.mural_payload(row) for row in rows]
        self.send_json(200, {"status": "success", "count": len(data), "data": data})

    def handle_create_mural(self, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json(MAX_MURAL_BODY)
        if payload is None:
            return
        topic = str(payload.get("tema") or payload.get("topic") or "Ação Comunitária").strip()
        neighborhood = str(payload.get("bairro") or payload.get("neighborhood") or session.get("neighborhood") or "").strip()
        content = str(payload.get("texto") or payload.get("content") or "").strip()
        image_data = str(payload.get("imagem") or payload.get("image_data") or "").strip()
        if not 2 <= len(topic) <= 100:
            self.error_json(400, "Informe uma área temática válida (2 a 100 caracteres).")
            return
        if len(neighborhood) > 100:
            self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
            return
        if not 1 <= len(content) <= 1000:
            self.error_json(400, "O texto do comunicado deve ter entre 1 e 1000 caracteres.")
            return
        now = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            cursor = connection.execute(
                """
                INSERT INTO community_posts(
                  user_id, author_name, author_email, topic, neighborhood,
                  content, image_data, likes, supporters_json, feedbacks_json,
                  created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, 0, '[]', '[]', ?, ?)
                """,
                (
                    session["id"],
                    session["name"],
                    session["email"],
                    topic,
                    neighborhood,
                    content,
                    image_data,
                    now,
                    now,
                ),
            )
            row = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (cursor.lastrowid,),
            ).fetchone()
        self.send_json(201, {"status": "success", "data": self.mural_payload(row)})

    def handle_update_mural(self, post_id, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json(MAX_MURAL_BODY)
        if payload is None:
            return
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (int(post_id),),
            ).fetchone()
            if not row:
                self.error_json(404, "Publicação não encontrada.")
                return
            if row["user_id"] != session["id"] and session["role"] != "admin":
                self.error_json(403, "Apenas o autor da publicação ou um administrador pode editá-la.")
                return
            topic = str(payload.get("tema", payload.get("topic", row["topic"]))).strip()
            neighborhood = str(payload.get("bairro", payload.get("neighborhood", row["neighborhood"]))).strip()
            content = str(payload.get("texto", payload.get("content", row["content"]))).strip()
            image_data = str(payload.get("imagem", payload.get("image_data", row["image_data"]))).strip()
            if not 2 <= len(topic) <= 100:
                self.error_json(400, "Informe uma área temática válida (2 a 100 caracteres).")
                return
            if len(neighborhood) > 100:
                self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
                return
            if not 1 <= len(content) <= 1000:
                self.error_json(400, "O texto do comunicado deve ter entre 1 e 1000 caracteres.")
                return
            updated_at = utc_now()
            connection.execute(
                """
                UPDATE community_posts
                SET topic = ?, neighborhood = ?, content = ?, image_data = ?, updated_at = ?
                WHERE id = ?
                """,
                (topic, neighborhood, content, image_data, updated_at, int(post_id)),
            )
            if session["role"] == "admin" and row["user_id"] != session["id"]:
                record_audit_log(
                    connection,
                    action="admin_update_mural",
                    actor_user_id=session["id"],
                    actor_email=session["email"],
                    target_type="mural_post",
                    target_id=str(post_id),
                    details=f"Edição administrativa do post #{post_id} no mural.",
                )
            updated = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (int(post_id),),
            ).fetchone()
        self.send_json(200, {"status": "success", "data": self.mural_payload(updated)})

    def handle_delete_mural(self, post_id, session):
        if not self.require_csrf(session):
            return
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (int(post_id),),
            ).fetchone()
            if not row:
                self.error_json(404, "Publicação não encontrada.")
                return
            if row["user_id"] != session["id"] and session["role"] != "admin":
                self.error_json(403, "Apenas o autor da publicação ou um administrador pode excluí-la.")
                return
            connection.execute("DELETE FROM community_posts WHERE id = ?", (int(post_id),))
            if session["role"] == "admin" and row["user_id"] != session["id"]:
                record_audit_log(
                    connection,
                    action="admin_delete_mural",
                    actor_user_id=session["id"],
                    actor_email=session["email"],
                    target_type="mural_post",
                    target_id=str(post_id),
                    details=f"Exclusão administrativa do post #{post_id} no mural.",
                )
        self.send_json(200, {"status": "success", "deleted": int(post_id)})

    def handle_like_mural(self, post_id, session):
        if not self.require_csrf(session):
            return
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (int(post_id),),
            ).fetchone()
            if not row:
                self.error_json(404, "Publicação não encontrada.")
                return
            try:
                supporters = json.loads(row["supporters_json"] or "[]")
            except json.JSONDecodeError:
                supporters = []
            email = session["email"]
            if email in supporters:
                supporters.remove(email)
            else:
                supporters.append(email)
            connection.execute(
                "UPDATE community_posts SET likes = ?, supporters_json = ? WHERE id = ?",
                (len(supporters), json.dumps(supporters, ensure_ascii=False), int(post_id)),
            )
            updated = connection.execute(
                "SELECT * FROM community_posts WHERE id = ?",
                (int(post_id),),
            ).fetchone()
        self.send_json(200, {"status": "success", "data": self.mural_payload(updated)})

    def handle_geo_search(self):
        """Search only the verified local map catalog.

        The project does not configure a geocoding provider. Returning local
        points keeps the mobile search honest and avoids pretending that an
        external address lookup is available.
        """
        query = parse_qs(urlsplit(self.path).query)
        text = query.get("q", [""])[0].strip().casefold()[:120]
        number = query.get("num", [""])[0].strip()[:20]
        try:
            locations = list_locations(DATABASE_PATH)
        except (sqlite3.Error, json.JSONDecodeError):
            self.log_error("Falha ao consultar o catálogo local para busca geográfica")
            self.error_json(500, "Não foi possível pesquisar os locais.")
            return

        results = []
        for location in locations:
            searchable = " ".join(
                str(location.get(field, ""))
                for field in ("name", "address", "category_name", "description")
            ).casefold()
            if text and text not in searchable:
                continue
            address = location["address"]
            if number and number not in address:
                address = f"{number}, {address}"
            results.append(
                {
                    "displayName": f"{location['name']} — {address}",
                    "lat": location["lat"],
                    "lng": location["lng"],
                    "source": "catalogo-local",
                    "locationId": location["id"],
                }
            )
        self.send_json(200, {"status": "success", "provider": "catalogo-local", "results": results[:12]})

    def handle_geocode_suggest(self):
        query = parse_qs(urlsplit(self.path).query)
        text = query.get("q", [""])[0][:200]
        if len(text.strip()) < 3:
            self.send_json(200, {"status": "success", "query": text.strip(), "number": "", "suggestions": []})
            return
        items, parsed = geocode_suggest_addresses(text)
        self.send_json(
            200,
            {
                "status": "success",
                "query": parsed["normalized"],
                "number": parsed["number"],
                "suggestions": items,
            },
        )

    def handle_geocode_search(self):
        query = parse_qs(urlsplit(self.path).query)
        text = query.get("q", [""])[0][:200]
        magic_key = query.get("magicKey", [""])[0][:400]
        if len(text.strip()) < 3:
            self.error_json(400, "Informe um endereço ou CEP com pelo menos 3 caracteres.")
            return
        result, parsed = geocode_search_address(text, magic_key)
        if not result:
            self.send_json(
                404,
                {
                    "status": "error",
                    "message": "Endereço não encontrado em Guarujá. Confira o nome da rua ou informe o CEP.",
                    "query": parsed["normalized"],
                    "number": parsed["number"],
                },
            )
            return
        self.send_json(
            200,
            {
                "status": "success",
                "provider": result["provider"],
                "query": parsed["normalized"],
                "number": parsed["number"],
                "result": result,
                "results": [result],
            },
        )

    def handle_geo_reverse(self):
        query = parse_qs(urlsplit(self.path).query)
        try:
            latitude = float(query.get("lat", [""])[0])
            longitude = float(query.get("lng", [""])[0])
        except (TypeError, ValueError):
            self.error_json(400, "Latitude e longitude são obrigatórias.")
            return
        if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
            self.error_json(400, "Latitude e longitude são inválidas.")
            return

        try:
            locations = list_locations(DATABASE_PATH)
        except (sqlite3.Error, json.JSONDecodeError):
            self.log_error("Falha ao consultar o catálogo local para reverso geográfico")
            self.error_json(500, "Não foi possível localizar o ponto.")
            return
        nearest = min(
            locations,
            key=lambda item: distance_meters(latitude, longitude, item["lat"], item["lng"]),
            default=None,
        )
        nearest_distance = (
            distance_meters(latitude, longitude, nearest["lat"], nearest["lng"])
            if nearest
            else None
        )
        if nearest and nearest_distance <= 1500:
            display_name = f"Próximo a {nearest['name']} — {nearest['address']}"
        else:
            display_name = f"Guarujá - SP (coordenadas {latitude:.5f}, {longitude:.5f})"
        self.send_json(
            200,
            {
                "status": "success",
                "provider": "catalogo-local",
                "displayName": display_name,
                "lat": latitude,
                "lng": longitude,
                "precise": False,
            },
        )

    def admin_user_payload(self, row, reports_count=0, mural_count=0):
        prefs = parse_accessibility_prefs(row["accessibility_prefs"] if "accessibility_prefs" in row.keys() else "{}")
        return {
            "id": row["id"],
            "name": row["name"],
            "email": row["email"],
            "neighborhood": row["neighborhood"],
            "role": row["role"],
            "created_at": row["created_at"],
            "accessibility_prefs": prefs,
            "reports_count": int(reports_count or 0),
            "mural_count": int(mural_count or 0),
        }

    def handle_admin_list_users(self, session):
        with database_connection(DATABASE_PATH) as connection:
            rows = connection.execute(
                """
                SELECT
                  u.id,
                  u.name,
                  u.email,
                  u.neighborhood,
                  u.role,
                  u.accessibility_prefs,
                  u.created_at,
                  (SELECT COUNT(*) FROM reports r WHERE r.user_id = u.id) AS reports_count,
                  (SELECT COUNT(*) FROM community_posts p WHERE p.user_id = u.id) AS mural_count
                FROM users u
                ORDER BY u.created_at DESC, u.name ASC
                """
            ).fetchall()
            total_reports = connection.execute("SELECT COUNT(*) FROM reports").fetchone()[0]
            total_mural = connection.execute("SELECT COUNT(*) FROM community_posts").fetchone()[0]
            users = [
                self.admin_user_payload(row, row["reports_count"], row["mural_count"])
                for row in rows
            ]
        admins_count = sum(1 for u in users if u["role"] == "admin")
        citizens_count = len(users) - admins_count
        self.send_json(
            200,
            {
                "status": "success",
                "count": len(users),
                "summary": {
                    "total_users": len(users),
                    "admins_count": admins_count,
                    "citizens_count": citizens_count,
                    "total_reports": int(total_reports),
                    "total_mural_posts": int(total_mural),
                },
                "data": users,
                "users": users,
            },
        )

    def handle_admin_get_user(self, user_id, session):
        with database_connection(DATABASE_PATH) as connection:
            user_row = connection.execute(
                """
                SELECT id, name, email, neighborhood, role, accessibility_prefs, created_at
                FROM users
                WHERE id = ?
                """,
                (user_id,),
            ).fetchone()
            if not user_row:
                self.error_json(404, "Usuário não encontrado.")
                return
            report_rows = connection.execute(
                "SELECT * FROM reports WHERE user_id = ? ORDER BY created_at DESC",
                (user_id,),
            ).fetchall()
            reports = [self.report_payload(connection, r) for r in report_rows]
            mural_rows = connection.execute(
                "SELECT * FROM community_posts WHERE user_id = ? ORDER BY created_at DESC, id DESC",
                (user_id,),
            ).fetchall()
            mural_posts = [self.mural_payload(p) for p in mural_rows]
            user_data = self.admin_user_payload(user_row, len(reports), len(mural_posts))
        self.send_json(
            200,
            {
                "status": "success",
                "user": user_data,
                "reports": reports,
                "mural_posts": mural_posts,
            },
        )

    def handle_admin_update_user(self, user_id, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        with database_connection(DATABASE_PATH) as connection:
            existing = connection.execute(
                "SELECT id, name, email, neighborhood, role, accessibility_prefs, created_at FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
            if not existing:
                self.error_json(404, "Usuário não encontrado.")
                return

            name = str(payload.get("name", existing["name"])).strip()
            email = normalized_email(str(payload.get("email", existing["email"])))
            neighborhood = str(payload.get("neighborhood", existing["neighborhood"])).strip()
            role = str(payload.get("role", existing["role"])).strip().lower()

            if not 2 <= len(name) <= 120:
                self.error_json(400, "O nome deve ter entre 2 e 120 caracteres.")
                return
            if not valid_email(email):
                self.error_json(400, "Informe um e-mail válido.")
                return
            if len(neighborhood) > 100:
                self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
                return
            if role not in {"citizen", "admin"}:
                self.error_json(400, "Perfil inválido. Use 'citizen' ou 'admin'.")
                return

            if user_id == session["id"] and role != "admin":
                admin_count = connection.execute(
                    "SELECT COUNT(*) FROM users WHERE role = 'admin'"
                ).fetchone()[0]
                if admin_count <= 1:
                    self.error_json(400, "Não é possível rebaixar o único administrador do sistema.")
                    return

            duplicate = connection.execute(
                "SELECT id FROM users WHERE email = ? COLLATE NOCASE AND id != ?",
                (email, user_id),
            ).fetchone()
            if duplicate:
                self.error_json(409, "Já existe outro usuário cadastrado com este e-mail.")
                return

            connection.execute(
                """
                UPDATE users
                SET name = ?, email = ?, neighborhood = ?, role = ?
                WHERE id = ?
                """,
                (name, email, neighborhood, role, user_id),
            )
            record_audit_log(
                connection,
                action="admin_update_user",
                actor_user_id=session["id"],
                actor_email=session["email"],
                target_type="user",
                target_id=user_id,
                details=f"Atualização administrativa: perfil={role}, bairro={neighborhood}.",
            )
            updated = connection.execute(
                """
                SELECT
                  u.id, u.name, u.email, u.neighborhood, u.role, u.accessibility_prefs, u.created_at,
                  (SELECT COUNT(*) FROM reports r WHERE r.user_id = u.id) AS reports_count,
                  (SELECT COUNT(*) FROM community_posts p WHERE p.user_id = u.id) AS mural_count
                FROM users u WHERE u.id = ?
                """,
                (user_id,),
            ).fetchone()
            user_data = self.admin_user_payload(updated, updated["reports_count"], updated["mural_count"])
        self.send_json(200, {"status": "success", "user": user_data})

    def handle_admin_delete_user(self, user_id, session):
        if not self.require_csrf(session):
            return
        if user_id == session["id"]:
            self.error_json(400, "Você não pode excluir a própria conta administrativa logada.")
            return
        files_to_remove = []
        with database_connection(DATABASE_PATH) as connection:
            existing = connection.execute(
                "SELECT id, email, role, avatar_storage_key FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
            if not existing:
                self.error_json(404, "Usuário não encontrado.")
                return
            if existing["role"] == "admin":
                admin_count = connection.execute(
                    "SELECT COUNT(*) FROM users WHERE role = 'admin'"
                ).fetchone()[0]
                if admin_count <= 1:
                    self.error_json(400, "Não é possível excluir o único administrador do sistema.")
                    return
            if existing["avatar_storage_key"]:
                files_to_remove.append(existing["avatar_storage_key"])
            photo_rows = connection.execute(
                """
                SELECT rp.storage_key
                FROM report_photos rp
                JOIN reports r ON r.id = rp.report_id
                WHERE r.user_id = ?
                """,
                (user_id,),
            ).fetchall()
            for prow in photo_rows:
                if prow["storage_key"]:
                    files_to_remove.append(prow["storage_key"])
            # Remove denúncias do usuário antes para respeitar ON DELETE RESTRICT
            connection.execute("DELETE FROM reports WHERE user_id = ?", (user_id,))
            connection.execute("DELETE FROM sessions WHERE user_id = ?", (user_id,))
            connection.execute("DELETE FROM community_posts WHERE user_id = ?", (user_id,))
            connection.execute("DELETE FROM notifications WHERE user_id = ?", (user_id,))
            connection.execute("DELETE FROM users WHERE id = ?", (user_id,))
            target_hash = hashlib.sha256(str(existing["email"]).lower().encode("utf-8")).hexdigest()[:12]
            record_audit_log(
                connection,
                action="admin_delete_user",
                actor_user_id=session["id"],
                actor_email=session["email"],
                target_type="user",
                target_id=user_id,
                details=f"Exclusão administrativa da conta (hash={target_hash}, role={existing['role']}).",
            )
        for storage_key in files_to_remove:
            if storage_key and storage_key != DEMO_PHOTO_KEY:
                (UPLOAD_ROOT / storage_key).unlink(missing_ok=True)
        self.send_json(200, {"status": "success", "deleted": user_id})

    def handle_admin_audit_logs(self, session):
        with database_connection(DATABASE_PATH) as connection:
            rows = connection.execute(
                """
                SELECT id, actor_user_id, actor_email, action, target_type, target_id, details, created_at
                FROM audit_logs
                ORDER BY id DESC
                LIMIT 100
                """
            ).fetchall()
        logs = [dict(row) for row in rows]
        self.send_json(
            200,
            {
                "status": "success",
                "count": len(logs),
                "logs": logs,
                "data": logs,
            },
        )

    def do_OPTIONS(self):
        path = unquote(urlsplit(self.path).path)
        origin = self.headers.get("Origin", "").rstrip("/")
        if not path.startswith("/api/") or not origin or not self.is_allowed_origin(origin):
            self.error_json(403, "Requisição de outra origem não permitida.")
            return
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path in {"/api/health", "/api/v1/health"}:
            self.send_json(200, {"status": "ok", "service": "cuidacao-api"})
            return
        if path == "/api/v1/geo/search":
            self.handle_geo_search()
            return
        if path == "/api/v1/geo/reverse":
            self.handle_geo_reverse()
            return
        if path == "/api/v1/geocode/suggest":
            self.handle_geocode_suggest()
            return
        if path == "/api/v1/geocode/search":
            self.handle_geocode_search()
            return
        if path == "/api/v1/mural":
            self.handle_list_mural()
            return
        if path == "/api/v1/news":
            query = parse_qs(urlsplit(self.path).query)
            force = query.get("refresh", ["0"])[0] in {"1", "true", "yes"}
            items, source, cached = fetch_live_health_news(force_refresh=force)
            self.send_json(
                200,
                {
                    "status": "success",
                    "source": source,
                    "cached": cached,
                    "count": len(items),
                    "items": items,
                    "data": items,
                },
            )
            return
        if path == "/api/v1/auth/google/config":
            self.send_json(
                200,
                {
                    "status": "success",
                    "enabled": False,
                    "message": "Login Google não está configurado neste backend.",
                },
            )
            return
        if path == "/api/v1/locations":
            try:
                locations = list_locations(DATABASE_PATH)
            except (sqlite3.Error, json.JSONDecodeError):
                self.log_error("Falha ao consultar o banco SQLite do mapa")
                self.error_json(500, "Não foi possível carregar os locais.")
                return
            self.send_json(200, {"status": "success", "count": len(locations), "data": locations})
            return
        if path in {"/api/v1/auth/me", "/api/v1/auth/profile"}:
            session = self.current_session()
            if not session:
                self.error_json(401, "Sessão não encontrada ou expirada.")
                return
            self.send_json(200, {"status": "success", "user": self.user_payload(session)})
            return
        if path == "/api/v1/auth/export":
            session = self.require_session()
            if session:
                self.handle_export_data(session)
            return
        if path == "/api/v1/auth/preferences":
            session = self.require_session()
            if not session:
                return
            sync_opt = bool(session.get("sync_accessibility_opt_in"))
            prefs = parse_accessibility_prefs(session.get("accessibility_prefs")) if sync_opt else parse_accessibility_prefs("{}")
            self.send_json(
                200,
                {
                    "status": "success",
                    "syncAccessibilityOptIn": sync_opt,
                    "sync_accessibility_opt_in": sync_opt,
                    "preferences": prefs,
                    "accessibility_prefs": prefs,
                },
            )
            return
        if path == "/api/v1/auth/avatar":
            session = self.require_session()
            if not session or not session.get("avatar_storage_key"):
                self.error_json(404, "Foto de perfil não encontrada.")
                return
            photo_path = (UPLOAD_ROOT / session["avatar_storage_key"]).resolve()
            if UPLOAD_ROOT.resolve() not in photo_path.parents or not photo_path.is_file():
                self.error_json(404, "Foto de perfil não encontrada.")
                return
            body = photo_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", session.get("avatar_content_type") or "image/jpeg")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "private, no-store")
            self.end_headers()
            self.wfile.write(body)
            return
        if path.startswith("/api/v1/reports"):
            session = self.require_session()
            if not session:
                return
            photo_match = re.fullmatch(r"/api/v1/reports/([A-Z0-9-]+)/photos/([a-f0-9]{32})", path)
            if photo_match:
                protocol, photo_id = photo_match.groups()
                with database_connection(DATABASE_PATH) as connection:
                    report = self.get_report_by_protocol(connection, protocol, session)
                    if not report:
                        self.error_json(404, "Denúncia não encontrada.")
                        return
                    photo = connection.execute(
                        "SELECT storage_key, content_type, file_size FROM report_photos WHERE id = ? AND report_id = ?",
                        (photo_id, report["id"]),
                    ).fetchone()
                if not photo:
                    self.error_json(404, "Fotografia não encontrada.")
                    return
                photo_path = (UPLOAD_ROOT / photo["storage_key"]).resolve()
                if UPLOAD_ROOT.resolve() not in photo_path.parents or not photo_path.is_file():
                    self.error_json(404, "Fotografia não encontrada.")
                    return
                body = photo_path.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", photo["content_type"])
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "private, no-store")
                self.send_header("Content-Disposition", "inline")
                self.end_headers()
                self.wfile.write(body)
                return
            protocol_match = re.fullmatch(r"/api/v1/reports/([A-Z0-9-]+)", path)
            with database_connection(DATABASE_PATH) as connection:
                if protocol_match:
                    report = self.get_report_by_protocol(connection, protocol_match.group(1), session)
                    if not report:
                        self.error_json(404, "Denúncia não encontrada.")
                        return
                    self.send_json(
                        200,
                        {"status": "success", "data": self.report_payload(connection, report, viewer=session)},
                    )
                    return
                if path != "/api/v1/reports":
                    self.error_json(404, "Endpoint não encontrado.")
                    return
                query = parse_qs(urlsplit(self.path).query)
                clauses = []
                params = []
                if query.get("status", [""])[0] in REPORT_STATUSES:
                    clauses.append("status = ?")
                    params.append(query["status"][0])
                if query.get("category", [""])[0] in INCIDENT_TYPES:
                    clauses.append("category = ?")
                    params.append(query["category"][0])
                if query.get("search", [""])[0].strip():
                    search = "%" + query["search"][0].strip()[:100] + "%"
                    clauses.append("(protocol LIKE ? OR location LIKE ?)")
                    params.extend((search, search))
                if query.get("neighborhood", [""])[0].strip():
                    neighborhood = "%" + query["neighborhood"][0].strip()[:100] + "%"
                    clauses.append("(location LIKE ? OR neighborhood LIKE ?)")
                    params.extend((neighborhood, neighborhood))
                where = " WHERE " + " AND ".join(clauses) if clauses else ""
                reports = connection.execute(
                    f"SELECT * FROM reports{where} ORDER BY created_at DESC LIMIT 500",
                    params,
                ).fetchall()
                result = [self.report_payload(connection, report, viewer=session) for report in reports]
            self.send_json(200, {"status": "success", "count": len(result), "data": result})
            return
        if path == "/api/v1/admin/audit-logs":
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_audit_logs(session)
            return
        if path == "/api/v1/admin/users":
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_list_users(session)
            return
        admin_user_match = re.fullmatch(r"/api/v1/admin/users/([^/]+)", path)
        if admin_user_match:
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_get_user(admin_user_match.group(1), session)
            return
        if path == "/api/v1/notifications":
            session = self.require_session()
            if not session:
                return
            with database_connection(DATABASE_PATH) as connection:
                notifications = connection.execute(
                    """
                    SELECT id, report_id, kind, message, created_at, read_at
                    FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 100
                    """,
                    (session["id"],),
                ).fetchall()
            self.send_json(200, {"status": "success", "data": [dict(row) for row in notifications]})
            return
        if path.startswith("/api/"):
            self.error_json(404, "Endpoint não encontrado.")
            return
        self.serve_public_file(path, head_only=False)

    def do_POST(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/v1/auth/register":
            self.handle_register()
            return
        if path == "/api/v1/auth/login":
            self.handle_login()
            return
        if path == "/api/v1/auth/logout":
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            with database_connection(DATABASE_PATH) as connection:
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (session["token_hash"],))
            self.send_json(
                200,
                {"status": "success"},
                self.cookie_headers("", "", clear=True),
            )
            return
        if path == "/api/v1/auth/avatar":
            session = self.require_session()
            if session:
                self.handle_avatar_update(session)
            return
        if path == "/api/v1/reports":
            session = self.require_session()
            if session:
                self.handle_create_report(session)
            return
        if path == "/api/v1/mural":
            session = self.require_session()
            if session:
                self.handle_create_mural(session)
            return
        mural_like_match = re.fullmatch(r"/api/v1/mural/(\d+)/like", path)
        if mural_like_match:
            session = self.require_session()
            if session:
                self.handle_like_mural(mural_like_match.group(1), session)
            return
        review_match = re.fullmatch(r"/api/v1/locations/([^/]+)/reviews", path)
        if review_match:
            self.error_json(501, "Avaliações não estão disponíveis neste backend.")
            return
        notification_match = re.fullmatch(r"/api/v1/notifications/(\d+)/read", path)
        if path == "/api/v1/notifications/read-all" or notification_match:
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            with database_connection(DATABASE_PATH) as connection:
                if notification_match:
                    connection.execute(
                        "UPDATE notifications SET read_at = ? WHERE id = ? AND user_id = ? AND read_at IS NULL",
                        (utc_now(), int(notification_match.group(1)), session["id"]),
                    )
                else:
                    connection.execute(
                        "UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL",
                        (utc_now(), session["id"]),
                    )
            self.send_json(200, {"status": "success"})
            return
        if path.startswith("/api/"):
            self.error_json(404, "Endpoint não encontrado.")
            return
        self.send_error(404, "Arquivo não encontrado.")

    def do_PATCH(self):
        path = unquote(urlsplit(self.path).path)
        if path in {"/api/v1/auth/me", "/api/v1/auth/profile"}:
            session = self.require_session()
            if session:
                self.handle_profile_update(session)
            return
        if path == "/api/v1/auth/preferences":
            session = self.require_session()
            if session:
                self.handle_preferences_update(session)
            return
        report_match = re.fullmatch(r"/api/v1/reports/([A-Za-z0-9-]+)", path)
        if report_match:
            session = self.require_session()
            if session:
                self.handle_update_report(report_match.group(1), session)
            return
        mural_match = re.fullmatch(r"/api/v1/mural/(\d+)", path)
        if mural_match:
            session = self.require_session()
            if session:
                self.handle_update_mural(mural_match.group(1), session)
            return
        admin_user_match = re.fullmatch(r"/api/v1/admin/users/([^/]+)", path)
        if admin_user_match:
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_update_user(admin_user_match.group(1), session)
            return
        match = re.fullmatch(r"/api/v1/admin/reports/([A-Z0-9-]+)/status", path)
        if not match:
            self.error_json(404, "Endpoint não encontrado.")
            return
        session = self.require_session(roles={"admin"})
        if session:
            self.handle_status_update(match.group(1), session)

    def do_PUT(self):
        path = unquote(urlsplit(self.path).path)
        if path in {"/api/v1/auth/me", "/api/v1/auth/profile"}:
            session = self.require_session()
            if session:
                self.handle_profile_update(session)
            return
        if path == "/api/v1/auth/preferences":
            session = self.require_session()
            if session:
                self.handle_preferences_update(session)
            return
        report_match = re.fullmatch(r"/api/v1/reports/([A-Za-z0-9-]+)", path)
        if report_match:
            session = self.require_session()
            if session:
                self.handle_update_report(report_match.group(1), session)
            return
        mural_match = re.fullmatch(r"/api/v1/mural/(\d+)", path)
        if mural_match:
            session = self.require_session()
            if session:
                self.handle_update_mural(mural_match.group(1), session)
            return
        admin_user_match = re.fullmatch(r"/api/v1/admin/users/([^/]+)", path)
        if admin_user_match:
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_update_user(admin_user_match.group(1), session)
            return
        self.error_json(404, "Endpoint não encontrado.")

    def do_DELETE(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/v1/auth/account":
            session = self.require_session()
            if session:
                self.handle_delete_own_account(session)
            return
        report_match = re.fullmatch(r"/api/v1/reports/([A-Za-z0-9-]+)", path)
        if report_match:
            session = self.require_session()
            if session:
                self.handle_delete_report(report_match.group(1), session)
            return
        mural_match = re.fullmatch(r"/api/v1/mural/(\d+)", path)
        if mural_match:
            session = self.require_session()
            if session:
                self.handle_delete_mural(mural_match.group(1), session)
            return
        admin_user_match = re.fullmatch(r"/api/v1/admin/users/([^/]+)", path)
        if admin_user_match:
            session = self.require_session(roles={"admin"})
            if session:
                self.handle_admin_delete_user(admin_user_match.group(1), session)
            return
        self.error_json(404, "Endpoint não encontrado.")

    def do_HEAD(self):
        path = unquote(urlsplit(self.path).path)
        self.serve_public_file(path, head_only=True)


def create_admin(email, password):
    email = normalized_email(email)
    if not valid_email(email):
        raise ValueError("Informe um e-mail válido.")
    if not isinstance(password, str) or not 8 <= len(password) <= 128:
        raise ValueError("A senha deve ter entre 8 e 128 caracteres.")
    with database.database_connection(DATABASE_PATH) as connection:
        connection.execute(
            """
            INSERT INTO users(id, name, email, neighborhood, password_hash, role, created_at)
            VALUES (?, ?, ?, '', ?, 'admin', ?)
            """,
            (secrets.token_hex(16), "Administrador", email, hash_password(password), utc_now()),
        )


def seed_demo_data():
    initialize_database(DATABASE_PATH)
    demo_users = (
        (DEMO_ADMIN_ID, "Administração demonstrativa", "demo.admin@example.test", "admin"),
        (DEMO_CITIZEN_IDS[0], "Cidadã demonstrativa", "demo.cidadao@example.test", "citizen"),
        (DEMO_CITIZEN_IDS[1], "Cidadão demonstrativo", "demo.cidadao2@example.test", "citizen"),
    )
    now = datetime.now(timezone.utc)
    with database.database_connection(DATABASE_PATH) as connection:
        for user_id, name, email, role in demo_users:
            connection.execute(
                """
                INSERT OR IGNORE INTO users(id, name, email, neighborhood, password_hash, role, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    user_id,
                    name,
                    email,
                    "Demonstração",
                    hash_password(DEMO_USER_PASSWORD),
                    role,
                    now.isoformat(timespec="seconds"),
                ),
            )
            existing = connection.execute(
                "SELECT email, role FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
            if not existing or existing["email"] != email or existing["role"] != role:
                raise RuntimeError(
                    f"Não foi possível reservar a conta demonstrativa {email}; nenhum dado foi sobrescrito."
                )

        reports = (
            {
                "protocol": DEMO_REPORT_PROTOCOLS[0],
                "user_id": DEMO_CITIZEN_IDS[0],
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "Rua demonstrativa, bairro Paecara",
                "description": "Exemplo demonstrativo de resíduos acumulados em uma calçada.",
                "status": "em_analise",
                "history": ("recebida", "em_analise"),
            },
            {
                "protocol": DEMO_REPORT_PROTOCOLS[1],
                "user_id": DEMO_CITIZEN_IDS[1],
                "category": "animal",
                "incident_type": "Animal ferido em via pública necessitando de resgate",
                "location": "Praça demonstrativa, Vila Maia",
                "description": "Exemplo demonstrativo de solicitação de atendimento a animal ferido.",
                "status": "em_atendimento",
                "history": ("recebida", "em_analise", "encaminhada", "em_atendimento"),
            },
            {
                "protocol": DEMO_REPORT_PROTOCOLS[2],
                "user_id": DEMO_CITIZEN_IDS[0],
                "category": "ambiental",
                "incident_type": "Queimada urbana ou foco de incêndio em vegetação",
                "location": "Área demonstrativa, Vicente de Carvalho",
                "description": "Exemplo demonstrativo de ocorrência ambiental concluída.",
                "status": "concluida",
                "history": ("recebida", "em_analise", "encaminhada", "em_atendimento", "concluida"),
            },
        )
        for index, report in enumerate(reports):
            existing = connection.execute(
                "SELECT id, user_id FROM reports WHERE protocol = ?",
                (report["protocol"],),
            ).fetchone()
            if existing:
                if existing["user_id"] != report["user_id"]:
                    raise RuntimeError(
                        f"O protocolo {report['protocol']} pertence a dados não demonstrativos."
                    )
                continue
            report_created_at = now - timedelta(hours=2 + index)
            created_at = report_created_at.isoformat(timespec="seconds")
            cursor = connection.execute(
                """
                INSERT INTO reports(protocol, user_id, category, incident_type, location, description, created_at, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    report["protocol"],
                    report["user_id"],
                    report["category"],
                    report["incident_type"],
                    report["location"],
                    report["description"],
                    created_at,
                    report["status"],
                ),
            )
            previous_status = None
            for status_index, status in enumerate(report["history"]):
                changed_at = (
                    report_created_at + timedelta(minutes=status_index * 10)
                ).isoformat(timespec="seconds")
                connection.execute(
                    """
                    INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (
                        cursor.lastrowid,
                        previous_status,
                        status,
                        report["user_id"] if status_index == 0 else DEMO_ADMIN_ID,
                        changed_at,
                    ),
                )
                previous_status = status
            message = f"Denúncia demonstrativa {report['protocol']} — status: {REPORT_STATUSES[report['status']]}."
            connection.execute(
                """
                INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                VALUES (?, ?, 'report_status', ?, ?)
                """,
                (report["user_id"], cursor.lastrowid, message, created_at),
            )

        photo_report = connection.execute(
            "SELECT id FROM reports WHERE protocol = ? AND user_id = ?",
            (DEMO_REPORT_PROTOCOLS[0], DEMO_CITIZEN_IDS[0]),
        ).fetchone()
        if photo_report:
            photo = connection.execute(
                "SELECT id FROM report_photos WHERE report_id = ?",
                (photo_report["id"],),
            ).fetchone()
            if not photo:
                image_data = demo_photo_bytes()
                content_type, extension, _, _ = validate_photo(image_data)
                if extension != ".png":
                    raise RuntimeError("A imagem demonstrativa PNG não passou na validação.")
                UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
                image_path = UPLOAD_ROOT / DEMO_PHOTO_KEY
                if not image_path.exists():
                    with image_path.open("xb") as image_file:
                        image_file.write(image_data)
                    image_path.chmod(0o600)
                connection.execute(
                    """
                    INSERT INTO report_photos(id, report_id, storage_key, content_type, file_size, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (
                        "d" * 32,
                        photo_report["id"],
                        DEMO_PHOTO_KEY,
                        content_type,
                        len(image_data),
                        now.isoformat(timespec="seconds"),
                    ),
                )


def remove_demo_data():
    if not Path(DATABASE_PATH).exists():
        return
    with database.database_connection(DATABASE_PATH) as connection:
        placeholders = ",".join("?" for _ in DEMO_REPORT_PROTOCOLS)
        report_rows = connection.execute(
            f"""
            SELECT r.id, p.storage_key FROM reports r
            LEFT JOIN report_photos p ON p.report_id = r.id
            WHERE r.protocol IN ({placeholders}) AND r.user_id IN (?, ?)
            """,
            (*DEMO_REPORT_PROTOCOLS, *DEMO_CITIZEN_IDS),
        ).fetchall()
        connection.execute(
            f"DELETE FROM reports WHERE protocol IN ({placeholders}) AND user_id IN (?, ?)",
            (*DEMO_REPORT_PROTOCOLS, *DEMO_CITIZEN_IDS),
        )
        for user_id in (*DEMO_CITIZEN_IDS, DEMO_ADMIN_ID):
            remaining = connection.execute(
                "SELECT 1 FROM reports WHERE user_id = ? LIMIT 1",
                (user_id,),
            ).fetchone()
            if not remaining:
                connection.execute("DELETE FROM users WHERE id = ?", (user_id,))

    for row in report_rows:
        storage_key = row["storage_key"]
        if not storage_key:
            continue
        image_path = (UPLOAD_ROOT / storage_key).resolve()
        if UPLOAD_ROOT.resolve() in image_path.parents:
            with database.database_connection(DATABASE_PATH) as connection:
                still_referenced = connection.execute(
                    "SELECT 1 FROM report_photos WHERE storage_key = ?",
                    (storage_key,),
                ).fetchone()
            if not still_referenced:
                image_path.unlink(missing_ok=True)


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "demo-seed":
        try:
            seed_demo_data()
        except (sqlite3.Error, ValueError, RuntimeError) as error:
            raise SystemExit(f"Não foi possível preparar a demonstração: {error}") from error
        print("Dados demonstrativos preparados; os 48 locais do mapa foram preservados.")
        print("Administrador: demo.admin@example.test")
        print("Cidadã: demo.cidadao@example.test")
        print("Cidadão: demo.cidadao2@example.test")
        print(f"Senha das contas demonstrativas: {DEMO_USER_PASSWORD}")
        return
    if len(sys.argv) > 1 and sys.argv[1] == "demo-cleanup":
        try:
            remove_demo_data()
        except sqlite3.Error as error:
            raise SystemExit(f"Não foi possível remover os dados demonstrativos: {error}") from error
        print("Dados de apresentação removidos; dados reais e locais do mapa foram preservados.")
        return
    if len(sys.argv) > 1 and sys.argv[1] == "create-admin":
        if len(sys.argv) != 3:
            raise SystemExit("Uso: python3 server.py create-admin <email>")
        initialize_database(DATABASE_PATH)
        password = getpass("Nova senha administrativa (mínimo 8 caracteres): ")
        confirmation = getpass("Confirme a senha: ")
        if password != confirmation:
            raise SystemExit("As senhas não coincidem.")
        try:
            create_admin(sys.argv[2], password)
        except (ValueError, sqlite3.IntegrityError) as error:
            raise SystemExit(str(error)) from error
        print("Conta administrativa criada.")
        return

    initialize_database(DATABASE_PATH, seed_defaults=True)
    UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))
    http_server = ThreadingHTTPServer((host, port), CuidacaoRequestHandler)
    print(f"cuidAÇÃO disponível em http://{host}:{port}")
    try:
        http_server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        http_server.server_close()


if __name__ == "__main__":
    main()
