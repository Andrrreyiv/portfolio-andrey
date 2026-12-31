"""Validate the T123 source snapshot locally without loading the site."""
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


def check():
    expected = json.loads((BASE / "sha256.json").read_text(encoding="utf-8"))
    if set(expected) != {f"{p}-t123.txt" for p in PAGES}:
        raise ValueError("Unexpected manifest")
    for page in PAGES:
        name = f"{page}-t123.txt"
        code = (BASE / name).read_text(encoding="utf-8-sig").strip()
        if sha256(code.encode()).hexdigest() != expected[name]:
            raise ValueError(f"{name} has changed")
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
    print("OK: 6 pages, request adapter, form summary and 5 quest calendars")


if __name__ == "__main__":
    check()
