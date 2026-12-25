#!/usr/bin/env python3
"""Validate internal Markdown links and JSON schema documents without dependencies."""
from __future__ import annotations
import argparse
import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

LINK = re.compile(r"!?(?:\[[^\]]*\])\(([^)]+)\)")
FENCE = re.compile(r"^\s*~{3}")
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$")

def slug(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return re.sub(r"\s+", "-", text)

def anchors(path: Path) -> set[str]:
    found, counts = set(), {}
    in_fence = False
    for line in path.read_text(encoding="utf-8").splitlines():
        if FENCE.match(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = HEADING.match(line)
        if match:
            key = slug(match.group(1))
            count = counts.get(key, 0)
            counts[key] = count + 1
            found.add(key if count == 0 else f"{key}-{count}")
    return found

def validate(root: Path) -> list[str]:
    errors = []
    root = root.resolve()
    for source in sorted(root.rglob("*.md")):
        if ".git" in source.parts or "node_modules" in source.parts:
            continue
        in_fence = False
        for number, line in enumerate(source.read_text(encoding="utf-8").splitlines(), 1):
            if FENCE.match(line):
                in_fence = not in_fence
                continue
            if in_fence:
                continue
            for match in LINK.finditer(line):
                raw = match.group(1).split()[0].strip("<>")
                parsed = urlsplit(raw)
                if parsed.scheme or parsed.netloc or not parsed.path and parsed.fragment:
                    continue
                candidate = (source.parent / unquote(parsed.path)).resolve() if parsed.path else source
                try:
                    candidate.relative_to(root)
                except ValueError:
                    errors.append(f"{source.relative_to(root)}:{number}: link escapes repository: {raw}")
                    continue
                if candidate.is_dir():
                    candidate = candidate / "README.md"
                if not candidate.is_file():
                    errors.append(f"{source.relative_to(root)}:{number}: broken link: {raw}")
                elif parsed.fragment and candidate.suffix.lower() == ".md":
                    if unquote(parsed.fragment).lower() not in anchors(candidate):
                        errors.append(f"{source.relative_to(root)}:{number}: missing anchor: {raw}")
    for schema in sorted(root.rglob("*.schema.json")):
        try:
            document = json.loads(schema.read_text(encoding="utf-8"))
            if document.get("$schema") != "https://json-schema.org/draft/2020-12/schema":
                errors.append(f"{schema.relative_to(root)}: unsupported or missing JSON Schema dialect")
            if document.get("type") != "object":
                errors.append(f"{schema.relative_to(root)}: top-level schema must describe an object")
            properties = document.get("properties")
            required = document.get("required")
            if not isinstance(properties, dict) or not isinstance(required, list):
                errors.append(f"{schema.relative_to(root)}: properties and required must be declared")
            elif not set(required).issubset(properties):
                errors.append(f"{schema.relative_to(root)}: required fields missing from properties")
            for name, definition in (properties or {}).items():
                pattern = definition.get("pattern") if isinstance(definition, dict) else None
                if pattern:
                    try:
                        re.compile(pattern)
                    except re.error as exc:
                        errors.append(f"{schema.relative_to(root)}: invalid pattern for {name}: {exc}")
        except (OSError, json.JSONDecodeError) as exc:
            errors.append(f"{schema.relative_to(root)}: invalid JSON: {exc}")
    return errors

def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    errors = validate(args.root)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("Documentation validation passed.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
