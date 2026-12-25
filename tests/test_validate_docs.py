import tempfile
import unittest
from pathlib import Path
from scripts.validate_docs import slug, validate

class DocumentationValidationTests(unittest.TestCase):
    def test_slug(self):
        self.assertEqual(slug("Platform Core Specification"), "platform-core-specification")

    def test_valid_link_and_anchor(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("# Start\n\n[Details](docs/detail.md#acceptance-criteria)\n", encoding="utf-8")
            (root / "docs").mkdir()
            (root / "docs" / "detail.md").write_text("# Acceptance Criteria\n", encoding="utf-8")
            self.assertEqual(validate(root), [])

    def test_broken_link(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("[Missing](missing.md)\n", encoding="utf-8")
            self.assertIn("broken link", validate(root)[0])

    def test_missing_anchor(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.md").write_text("[Details](detail.md#missing)\n", encoding="utf-8")
            (root / "detail.md").write_text("# Existing Heading\n", encoding="utf-8")
            self.assertIn("missing anchor", validate(root)[0])

    def test_schema_requires_declared_properties(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            schema = {"$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "required": ["missing"], "properties": {}}
            (root / "record.schema.json").write_text(__import__("json").dumps(schema), encoding="utf-8")
            self.assertIn("required fields missing", validate(root)[0])

    def test_invalid_schema_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "broken.schema.json").write_text("{bad json}", encoding="utf-8")
            self.assertIn("invalid JSON", validate(root)[0])

if __name__ == "__main__":
    unittest.main()
