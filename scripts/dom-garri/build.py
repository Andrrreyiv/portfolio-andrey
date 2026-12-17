"""Build a T123 snippet and one static, scoped script from the trusted demo sources."""
from __future__ import annotations

import argparse
import base64
import hashlib
import html
import json
import re
import zipfile
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1] / "dom-garri"
PREVIEW = "https://andrrreyiv.github.io/portfolio-andrey/dom-garri/"
BUNDLE = "dom-garri-embed.js"
SNIPPET = "Dom-Garri-T123.html"

TAGS = re.compile(r"<link\b[^>]*>|<(script|style)\b[^>]*>.*?</\1\s*>", re.I | re.S)
ATTR = re.compile(r"""([\w:-]+)\s*=\s*(["'])(.*?)\2""", re.S)
IMPORT = re.compile(r"""@import\s+(?:url\(\s*)?["']?([^\s"')]+)["']?\s*\)?\s*;""", re.I)
URL = re.compile(r"""url\(\s*(["']?)([^'")]+)\1\s*\)""", re.I)
FACE = re.compile(r"@font-face\s*\{[^}]*\}", re.I)


def build(base: str = PREVIEW):
    base = base.rstrip("/") + "/"
    origin = urlsplit(base)
    if not (origin.scheme == "https" and origin.hostname or
            origin.scheme == "http" and origin.hostname in ("localhost", "127.0.0.1")):
        raise ValueError("Use an HTTPS directory or HTTP on localhost")
    if origin.username or origin.password or origin.query or origin.fragment or re.search(r"""[\s"'<>\\]""", base):
        raise ValueError("Expected a plain URL to the directory")

    sources, assets, fonts, styles, scripts = {}, set(), [], [], []

    def path_for(path):
        path = (SITE / unquote(path)).resolve()
        if not path.is_relative_to(SITE.resolve()) or not path.is_file():
            raise ValueError(f"Unknown local file: {path}")
        return path.relative_to(SITE.resolve()).as_posix()

    def read(name):
        raw = (SITE / name).read_bytes()
        sources[name] = hashlib.sha256(raw).hexdigest()
        return raw.decode("utf-8-sig")

    def local(value, folder=""):
        address = urlsplit(value)
        if address.netloc or address.scheme or not address.path:
            return None
        return path_for(urljoin(folder, address.path))

    def resource(value, folder=""):
        name = local(value, folder)
        if not name:
            return value
        assets.add(name)
        return urljoin(base, urljoin(folder, value))

    def stylesheet(css, folder="", stack=()):
        def inline(match):
            name = local(match[1], folder)
            if not name or name in stack:
                raise ValueError(f"External or circular import: {match[1]}")
            return stylesheet(read(name), name, (*stack, name))

        # Resolve all local files against their stylesheet, including nested imports.
        css = IMPORT.sub(inline, css)
        if "@import" in css:
            raise ValueError("Unexpected CSS import syntax")
        return URL.sub(lambda m: 'url("' + resource(m[2].strip(), folder) + '")', css)

    def collect(match):
        tag = match[0]
        start = tag.split(">", 1)[0]
        attrs = {m[1].lower(): html.unescape(m[3]) for m in ATTR.finditer(start)}
        kind = (match[1] or "link").lower()
        if kind == "link":
            if "stylesheet" not in attrs.get("rel", "").split():
                return tag
            src = attrs["href"]
        else:
            src = attrs.get("src")
        if src:
            name = local(src)
            if not name:
                raise ValueError(f"Only local scripts and styles: {src}")
            text = read(name)
        else:
            name = ""
            text = tag.split(">", 1)[1].rsplit("</", 1)[0]
        if kind == "script":
            if attrs.get("type", "").lower() not in ("", "text/javascript", "application/javascript"):
                raise ValueError("This build expects classic JavaScript")
            scripts.append("// " + (name or "inline") + "\n" + text)
        else:
            styles.append(stylesheet(text, name))
        return ""

    page = TAGS.sub(collect, read("index.html"))
    body = re.search(r"<body\b([^>]*)>(.*?)</body\s*>", page, re.S | re.I)
    if not body or not scripts or not styles:
        raise ValueError("Expected a page with a body, scripts and styles")

    # Keep SVG fragment references and navigation links intact. Resolve file paths
    # in the markup and in trusted JS templates for dynamically opened dialogs.
    files = sorted((p.relative_to(SITE).as_posix() for p in SITE.rglob("*")
                    if p.is_file() and p.suffix.lower() not in {".js", ".css", ".html", ".txt"}), key=len, reverse=True)
    literal = re.compile(r"""(?<=[\s"'=(])(?:\./)?(""" + "|".join(map(re.escape, files)) + r""")(?=["'?\s#),])""")
    def absolutize(text):
        return literal.sub(lambda m: resource(m[1]), text)

    markup = absolutize('<div class="dg-page"><div class="dg-document"' + body[1] + '>' + body[2] + '</div></div>')
    js = absolutize("\n;\n".join(scripts))
    # Deliver the small eyelid and smile patches with the script. A T123 visitor
    # should never have to wait for a second host request after the main portrait.
    patch = "assets/gallery.webp"
    if patch in assets:
        raw = (SITE / patch).read_bytes()
        encoded = "data:image/webp;base64," + base64.b64encode(raw).decode("ascii")
        js = js.replace(urljoin(base, patch), encoded)
        assets.remove(patch)
        sources[patch] = hashlib.sha256(raw).hexdigest()
    css = "\n".join(styles)
    # Chromium loads @font-face from light DOM. Prefix family names to avoid
    # replacing fonts with the same names already used on the host.
    for family in {m[1] for face in FACE.findall(css)
                   for m in re.finditer(r"""font-family\s*:\s*['"]?([\w -]+)""", face, re.I)}:
        css = re.sub(r"(?<![\w/.-])" + re.escape(family) + r"(?![\w.-])", "DomGarri" + family, css)
    fonts = FACE.findall(css)
    css = FACE.sub("", css)
    css = re.sub(r"(?<![.#\w-])(?:html|:root)\b", ".dg-page", css)
    css = re.sub(r"(?<![.#\w-])body\b", ".dg-document", css)
    css = css.replace(":target", "[data-dg-target]")
    css = ".dg-page{all:initial;display:block;direction:ltr}\n" + css

    # Scope DOM lookups and delegated events. Keep native visibility, document
    # readiness, window, layout, audio, canvas and browser history APIs intact.
    js = re.sub(r"\bdocument\.(querySelector(?:All)?|getElementById|activeElement|dispatchEvent)\b", r"dgRoot.\1", js)
    js = re.sub(r"""\bdocument\.(addEventListener|removeEventListener)(?=\s*\(\s*['"](?!visibilitychange|DOMContentLoaded|readystatechange))""", r"dgRoot.\1", js)
    js = re.sub(r"\bdocument\.documentElement\b", "dgPage", js)
    js = re.sub(r"\bdocument\.body\b", "dgPage.firstElementChild", js)
    js = js.replace("history.pushState(null,", "history.pushState(history.state,")

    shell = (HERE / "shell.js").read_text(encoding="utf-8")
    def encode(val):
        return json.dumps(val, ensure_ascii=False)
    shell = (shell.replace("/*HTML*/", encode(markup))
                  .replace("/*CSS*/", encode(css))
                  .replace("/*FONT*/", encode("\n".join(fonts)))
                  .replace("/*JS*/", js))
    bundle = shell.encode("utf-8")
    sri = base64.b64encode(hashlib.sha384(bundle).digest()).decode()
    version = hashlib.sha256(bundle).hexdigest()[:16]
    snippet = f'''<!-- Дом Гарри. Предпросмотр на пустой странице Tilda. У блока T123 оба отступа 0. -->
<link rel="preload" href="{html.escape(base)}assets/castle-sm.webp" as="image" media="(max-width: 680px)" fetchpriority="high">
<link rel="preload" href="{html.escape(base)}assets/castle.webp" as="image" media="not all and (max-width: 680px)" fetchpriority="high">
<link rel="preload" href="{html.escape(base)}assets/title-sm.webp" as="image" media="(max-width: 680px)" fetchpriority="high" crossorigin="anonymous">
<link rel="preload" href="{html.escape(base)}assets/title.webp" as="image" media="not all and (max-width: 680px)" fetchpriority="high" crossorigin="anonymous">
<div id="dom-garri-preview" lang="ru" style="display:block;width:100%;margin:0;padding:0;background:#040e19">
  <a href="{html.escape(base)}" style="display:block;padding:24px;color:#ffe0a6">Открыть демо «Дом Гарри»</a>
</div>
<script defer src="{html.escape(base)}{BUNDLE}?v={version}" integrity="sha384-{sri}" crossorigin="anonymous"></script>
'''
    manifest = {"base": base, "sources": sources, "assets": sorted(assets), "version": version,
                "integrity": "sha384-" + sri, "bytes": len(bundle)}
    return snippet, bundle, manifest


def offline(manifest):
    """Inline only resources referenced by this demo. Preserve document order."""
    def read(name):
        return (SITE / name).read_text(encoding="utf-8-sig")

    markup = read("index.html")
    styles = []
    scripts = []

    def external(match):
        tag = match[0]
        attrs = {m[1].lower(): html.unescape(m[3]) for m in ATTR.finditer(tag.split(">", 1)[0])}
        rel = attrs.get("rel", "").split()
        if "preload" in rel:
            return ""
        if "stylesheet" in rel:
            styles.append(read(attrs["href"]))
            return ""
        if match[1] and match[1].lower() == "script" and "src" in attrs:
            scripts.append(read(attrs["src"]))
            return ""
        return tag

    markup = TAGS.sub(external, markup)
    markup = re.sub(r'<meta property="og:image".*?>', "", markup)
    markup = markup.replace("</head>", "<style>" + "\n".join(styles) + "</style></head>")
    markup = markup.replace("</body>", "<script>" + "\n".join(scripts) + "</script></body>")
    media = {".webp":"image/webp", ".mp3":"audio/mpeg", ".svg":"image/svg+xml", ".woff2":"font/woff2"}
    resources = set(manifest["assets"]) | {n for n in manifest["sources"] if n.startswith("assets/")}
    for name in sorted(resources, key=len, reverse=True):
        encoded = base64.b64encode((SITE / name).read_bytes()).decode("ascii")
        markup = markup.replace(name, "data:" + media[Path(name).suffix] + ";base64," + encoded)
    licenses = "\n".join(p.read_text(encoding="utf-8-sig") for p in sorted((SITE/"assets").glob("OFL*.txt")))
    return markup.replace("</body>", "<!-- " + licenses.replace("--", "- -") + " --></body>")


def export(out, base):
    out = out.resolve()
    if out.is_relative_to(SITE) or out.is_relative_to(HERE):
        raise ValueError("Choose a separate output directory outside the site and build scripts")
    snippet, bundle, manifest = build(base)
    page = offline(manifest)
    out.mkdir(parents=True, exist_ok=True)
    (out / SNIPPET).write_bytes(snippet.encode("utf-8"))
    (out / BUNDLE).write_bytes(bundle)
    (out / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    (out / "Dom-Garri-offline.html").write_bytes(page.encode("utf-8"))
    # Ship only the files which the HTML and JS reference, with their font licences.
    inputs = set(manifest["assets"]) | set(manifest["sources"])
    inputs.update(p.relative_to(SITE).as_posix() for p in (SITE/"assets").glob("OFL*.txt"))
    with zipfile.ZipFile(out/"Dom-Garri.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for name in sorted(inputs):
            z.write(SITE / name, "dom-garri/" + name)
        z.writestr("dom-garri/" + BUNDLE, bundle)
        for name in ("build.py", "shell.js", "README.md"):
            z.write(HERE/name, "scripts/dom-garri/" + name)
        z.writestr(SNIPPET, snippet)
        z.writestr("Dom-Garri-offline.html", page)
        z.write(out/"manifest.json", "manifest.json")
    print("Built", manifest["version"], "in", out)
    print("Bundle matches checkout:", (SITE / BUNDLE).is_file() and (SITE / BUNDLE).read_bytes() == bundle)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default=PREVIEW)
    parser.add_argument("--out", type=Path, required=True, help="Local output directory")
    args = parser.parse_args()
    export(args.out, args.base)
