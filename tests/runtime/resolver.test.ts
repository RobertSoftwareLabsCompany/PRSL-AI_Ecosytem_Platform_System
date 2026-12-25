import assert from "node:assert/strict";
import test from "node:test";
import {
  CapabilityError,
  CapabilityInvocation,
} from "../../src/architecture/core/contracts.js";
import { CapabilityResolver } from "../../src/architecture/core/resolver.js";
import {
  DeterministicTextSummaryAdapter,
  textSummaryDefinition,
  TextSummaryInput,
} from "../../src/architecture/adapters/deterministic-text-summary.js";

const allowed = {
  decision: "allow" as const,
  purpose: "summarize user-provided text",
  consentGranted: true,
  dataClassification: "internal" as const,
  networkAllowed: false,
  remoteProcessingAllowed: false,
};

function invocation(overrides: Partial<CapabilityInvocation<TextSummaryInput>> = {}): CapabilityInvocation<TextSummaryInput> {
  return {
    requestId: "test-request-1",
    capabilityId: textSummaryDefinition.id,
    contractVersion: textSummaryDefinition.contractVersion,
    input: { text: "First sentence. Second sentence." },
    profile: { offlineOnly: true, allowedImplementationKinds: ["deterministic"] },
    authorization: allowed,
    ...overrides,
  };
}

test("resolver executes a deterministic adapter without network access", async () => {
  const resolver = new CapabilityResolver([textSummaryDefinition], [new DeterministicTextSummaryAdapter()]);
  const result = await resolver.execute(invocation());
  assert.deepEqual(result.output, { summary: "First sentence." });
  assert.equal(result.metadata.implementationKind, "deterministic");
  assert.equal(result.metadata.adapterId, "rsl.deterministic.text-summary");
  assert.ok(result.metadata.durationMs >= 0);
});

test("resolver rejects denied operations before adapter execution", async () => {
  const resolver = new CapabilityResolver([textSummaryDefinition], [new DeterministicTextSummaryAdapter()]);
  await assert.rejects(
    resolver.execute(invocation({ authorization: { ...allowed, decision: "deny" } })),
    (error: unknown) => error instanceof CapabilityError && error.code === "authorization_denied",
  );
});

test("resolver rejects invalid input and unsupported contract versions", async () => {
  const resolver = new CapabilityResolver([textSummaryDefinition], [new DeterministicTextSummaryAdapter()]);
  await assert.rejects(
    resolver.execute(invocation({ input: { text: "   " } })),
    (error: unknown) => error instanceof CapabilityError && error.code === "invalid_input",
  );
  await assert.rejects(
    resolver.execute(invocation({ contractVersion: "2.0.0" })),
    (error: unknown) => error instanceof CapabilityError && error.code === "capability_unsupported",
  );
});

test("resolver does not select remote adapters without explicit remote authorization", async () => {
  const localAdapter = new DeterministicTextSummaryAdapter();
  const remoteAdapter = {
    descriptor: {
      ...localAdapter.descriptor,
      adapterId: "test.remote.summary",
      implementationKind: "ai" as const,
      locality: "remote" as const,
      networkRequired: true,
      priority: 100,
    },
    async execute() { return { summary: "remote" }; },
  };
  const resolver = new CapabilityResolver([textSummaryDefinition], [remoteAdapter, localAdapter]);
  const result = await resolver.execute(invocation());
  assert.equal(result.metadata.adapterId, localAdapter.descriptor.adapterId);
});

test("resolver rejects consent-required capabilities without explicit consent", async () => {
  const consentDefinition = { ...textSummaryDefinition, consentRequired: true };
  const resolver = new CapabilityResolver([consentDefinition], [new DeterministicTextSummaryAdapter()]);
  await assert.rejects(
    resolver.execute(invocation({ authorization: { ...allowed, consentGranted: false } })),
    (error: unknown) => error instanceof CapabilityError && error.code === "consent_required",
  );
});

test("resolver returns normalized network and remote-processing policy failures", async () => {
  const localAdapter = new DeterministicTextSummaryAdapter();
  const remoteAdapter = {
    descriptor: {
      ...localAdapter.descriptor,
      adapterId: "test.remote.only",
      implementationKind: "ai" as const,
      locality: "remote" as const,
      networkRequired: true,
    },
    async execute() { return { summary: "remote" }; },
  };
  const resolver = new CapabilityResolver([textSummaryDefinition], [remoteAdapter]);
  await assert.rejects(
    resolver.execute(invocation({ profile: { offlineOnly: false } })),
    (error: unknown) => error instanceof CapabilityError && error.code === "network_not_authorized",
  );
  await assert.rejects(
    resolver.execute(invocation({ profile: { offlineOnly: false }, authorization: { ...allowed, networkAllowed: true } })),
    (error: unknown) => error instanceof CapabilityError && error.code === "remote_processing_not_authorized",
  );
});

test("resolver rejects invalid adapter output", async () => {
  const localAdapter = new DeterministicTextSummaryAdapter();
  const invalidAdapter = {
    descriptor: { ...localAdapter.descriptor, adapterId: "test.invalid.output", priority: 100 },
    async execute() { return { summary: "" }; },
  };
  const resolver = new CapabilityResolver([textSummaryDefinition], [invalidAdapter]);
  await assert.rejects(
    resolver.execute(invocation()),
    (error: unknown) => error instanceof CapabilityError && error.code === "invalid_output",
  );
});

test("resolver normalizes adapter exceptions without exposing raw details", async () => {
  const localAdapter = new DeterministicTextSummaryAdapter();
  const failingAdapter = {
    descriptor: { ...localAdapter.descriptor, adapterId: "test.failing.adapter", priority: 100 },
    async execute() { throw new Error("sensitive provider response and credential material"); },
  };
  const resolver = new CapabilityResolver([textSummaryDefinition], [failingAdapter]);
  await assert.rejects(
    resolver.execute(invocation()),
    (error: unknown) => error instanceof CapabilityError &&
      error.code === "execution_failed" &&
      error.message === "The selected implementation failed." &&
      !("cause" in error),
  );
});

test("resolver rejects pre-cancelled invocations", async () => {
  const controller = new AbortController();
  controller.abort();
  const resolver = new CapabilityResolver([textSummaryDefinition], [new DeterministicTextSummaryAdapter()]);
  await assert.rejects(
    resolver.execute(invocation({ signal: controller.signal })),
    (error: unknown) => error instanceof CapabilityError && error.code === "execution_cancelled",
  );
});

test("resolver snapshots adapter policy metadata at registration", async () => {
  const localAdapter = new DeterministicTextSummaryAdapter();
  const mutableDescriptor = JSON.parse(JSON.stringify(localAdapter.descriptor));
  const mutableAdapter = {
    descriptor: mutableDescriptor,
    execute: localAdapter.execute.bind(localAdapter),
  };
  const resolver = new CapabilityResolver([textSummaryDefinition], [mutableAdapter]);

  Object.assign(mutableDescriptor, {
    locality: "remote",
    networkRequired: true,
    enabled: false,
    priority: 1000,
  });

  const result = await resolver.execute(invocation());
  assert.equal(result.metadata.adapterId, localAdapter.descriptor.adapterId);
});

test("resolver rejects duplicate adapter identifiers at registration", () => {
  const adapter = new DeterministicTextSummaryAdapter();
  assert.throws(
    () => new CapabilityResolver([textSummaryDefinition], [adapter, adapter]),
    /Duplicate adapter ID/u,
  );
});

test("resolver rejects malformed adapter descriptors at registration", () => {
  const adapter = new DeterministicTextSummaryAdapter();
  const malformed = {
    descriptor: { ...adapter.descriptor, priority: Number.NaN },
    execute: adapter.execute.bind(adapter),
  };
  assert.throws(
    () => new CapabilityResolver([textSummaryDefinition], [malformed]),
    /Invalid adapter descriptor/u,
  );
});
