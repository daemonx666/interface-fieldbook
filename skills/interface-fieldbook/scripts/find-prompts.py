#!/usr/bin/env python3
"""Search the bundled Interface Fieldbook catalog and print a compact JSON result."""

import argparse
import json
from pathlib import Path
import re
import sys
import unicodedata


CATALOG = Path(__file__).resolve().parents[1] / "references" / "catalog.json"
SYNONYMS = {
    "glassmorphism": ("磨砂玻璃", "毛玻璃", "frosted glass"),
    "bento-grid": ("便当盒", "便当布局", "card grid"),
    "mesh-gradient": ("弥散渐变",),
    "button-spring-press": ("弹性动效", "按钮回弹",),
    "skeleton-loader": ("加载占位", "skeleton screen"),
    "reduced-motion": ("减少动效", "prefers-reduced-motion"),
    "bottom-sheet": ("底部弹窗", "底部抽屉"),
}


def normalize(text):
    folded = unicodedata.normalize("NFKC", text).casefold()
    return " ".join(re.findall(r"[^\W_]+", folded))


def score(entry, query):
    names = [normalize(text) for text in (entry["id"], *entry["name"])]
    aliases = [normalize(text) for text in SYNONYMS.get(entry["id"], ())]
    tags = normalize(" ".join(entry["tags"]))
    details = [normalize(" ".join(entry[field])) for field in ("summary", "recipe")]
    fields = [*names, *aliases, tags, *details]
    terms = query.split()

    if not all(any(term in field for field in fields) for term in terms):
        return 0
    if query in names:
        return 100
    if query in aliases:
        return 90
    if any(query in name for name in names):
        return 60
    if query in tags:
        return 45
    if any(query in detail for detail in details):
        return 35
    return 10 + sum(any(term in name for name in names) for term in terms)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", nargs="?", default="", help="Pattern name, ID, or keywords")
    parser.add_argument("--category", help="Filter by category ID")
    parser.add_argument("--lang", choices=("zh", "en"), default="zh", help="Returned text language")
    parser.add_argument("--limit", type=int, default=3, help="Number of results, from 1 to 10")
    parser.add_argument("--list-categories", action="store_true", help="List category IDs and names")
    args = parser.parse_args()

    if not 1 <= args.limit <= 10:
        parser.error("--limit must be between 1 and 10")
    try:
        catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        parser.exit(2, f"Cannot read the bundled catalog: {error}\n")
    if catalog.get("version") != 1:
        parser.exit(2, "Unsupported catalog version. Update the installed skill.\n")

    lang = 0 if args.lang == "zh" else 1
    categories = {item["id"]: item["name"][lang] for item in catalog["categories"]}
    if args.list_categories:
        print(json.dumps(categories, ensure_ascii=False, indent=2))
        return
    if args.category and args.category not in categories:
        parser.error("unknown category: " + args.category + " (use --list-categories)")

    query = normalize(args.query)
    if not query and not args.category:
        parser.error("provide a pattern name, keyword, or --category")

    matches = []
    for entry in catalog["entries"]:
        if args.category and args.category != entry["category"]:
            continue
        points = score(entry, query) if query else 1
        if points:
            matches.append((points, entry))
    matches.sort(key=lambda item: (-item[0], item[1]["id"]))

    results = []
    for _, entry in matches[: args.limit]:
        results.append({
            "id": entry["id"],
            "category": entry["category"],
            "name": entry["name"][lang],
            "summary": entry["summary"][lang],
            "recipe": entry["recipe"][lang],
            "sourceUrl": entry["sourceUrl"],
            "demoUrl": entry["demoUrl"],
        })
    json.dump(results, sys.stdout, ensure_ascii=False, indent=2)
    print()


if __name__ == "__main__":
    main()
