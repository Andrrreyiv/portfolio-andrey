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
SITE = HERE.parents[1] / "dom-garri-studio"
PREVIEW = "https://andrrreyiv.github.io/portfolio-andrey/dom-garri-studio/"
BUNDLE = "dom-garri-embed.js"
SNIPPET = "Dom-Garri-T123.html"

MEDIA = {
    ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".avif": "image/avif", ".svg": "image/svg+xml", ".gif": "image/gif", ".ico": "image/x-icon",
    ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
    ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".mp4": "video/mp4",
}
TAGS = re.compile(r"<link\b[^>]*>|<(script|style)\b[^>]*>.*?</\1\s*>", re.I | re.S)
ATTR = re.compile(r"""([\w:-]+)\s*=\s*(["'])(.*?)\2""", re.S)
IMPORT = re.compile(r"""@import\s+(?:url\(\s*)?["']?([^\s"')]+)["']?\s*\)?\s*;""", re.I)
URL = re.compile(r"""url\(\s*(["']?)([^'")]+)\1\s*\)""", re.I)
FACE = re.compile(r"@font-face\s*\{[^}]*\}", re.I)


def build(base: str = PREVIEW, *, offline=False):
    base = base.rstrip("/") + "/"
    origin = urlsplit(base)
    if not (origin.scheme == "https" and origin.hostname or
            origin.scheme == "http" and origin.hostname in ("localhost", "127.0.0.1")):
        raise ValueError("Use an HTTPS directory or HTTP on localhost")
    if origin.username or origin.password or origin.query or origin.fragment or re.search(r"""[\s"'<>\\]""", base):
        raise ValueError("Expected a plain URL to the directory")

    sources, assets, encoded = {}, set(), {}
    styles, scripts, preloads = [], [], []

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
        if offline:
            if name not in encoded:
                media = MEDIA[Path(name).suffix.lower()]
                data = base64.b64encode((SITE / name).read_bytes()).decode("ascii")
                encoded[name] = f"data:{media};base64,{data}"
            fragment = urlsplit(value).fragment
            return encoded[name] + ("#" + fragment if fragment else "")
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
            rel = attrs.get("rel", "").lower().split()
            if "preload" in rel:
                if attrs.get("as") in ("image", "font", "audio"):
                    preloads.append(tag)
                return ""
            if "stylesheet" not in rel:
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

    # Rewrite ordinary literal paths in markup, srcset (with or without
    # descriptors) and JS templates. Local SVG fragments remain fragments.
    files = sorted((p.relative_to(SITE).as_posix() for p in SITE.rglob("*")
                    if p.is_file() and p.suffix.lower() in MEDIA), key=lambda x: (-len(x), x))
    literal = re.compile(r"""(?<=[\s"'\x60=(,])(?:\./)?(""" + "|".join(map(re.escape, files))
                         + r""")(?:\?[^\s"'\x60#),]*)?(?=["'\x60\s#),])""")

    def rewrite(text):
        return literal.sub(lambda m: resource(m[0]), text) if files else text

    page = TAGS.sub(collect, read("index.html"))
    body = re.search(r"<body\b([^>]*)>(.*?)</body\s*>", page, re.S | re.I)
    if not body or not scripts or not styles:
        raise ValueError("Expected a page with a body, scripts and styles")

    css = "\n".join(styles)
    js = rewrite("\n;\n".join(scripts))
    if offline:
        page = re.sub(r'<meta\b[^>]*property=["\']og:image["\'][^>]*>', "", page, flags=re.I)
        page = rewrite(page)
        page = page.replace("</head>", "<style>" + css + "</style></head>")
        js = re.sub(r"</script", r"<\\/script", js, flags=re.I)
        licenses = "\n".join(p.read_text(encoding="utf-8-sig") for p in sorted((SITE/"assets").glob("OFL*.txt")))
        return page.replace("</body>", "<script>" + js + "</script><!-- " + licenses.replace("--", "- -") + " --></body>")

    def wrapper(attrs, name):
        # Merge rather than duplicate existing classes on html and body.
        classes = re.compile(r"""(\sclass\s*=\s*["'])""", re.I)
        if classes.search(attrs):
            attrs = classes.sub(lambda m: m[1] + name + " ", attrs, count=1)
        else:
            attrs += ' class="' + name + '"'
        return "<div" + attrs + ">"

    # Keep assets used only in the original head (e.g. favicon) in the ZIP,
    # without injecting those head tags into the Tilda page.
    rewrite(page[:body.start()])
    root = re.search(r"<html\b([^>]*)>", page, re.I)
    markup = rewrite(wrapper(root[1] if root else "", "dg-page")
                     + wrapper(body[1], "dg-document") + body[2] + "</div></div>")
    preload = "\n".join(rewrite(tag) for tag in preloads)

    # Load font faces from the light DOM in Chromium. Private family names
    # prevent the demo from affecting the fonts of existing Tilda blocks.
    families = {m[1].strip() for face in FACE.findall(css)
                for m in re.finditer(r"""font-family\s*:\s*['"]?([\w -]+)""", face, re.I)}
    for family in sorted(families, key=lambda x: (-len(x), x)):
        pattern = re.compile(r"(?<![\w/.-])" + re.escape(family) + r"(?![\w.-])", re.I)
        css = pattern.sub("DomGarriLive" + family, css)
        # No font literals in house.js. Rewriting arbitrary identifiers here
        # can corrupt canvas variables such as "ink" in the book animation.
        markup = re.sub(r"""style=(["'])(.*?)\1""",
                        lambda m: pattern.sub("DomGarriLive" + family, m[0]), markup)
    fonts = FACE.findall(css)
    css = FACE.sub("", css)
    css = re.sub(r"(?<![.#\w/-])(?:html|:root)\b", ".dg-page", css)
    css = re.sub(r"(?<![.#\w/-])body\b", ".dg-document", css)
    css = css.replace(":target", "[data-dg-target]")
    css = ".dg-page{all:initial;display:block;direction:ltr}\n" + css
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
{preload}
<div id="dom-garri-live" lang="ru" style="display:block;width:100%;margin:0;padding:0;background:#040e19">
  <a href="{html.escape(base)}" style="display:block;padding:24px;color:#ffe0a6">Открыть демо «Дом Гарри»</a>
</div>
<script defer src="{html.escape(base)}{BUNDLE}?v={version}" integrity="sha384-{sri}" crossorigin="anonymous"></script>
'''
    manifest = {"base": base, "sources": sources, "assets": sorted(assets), "version": version,
                "integrity": "sha384-" + sri, "bytes": len(bundle)}
    return snippet, bundle, manifest


def export(out, base):
    out = out.resolve()
    if out.is_relative_to(SITE) or out.is_relative_to(HERE):
        raise ValueError("Choose a separate output directory outside the site and build scripts")
    snippet, bundle, manifest = build(base)
    page = build(base, offline=True)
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
            z.write(SITE / name, "dom-garri-studio/" + name)
        z.writestr("dom-garri-studio/" + BUNDLE, bundle)
        for name in ("build.py", "shell.js", "README.md"):
            z.write(HERE/name, "scripts/dom-garri-studio/" + name)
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
