import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STANDARD = ROOT / "docs/standards/provider-independence-standard.md"
SCHEMA = ROOT / "docs/standards/provider-adapter-contract.schema.json"


class ProviderIndependenceArtifactTests(unittest.TestCase):
    def test_standard_preserves_core_invariants(self):
        content = STANDARD.read_text(encoding="utf-8")
        required_phrases = (
            "**Status:** Proposed",
            "Accessibility and Inclusion with Privacy by Default",
            "Human First. Privacy By Default. Technology Adapters.",
            "Discovery, registration, connectivity",
            "provider-exit procedure",
            "automatic provider fallback",
            "iRiel AI remains an independent Personal Intelligence Environment",
        )
        for phrase in required_phrases:
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, content)

    def test_schema_is_closed_and_requires_provider_boundaries(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        self.assertEqual(schema["$schema"], "https://json-schema.org/draft/2020-12/schema")
        self.assertEqual(schema["type"], "object")
        self.assertIs(schema["additionalProperties"], False)
        required = set(schema["required"])
        self.assertTrue({
            "adapterId",
            "capabilityId",
            "ownerSystem",
            "provider",
            "authorization",
            "credentials",
            "network",
            "portability",
            "failureBehavior",
        }.issubset(required))

    def test_schema_does_not_define_secret_value_fields(self):
        schema_text = SCHEMA.read_text(encoding="utf-8").lower()
        forbidden_fields = ('"password"', '"secretvalue"', '"privatekey"', '"accesstoken"')
        for field in forbidden_fields:
            with self.subTest(field=field):
                self.assertNotIn(field, schema_text)
        self.assertIn("secretreferences", schema_text)

    def test_provider_identity_is_confined_to_adapter_metadata(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        provider_fields = set(schema["properties"]["provider"]["properties"])
        self.assertEqual(provider_fields, {"providerId", "providerName", "service"})
        self.assertNotIn("providerId", schema["properties"])


if __name__ == "__main__":
    unittest.main()
