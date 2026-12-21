"""Figma 변수·스타일 export(vars.json, styles.json) → DTCG 2025.10 tokens.json + tokens.css"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "out"  # 예: python3 build/build.py .
OUT.mkdir(exist_ok=True)

vars_ = json.loads((HERE / "vars.json").read_text())
styles = json.loads((HERE / "styles.json").read_text())
by_id = {v["id"]: v for v in vars_}

COLLECTION_KEY = {"01. Primitives": "primitive", "02. Semantic": "semantic", "03. Dimensions": "dimension"}
SHADOW_RGB = (0x13 / 255, 0x1C / 255, 0x29 / 255)  # v2 gray/900, Figma 효과 스타일과 동일


def r4(x):
    return round(x, 4)


def hex6(c):
    return "#" + "".join(f"{round(c[k] * 255):02x}" for k in "rgb")


def color_value(c):
    v = {"colorSpace": "srgb", "components": [r4(c["r"]), r4(c["g"]), r4(c["b"])], "hex": hex6(c)}
    a = c.get("a", 1)
    if a < 0.999:
        v["alpha"] = r4(a)
    return v


def path(name):
    return name.split("/")


def css_name(v):
    m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v["code"] or "")
    if not m:
        sys.exit(f"code syntax missing: {v['name']}")
    return m.group(1)


def set_in(tree, keys, leaf):
    for k in keys[:-1]:
        tree = tree.setdefault(k, {})
    if keys[-1] in tree:
        sys.exit(f"duplicate token path: {'.'.join(keys)}")
    tree[keys[-1]] = leaf


# 나중에 추가된 변수(gray/300, red/500 등)가 맨 뒤에 붙지 않도록 그룹·단계 순으로 정렬
def sort_key(item):
    i, v = item
    segs = path(v["name"])
    col = list(COLLECTION_KEY).index(v["col"])
    same_col = [x for x in vars_ if x["col"] == v["col"]]
    seg0 = next(j for j, x in enumerate(same_col) if path(x["name"])[0] == segs[0])
    if v["col"] == "01. Primitives":
        m = re.match(r"(\d+)(.*)", segs[1])
        return (col, seg0, int(m.group(1)) if m else 9999, m.group(2) if m else segs[1])
    if len(segs) == 2 and segs[1].isdigit():
        return (col, seg0, -1, int(segs[1]))
    pre = "/".join(segs[:2])
    seg1 = next(j for j, x in enumerate(same_col) if "/".join(path(x["name"])[:2]) == pre)
    return (col, seg0, seg1, i)

vars_ = [v for _, v in sorted(enumerate(vars_), key=sort_key)]

tokens = {"$description": "JOI Office 디자인 토큰 · Figma 파일 ANI8mhqiZ2X47LAFzmAsVw 에서 생성"}
css_lines = {"primitive": [], "semantic": [], "dimension": []}

for v in vars_:
    col = COLLECTION_KEY[v["col"]]
    keys = path(v["name"])
    leaf = {}
    val = v["val"]
    is_alias = isinstance(val, dict) and val.get("type") == "VARIABLE_ALIAS"
    if v["type"] == "COLOR":
        leaf["$type"] = "color"
        if is_alias:
            tgt = by_id[val["id"]]
            leaf["$value"] = "{" + ".".join(path(tgt["name"])) + "}"
            css_val = f"var({css_name(tgt)})"
        else:
            leaf["$value"] = color_value(val)
            a = val.get("a", 1)
            css_val = hex6(val) if a >= 0.999 else f"rgb({round(val['r']*255)} {round(val['g']*255)} {round(val['b']*255)} / {r4(a)})"
    elif v["type"] == "FLOAT":
        leaf["$type"] = "dimension"
        num = val if not is_alias else None
        if num is None:
            sys.exit(f"unexpected alias in dimension: {v['name']}")
        num = int(num) if float(num).is_integer() else num
        leaf["$value"] = {"value": num, "unit": "px"}
        css_val = f"{num}px"
    else:
        sys.exit(f"unsupported type {v['type']}")
    if v["desc"]:
        leaf["$description"] = v["desc"]
    leaf["$extensions"] = {"com.figma": {"collection": v["col"], "scopes": v["scopes"], "codeSyntax": {"WEB": v["code"]}}}
    set_in(tokens, keys, leaf)
    css_lines[col].append((css_name(v), css_val, v["desc"]))

# ── 글자 스타일 ─────────────────────────────────────────
WEIGHT = {"Regular": 400, "Medium": 500, "SemiBold": 600, "Semi Bold": 600, "Bold": 700}
families = {t["family"] for t in styles["text"]}
if len(families) != 1:
    sys.exit(f"expected one font family, got {families}")
family = families.pop()
FALLBACK = [family, "-apple-system", "BlinkMacSystemFont", "Apple SD Gothic Neo", "Noto Sans KR", "sans-serif"]
set_in(tokens, ["font", "family", "base"], {"$type": "fontFamily", "$value": FALLBACK})
font_css = []
for t in styles["text"]:
    if t["lh"]["unit"] != "PIXELS":
        sys.exit(f"line height not px: {t['name']}")
    w = WEIGHT[t["style"]]
    leaf = {
        "$type": "typography",
        "$value": {
            "fontFamily": "{font.family.base}",
            "fontSize": {"value": t["size"], "unit": "px"},
            "fontWeight": w,
            "lineHeight": r4(t["lh"]["value"] / t["size"]),
            "letterSpacing": {"value": 0, "unit": "px"},
        },
        "$extensions": {"com.figma": {"textStyle": t["name"], "lineHeightPx": t["lh"]["value"]}},
    }
    if t["desc"]:
        leaf["$description"] = t["desc"]
    set_in(tokens, ["typography"] + path(t["name"]), leaf)
    name = "--font-" + "-".join(path(t["name"]))
    font_css.append((name, f"{w} {t['size']}px/{t['lh']['value']}px var(--font-family-base)", t["desc"]))

# ── 그림자 스타일 ────────────────────────────────────────
shadow_css = []
for s in styles["effect"]:
    layers, css_parts = [], []
    for e in s["effects"]:
        if e["type"] != "DROP_SHADOW" or not e["visible"]:
            sys.exit(f"unsupported effect in {s['name']}")
        a = r4(e["color"]["a"])
        layers.append({
            "color": {"colorSpace": "srgb", "components": [r4(x) for x in SHADOW_RGB], "alpha": a, "hex": "#131c29"},
            "offsetX": {"value": e["x"], "unit": "px"},
            "offsetY": {"value": e["y"], "unit": "px"},
            "blur": {"value": e["blur"], "unit": "px"},
            "spread": {"value": e["spread"], "unit": "px"},
        })
        css_parts.append(f"{e['x']}px {e['y']}px {e['blur']}px {e['spread']}px rgb(19 28 41 / {a})")
    leaf = {"$type": "shadow", "$value": layers[0] if len(layers) == 1 else layers}
    if s["desc"]:
        leaf["$description"] = s["desc"]
    leaf["$extensions"] = {"com.figma": {"effectStyle": s["name"]}}
    set_in(tokens, path(s["name"]), leaf)
    shadow_css.append(("--" + "-".join(path(s["name"])), ", ".join(css_parts), s["desc"]))

(OUT / "tokens.json").write_text(json.dumps(tokens, ensure_ascii=False, indent=2) + "\n")

# ── CSS ─────────────────────────────────────────────────
def block(title, rows):
    out = [f"  /* {title} */"]
    for n, v, d in rows:
        out.append(f"  {n}: {v};" + (f" /* {d} */" if d else ""))
    return "\n".join(out)

css = [
    "/* JOI Office 디자인 토큰 — 자동 생성 파일이에요. 직접 고치지 말고 Figma 변수를 바꾼 뒤 다시 생성하세요. */",
    "/* 원본: tokens.json (Design Tokens Format 2025.10) */",
    "",
    ":root {",
    block("01. Primitives — 원본 색. 화면 코드에서는 직접 쓰지 말고 아래 Semantic을 쓰세요.", css_lines["primitive"]),
    "",
    block("02. Semantic — 화면 코드에서 쓰는 색", css_lines["semantic"]),
    "",
    block("03. Dimensions — 간격·모서리·크기 (px)", css_lines["dimension"]),
    "",
    block("Typography — 사용법: font: var(--font-body-md-regular);", [("--font-family-base", ", ".join(f'"{f}"' if " " in f else f for f in FALLBACK), "")] + font_css),
    "",
    block("Shadow — 사용법: box-shadow: var(--shadow-sm);", shadow_css),
    "}",
    "",
]
(OUT / "tokens.css").write_text("\n".join(css))
print("tokens:", len(vars_), "variables,", len(styles["text"]), "text styles,", len(styles["effect"]), "shadows")
