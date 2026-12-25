import json
import tempfile
import unittest
from pathlib import Path

from scripts.validate_docs import slug, validate, validate_assurance_register


class DocumentationValidationTests(unittest.TestCase):
    def test_slug(self):
        self.assertEqual(slug("Platform Core Specification"), "platform-core-specification")

    def test_valid_link_and_anchor(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("# Start\n\n[Details](docs/detail.md#acceptance-criteria)\n", encoding="utf-8")
            (root / "docs").mkdir()
            (root / "docs" / "detail.md").write_text("# Acceptance Criteria\n", encoding="utf-8")
            self.assertEqual(validate(root), ["docs/governance/assurance-register.json: required assurance register is missing"])

    def test_broken_link(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("[Missing](missing.md)\n", encoding="utf-8")
            errors = validate(root)
            self.assertTrue(any("broken link" in error for error in errors))

    def test_missing_anchor(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("[Details](detail.md#missing)\n", encoding="utf-8")
            (root / "detail.md").write_text("# Existing Heading\n", encoding="utf-8")
            self.assertTrue(any("missing anchor" in error for error in validate(root)))

    def test_schema_requires_declared_properties(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            schema = {"$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "required": ["missing"], "properties": {}}
            (root / "record.schema.json").write_text(json.dumps(schema), encoding="utf-8")
            self.assertTrue(any("required fields missing" in error for error in validate(root)))

    def test_invalid_schema_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "broken.schema.json").write_text("{bad json}", encoding="utf-8")
            self.assertTrue(any("invalid JSON" in error for error in validate(root)))

    def test_assurance_register_requires_target_gaps(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root / "docs/governance/assurance-register.json"
            path.parent.mkdir(parents=True)
            path.write_text(json.dumps({"records": [{"id": "G-01", "title": "Only one"}]}), encoding="utf-8")
            errors = validate_assurance_register(root)
            self.assertTrue(any("missing required records" in error for error in errors))
            self.assertTrue(any("missing status" in error for error in errors))

    def test_assurance_register_checks_evidence_paths(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root / "docs/governance/assurance-register.json"
            path.parent.mkdir(parents=True)
            records = [
                {"id": gap, "title": gap, "status": "specified", "evidence": ["missing.md"], "external_approvals": [], "not_claimed": []}
                for gap in ("G-01", "G-05", "G-09")
            ]
            path.write_text(json.dumps({"records": records}), encoding="utf-8")
            errors = validate_assurance_register(root)
            self.assertTrue(any("evidence file missing" in error for error in errors))

    def test_invalid_assurance_record(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root / "docs/governance/assurance-register.json"
            path.parent.mkdir(parents=True)
            path.write_text(json.dumps({"records": [{"id": "G-01"}]}), encoding="utf-8")
            errors = validate_assurance_register(root)
            self.assertTrue(any("missing status" in error for error in errors))


if __name__ == "__main__":
    unittest.main()
