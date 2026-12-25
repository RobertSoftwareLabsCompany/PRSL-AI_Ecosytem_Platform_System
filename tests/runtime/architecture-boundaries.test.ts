import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const coreDirectory = new URL("../../src/architecture/core/", import.meta.url);

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : entry.name.endsWith(".ts") ? [path] : [];
  });
}

test("Core imports only system-owned relative modules", () => {
  for (const path of sourceFiles(coreDirectory.pathname)) {
    const source = readFileSync(path, "utf8");
    const imports = source.matchAll(/(?:from\s+|import\s*)["']([^"']+)["']/gu);
    for (const match of imports) {
      assert.ok(
        match[1]?.startsWith("."),
        `Core dependency must be a relative system-owned module: ${path} -> ${match[1]}`,
      );
    }
  }
});

test("Core contracts contain no model, vendor, SDK, or credential identifiers", () => {
  const source = sourceFiles(coreDirectory.pathname)
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");
  const forbidden = [
    /\bmodel(?:Id|Name|Version)\b/iu,
    /\b(?:apiKey|accessToken|secretValue|privateKey)\b/iu,
    /\b(?:openai|anthropic|bedrock|vertexai|azureopenai)\b/iu,
  ];
  for (const pattern of forbidden) {
    assert.doesNotMatch(source, pattern, `Core contains a prohibited implementation detail: ${pattern}`);
  }
});

test("capability contracts expose system-owned capability identity", async () => {
  const { textSummaryDefinition } = await import("../../src/architecture/adapters/deterministic-text-summary.js");
  assert.equal(textSummaryDefinition.id, "text.summarization");
  assert.equal(textSummaryDefinition.contractVersion, "1.0.0");
});
