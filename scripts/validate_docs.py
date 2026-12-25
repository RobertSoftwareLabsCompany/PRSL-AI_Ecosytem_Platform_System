#!/usr/bin/env python3
"""Validate internal Markdown links, JSON documents, and assurance traceability."""
from __future__ import annotations
import argparse
import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

LINK = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
FENCE = re.compile(r"^\s*([~`]{3,})")
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$")
ASSURANCE_PATH = Path("docs/governance/assurance-register.json")
ASSURANCE_SCHEMA_PATH = Path("docs/governance/assurance-register.schema.json")
REQUIRED_ASSURANCE_IDS = {"G-01", "G-05", "G-09", "G-10"}


def slug(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return re.sub(r"\s+", "-", text)


def anchors(path: Path) -> set[str]:
    found, counts = set(), {}
    fence_char, fence_length = None, 0
    for line in path.read_text(encoding="utf-8").splitlines():
        match_fence = FENCE.match(line)
        if match_fence:
            marker = match_fence.group(1)
            if fence_char is None:
                fence_char, fence_length = marker[0], len(marker)
            elif marker[0] == fence_char and len(marker) >= fence_length:
                fence_char, fence_length = None, 0
            continue
        if fence_char is not None:
            continue
        match = HEADING.match(line)
        if match:
            key = slug(match.group(1))
            count = counts.get(key, 0)
            counts[key] = count + 1
            found.add(key if count == 0 else f"{key}-{count}")
    return found


def validate_assurance_register(root: Path) -> list[str]:
    errors = []
    path = root / ASSURANCE_PATH
    if not path.is_file():
        return [f"{ASSURANCE_PATH}: required assurance register is missing"]
    try:
        register = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return [f"{ASSURANCE_PATH}: invalid JSON: {exc}"]
    records = register.get("records") if isinstance(register, dict) else None
    if not isinstance(records, list):
        return [f"{ASSURANCE_PATH}: records must be an array"]
    found = set()
    for index, record in enumerate(records):
        if not isinstance(record, dict):
            errors.append(f"{ASSURANCE_PATH}: record {index} must be an object")
            continue
        record_id = record.get("id")
        if record_id in found:
            errors.append(f"{ASSURANCE_PATH}: duplicate record id {record_id}")
        found.add(record_id)
        for field in ("title", "status", "evidence", "external_approvals", "not_claimed"):
            if field not in record:
                errors.append(f"{ASSURANCE_PATH}: {record_id} missing {field}")
        evidence = record.get("evidence", [])
        if not isinstance(evidence, list) or not evidence:
            errors.append(f"{ASSURANCE_PATH}: {record_id} evidence must be a non-empty array")
            continue
        for relative in evidence:
            if not isinstance(relative, str):
                errors.append(f"{ASSURANCE_PATH}: {record_id} evidence paths must be strings")
                continue
            candidate = (root / relative).resolve()
            try:
                candidate.relative_to(root.resolve())
            except ValueError:
                errors.append(f"{ASSURANCE_PATH}: evidence path escapes repository: {relative}")
                continue
            if not candidate.is_file():
                errors.append(f"{ASSURANCE_PATH}: {record_id} evidence file missing: {relative}")
    missing = REQUIRED_ASSURANCE_IDS - found
    if missing:
        errors.append(f"{ASSURANCE_PATH}: missing required records: {', '.join(sorted(missing))}")
    return errors


def validate(root: Path) -> list[str]:
    errors = []
    root = root.resolve()
    for source in sorted(root.rglob("*.md")):
        if ".git" in source.parts or "node_modules" in source.parts:
            continue
        fence_char, fence_length = None, 0
        for number, line in enumerate(source.read_text(encoding="utf-8").splitlines(), 1):
            match_fence = FENCE.match(line)
            if match_fence:
                marker = match_fence.group(1)
                if fence_char is None:
                    fence_char, fence_length = marker[0], len(marker)
                elif marker[0] == fence_char and len(marker) >= fence_length:
                    fence_char, fence_length = None, 0
                continue
            if fence_char is not None:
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
    errors.extend(validate_assurance_register(root))
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    errors = validate(args.root)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("Documentation and assurance validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
