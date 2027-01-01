#!/usr/bin/env python3
"""Search the bundled Interface Fieldbook catalog and print a compact JSON result."""

import argparse
import json
from pathlib import Path
import re
import sys
import unicodedata


CATALOG = Path(__file__).resolve().parents[1] / "references" / "catalog.json"
# The scoring mirrors docs/search.js. Keep both in step; scripts/check-search.mjs compares them.
WEIGHTS = (100, 95, 60, 50, 30)  # names, aliases, tags and category, summary, prompt
THRESHOLD = 34
SENTENCE = 5  # Longer queries need no more evidence than this many words.
HAN = re.compile("[\u3400-\u9fff]")
FILLER = re.compile("an?|the|to|of|in|on|at|by|is|it|as|and|or|for|with|from|that|this|when|how|i|my")


def words(text):
    return re.findall("[a-z0-9]+|[\u3400-\u9fff]+", unicodedata.normalize("NFKC", text).lower())


def clean(text):
    return " ".join(words(text))


def tokenize(text):
    """Chinese has no word breaks, so longer runs are compared as overlapping character pairs."""
    tokens = []
    for word in words(text):
        pairs = HAN.match(word) and len(word) > 2
        tokens += [word[i : i + 2] for i in range(len(word) - 1)] if pairs else [word]
    tokens = list(dict.fromkeys(tokens))
    return [token for token in tokens if not FILLER.fullmatch(token)] or tokens


def match(text, token):
    if HAN.match(token):
        return 1 if token in text else 0
    if f" {token} " in f" {text} ":
        return 1
    stem = re.sub("(?<=[a-z]{4})(?:ing|ed|es)$|(?<=[a-z]{3})s$", "", token)
    if f" {stem}" in f" {text}":
        return 0.7
    return 0.5 if len(stem) > 4 and stem in text else 0


def phrase_score(query, name):
    long, short = (name, query) if len(name) > len(query) else (query, name)
    contained = short in long if HAN.search(short) else f" {short} " in f" {long} "
    return 100 * len(short) / len(long) if contained and len(short) > 1 else 0


def score(entry, categories, query, tokens):
    names = [clean(name) for name in (entry["id"], *entry["name"])]
    aliases = [clean(alias) for alias in entry["aliases"]]
    details = ([*entry["tags"], *categories[entry["category"]]], entry["summary"], entry["recipe"])
    fields = [" ".join(texts) for texts in (names, aliases, *(map(clean, texts) for texts in details))]

    phrase = max(phrase_score(query, name) for name in (*names, *aliases))
    hits = [max(weight * match(field, token) for weight, field in zip(WEIGHTS, fields)) for token in tokens]
    overlap = sum(hits) / min(len(tokens), SENTENCE)
    return phrase + overlap if phrase or all(hits) or overlap >= THRESHOLD else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", nargs="?", default="", help="Pattern name, ID, or keywords")
    parser.add_argument("--category", help="Filter by category ID")
    parser.add_argument("--lang", choices=("zh", "en"), default="zh", help="Returned text language")
    parser.add_argument("--limit", type=int, default=3, help="Number of results, from 1 to 10")
    parser.add_argument("--list-categories", action="store_true", help="List category IDs and names")
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")  # Some terminals default to an encoding without Chinese.

    if not 1 <= args.limit <= 10:
        parser.error("--limit must be between 1 and 10")
    try:
        catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        parser.exit(2, f"Cannot read the bundled catalog: {error}\n")
    if catalog.get("version") != 1:
        parser.exit(2, "Unsupported catalog version. Update the installed skill.\n")

    lang = 0 if args.lang == "zh" else 1
    categories = {item["id"]: item["name"] for item in catalog["categories"]}
    if args.list_categories:
        names = {key: name[lang] for key, name in categories.items()}
        print(json.dumps(names, ensure_ascii=False, indent=2))
        return
    if args.category and args.category not in categories:
        parser.error("unknown category: " + args.category + " (use --list-categories)")

    query, tokens = clean(args.query), tokenize(args.query)
    if not query and (args.query.strip() or not args.category):
        parser.error("provide a pattern name, keyword, or --category")

    matches = []
    for entry in catalog["entries"]:
        if args.category and args.category != entry["category"]:
            continue
        points = score(entry, categories, query, tokens) if query else 1
        if points:
            matches.append((points, entry))
    matches.sort(key=lambda item: -item[0])  # Ties keep the catalog order.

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
