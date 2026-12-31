"""Validate the Tilda release locally without loading the site."""
from hashlib import sha256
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
        canonical = "https://xn--80afocqzca.xn--p1ai" + path
        if tags["canonical"] != canonical or tags["og:url"].rstrip("/") != canonical.rstrip("/"):
            raise ValueError(f"Wrong canonical or OG URL for {page}")
        if not all(tags[key].strip() for key in ("title", "description", "h1", "og:image", "og:title", "og:description")):
            raise ValueError(f"Missing SEO field for {page}")
        body = read(f"{page}-t123.txt")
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
    check()
