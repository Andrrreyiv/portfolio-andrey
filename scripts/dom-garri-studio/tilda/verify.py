"""Verify the Tilda release offline by default. Optionally compare live keywords."""
from base64 import b64encode
from hashlib import sha256, sha384
from pathlib import Path
from html.parser import HTMLParser
import json
import re

BASE = Path(__file__).resolve().parent
PAGES = ("home", "event", "museum", "slytherin", "cafe", "kvest", "request", "summary")


class PageMarker(HTMLParser):
    def __init__(self):
        super().__init__()
        self.pages = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id") == "mg5":
            self.pages.append(values.get("data-page"))


ROUTES = {name: "/" + ("" if name == "home" else name) for name in PAGES if name not in ("request", "summary")}


def read(name):
    return (BASE / name).read_text(encoding="utf-8-sig").strip()


def check_assets(page, body):
    # A release export keeps assets next to source. Git keeps them at the repository root.
    files = BASE.parent / "assets"
    if not files.is_dir():
        files = BASE.parents[2] if BASE.parent.name == "dom-garri-studio" else None
    tags = re.findall(r"<(?:script|link)\b[^>]*-r(?:40|48)-[^>]*>", body)
    if len(tags) != (2 if page in {"event", "home"} else 1):
        raise ValueError(f"Check bundled files on {page}")
    if page != "home" and not re.search(r'<img [^>]*loading="lazy"[^>]*class="?mg-emblem\b', body):
        raise ValueError(f"Check decorative emblem on {page}")
    urls = []
    for tag in tags:
        url = re.search(r'(?:src|href)="https://andrrreyiv\.github\.io/portfolio-andrey/([\w./-]+)"', tag)
        sri = re.search(r'integrity="sha384-([A-Za-z0-9+/]{64})"', tag)
        if not url or not sri or "crossorigin" not in tag or ".." in url[1]:
            raise ValueError(f"Check asset tag on {page}")
        urls.append(url[1])
        if files is not None:
            data = (files / url[1]).read_bytes()
            if b64encode(sha384(data).digest()).decode() != sri[1]:
                raise ValueError(f"Check SRI for {url[1]} and line endings")
    if page == "home" and (len(set(urls)) != 1 or 'rel="preload"' not in tags[0]):
        raise ValueError("Check preload and runtime URL")
    if page == "event" and sorted(Path(url).suffix for url in urls) != [".css", ".js"]:
        raise ValueError("Check party script and stylesheet")


class KeywordParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.values = []

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "meta":
            a = dict(attrs)
            if (a.get("name") or "").strip().lower() == "keywords":
                self.values.append(a.get("content"))

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


def check_published_keywords():
    '''Compare only public HTML. Do not follow redirects or modify the backup.'''
    from http.client import HTTPSConnection

    meta = json.loads(read("seo.json"))
    for page, path in ROUTES.items():
        expected = meta[page].get("keywords_published", meta[page]["keywords"])
        conn = HTTPSConnection("xn--80afocqzca.xn--p1ai", timeout=20)
        try:
            conn.request("GET", path, headers={"Accept": "text/html", "User-Agent": "Mozilla/5.0 (compatible; MirGarriSeoCheck/1.0)"})
            response = conn.getresponse()
            if response.status != 200:
                raise ValueError(f"{path}: HTTP {response.status}")
            parser = KeywordParser()
            parser.feed(response.read().decode("utf-8-sig"))
            parser.close()
        finally:
            conn.close()
        if parser.values != [expected]:
            raise ValueError(f"{path}: expected one matching keywords tag, found {len(parser.values)}. Check Tilda before editing.")
        print(f"OK: {path} keywords ({len(expected)} characters)")


def check_release():
    meta = json.loads(read("seo.json"))
    if set(meta) != set(ROUTES):
        raise ValueError("Check page list")
    for field in ("title", "description", "h1"):
        if len({page[field].strip() for page in meta.values()}) != len(ROUTES):
            raise ValueError(f"Duplicated SEO field: {field}")
    desktop = set()
    for page, path in ROUTES.items():
        tags = meta[page]
        keywords = tags.get("keywords")
        if not isinstance(keywords, str) or not keywords.strip():
            raise ValueError(f"Missing keywords for {page}")
        if "keywords_published" in tags and " ".join(tags["keywords_published"].split()) != " ".join(keywords.split()):
            raise ValueError(f"Published keywords differ by more than whitespace for {page}")
        canonical = "https://xn--80afocqzca.xn--p1ai" + path
        if tags["canonical"] != canonical or tags["og:url"].rstrip("/") != canonical.rstrip("/"):
            raise ValueError(f"Wrong canonical or OG URL for {page}")
        if not all(tags[key].strip() for key in ("title", "description", "h1", "og:image", "og:title", "og:description")):
            raise ValueError(f"Missing SEO field for {page}")
        body = read(f"{page}-t123.txt")
        check_assets(page, body)
        routes = set(re.findall(r'href="(/[^"?#]*)', body))
        if "/page" in body or not (set(ROUTES.values()) - {"/", path}) <= routes:
            raise ValueError(f"Check navigation for {page}")
        if page != "home" and not re.search(r'<a class="?mg-brand"? href="/"', body):
            raise ValueError(f"Check home link for {page}")
        head = read(f"{page}-head.txt")
        assets, start, script = head.partition("<script>")
        if not start or head.count("<script>") != 1 or not script.endswith("</script>"):
            raise ValueError(f"Check HEAD script for {page}")
        if assets.count('as="image"') != (2 if page == "home" else 1):
            raise ValueError(f"Check hero preload for {page}")
        if not all(x in script for x in ("saveData", "pointer:fine", "focusin", "prefetch", "seen.size>=2")):
            raise ValueError(f"Check prefetch controls for {page}")
        desktop.add(script)
    if len(desktop) != 1:
        raise ValueError("Desktop script differs between pages")


def check():
    expected = json.loads((BASE / "sha256.json").read_text(encoding="utf-8"))
    names = {f"{p}-t123.txt" for p in PAGES}
    names.update(f"{p}-head.txt" for p in ROUTES)
    if set(expected) != names | {"seo.json"}:
        raise ValueError("Unexpected manifest")
    for name in sorted(expected):
        code = read(name)
        if sha256(code.encode()).hexdigest() != expected[name]:
            raise ValueError(f"{name} has changed")
    check_release()
    for page in PAGES:
        name = f"{page}-t123.txt"
        code = read(name)
        if page == "summary":
            markers = ("Желаемая дата", "Отправить совой", "10:00", "19:00", "Message", "SourcePage")
        elif page in {"request", "home"}:
            markers = ("SourcePage", "миргарри.рф", "#popup:dgrequest")
        else:
            parser = PageMarker()
            parser.feed(code)
            if parser.pages != [page]:
                raise ValueError(f"{name} uses the wrong page identifier")
            markers = ("mg-request",)
        if not all(marker in code for marker in markers):
            raise ValueError(f"{name} is missing the expected identifiers")
    museum = (BASE / "museum-t123.txt").read_text(encoding="utf-8")
    if museum.count(">Купить билет <svg") != 2 or "телескоп" in museum.lower():
        raise ValueError("Check museum CTAs or imagery")
    quests = (BASE / "kvest-t123.txt").read_text(encoding="utf-8")
    schedules = {
        "Для юных волшебников": 3048,
        "Битва за Хогвартс": 5745,
        "Гарри и тёмное подземелье": 3052,
        "Гарри. Знакомство с магией": 3051,
        "Тайна Беллатрисы": 5747,
    }
    names = re.findall(r'data-request="([^"]+)"', quests)
    if sorted(names) != sorted([*schedules, "Тайна домика эльфов"]):
        raise ValueError("Check quest cards and the class request")
    mappings = re.findall(r"const ids=({[^}]+});", quests)
    if len(mappings) != 1 or json.loads(mappings[0].replace("'", '"')) != schedules:
        raise ValueError("Check the mapping of quest titles to calendars")
    for marker in ('<dialog id="mk34"', 'https://api-mir-kvestov.ru/api/v4/widget.js',
                   'data-timetable-path="/api/v4/quests/', 'class="mk34-retry"'):
        if quests.count(marker) != 1:
            raise ValueError("Missing or repeated booking widget")
    print("OK: 6 pages, HEAD, SEO, navigation, request adapter, form summary and 5 quest calendars")


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live-keywords", action="store_true", help="Also compare keywords on all six published pages")
    args = parser.parse_args()
    check()
    if args.live_keywords:
        check_published_keywords()
