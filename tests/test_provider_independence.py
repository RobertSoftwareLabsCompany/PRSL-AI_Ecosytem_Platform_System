import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STANDARD = ROOT / "docs/standards/provider-independence-standard.md"
SCHEMA = ROOT / "docs/standards/provider-adapter-contract.schema.json"
ADR = ROOT / "docs/governance/decisions/ADR-0001-provider-independence.md"
ASSURANCE_SCHEMA = ROOT / "docs/governance/assurance-register.schema.json"


class AIAndProviderIndependenceArtifactTests(unittest.TestCase):
    def test_standard_defines_both_independence_dimensions(self):
        content = STANDARD.read_text(encoding="utf-8")
        required_phrases = (
            "AI-Agnostic",
            "Provider-Agnostic",
            "Capability-first design",
            "model family",
            "deterministic",
            "non-AI",
            "Accessibility and Inclusion with Privacy by Default",
            "Human First. Privacy By Default. Technology Adapters.",
            "iRiel AI remains an independent Personal Intelligence Environment",
        )
        for phrase in required_phrases:
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, content)

    def test_standard_prohibits_model_and_vendor_coupling_in_core(self):
        content = STANDARD.read_text(encoding="utf-8")
        self.assertIn("MUST NOT contain model names", content)
        self.assertIn("Provider SDKs, proprietary APIs", content)
        self.assertIn("core MUST NOT depend on a specific model", content)

    def test_schema_is_closed_and_requires_capability_and_implementation_kind(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        self.assertEqual(schema["$schema"], "https://json-schema.org/draft/2020-12/schema")
        self.assertEqual(schema["type"], "object")
        self.assertIs(schema["additionalProperties"], False)
        required = set(schema["required"])
        self.assertTrue({
            "adapterId",
            "capabilityIds",
            "ownerSystem",
            "implementationKind",
            "implementationFeatures",
            "providerDependency",
            "authorization",
            "credentials",
            "network",
            "portability",
            "failureBehavior",
        }.issubset(required))
        self.assertEqual(
            schema["properties"]["implementationKind"]["enum"],
            ["deterministic", "non-ai", "ai", "hybrid"],
        )

    def test_assurance_schema_requires_g10(self):
        schema = json.loads(ASSURANCE_SCHEMA.read_text(encoding="utf-8"))
        self.assertIn("G-10", schema["properties"]["records"]["items"]["properties"]["id"]["enum"])
        self.assertGreaterEqual(schema["properties"]["records"]["minItems"], 4)

    def test_schema_enforces_credential_and_portability_consistency(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        credentials_rules = schema["properties"]["credentials"]["allOf"]
        portability_rules = schema["properties"]["portability"]["allOf"]
        self.assertEqual(len(credentials_rules), 2)
        self.assertEqual(credentials_rules[0]["then"]["properties"]["secretReferences"]["maxItems"], 0)
        self.assertEqual(credentials_rules[1]["then"]["properties"]["secretReferences"]["minItems"], 1)
        self.assertEqual(portability_rules[0]["then"]["properties"]["formats"]["minItems"], 1)

    def test_schema_has_no_model_identifier_or_secret_value_fields(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        schema_text = json.dumps(schema).lower()
        forbidden_fields = (
            '"modelname"',
            '"modelid"',
            '"modelversion"',
            '"secretvalue"',
            '"privatekey"',
            '"accesstoken"',
            '"password"',
        )
        for field in forbidden_fields:
            with self.subTest(field=field):
                self.assertNotIn(field, schema_text)
        self.assertIn("providerreference", schema_text)
        self.assertIn("secretreferences", schema_text)

    def test_provider_identity_is_not_a_capability_identity(self):
        schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
        self.assertNotIn("providerReference", schema["properties"])
        self.assertNotIn("providerId", schema["properties"])
        self.assertIn("providerDependency", schema["properties"])

    def test_adr_records_ai_and_provider_independence(self):
        content = ADR.read_text(encoding="utf-8")
        self.assertIn("AI-Agnostic and Provider-Agnostic Architecture", content)
        self.assertIn("model lock-in", content)
        self.assertIn("deterministic fakes", content)


if __name__ == "__main__":
    unittest.main()
