import test from "node:test";
import {
  AdapterDescriptor,
  CapabilityAdapter,
  CapabilityInvocation,
} from "../../src/architecture/core/contracts.js";
import {
  TextSummaryInput,
  TextSummaryOutput,
  textSummaryDefinition,
} from "../../src/architecture/adapters/deterministic-text-summary.js";
import { assertAdapterConformance } from "./helpers/adapter-conformance.js";

const aiTestDescriptor: AdapterDescriptor = {
  adapterId: "test.ai.text-summary",
  capabilityIds: [textSummaryDefinition.id],
  contractVersion: textSummaryDefinition.contractVersion,
  implementationKind: "ai",
  features: {
    modalities: ["text"],
    streaming: false,
    structuredOutput: true,
    cancellation: true,
    toolInvocation: false,
    offlineExecution: true,
  },
  priority: 5,
  networkRequired: false,
  locality: "local",
  enabled: true,
};

class DeterministicAiTestDouble implements CapabilityAdapter<TextSummaryInput, TextSummaryOutput> {
  readonly descriptor = aiTestDescriptor;

  async execute(
    invocation: CapabilityInvocation<TextSummaryInput>,
  ): Promise<TextSummaryOutput> {
    if (invocation.signal?.aborted) throw new Error("Execution cancelled.");
    return { summary: invocation.input.text.trim().split(/(?<=[.!?])\s+/u)[0] ?? "" };
  }
}

const request: CapabilityInvocation<TextSummaryInput> = {
  requestId: "ai-conformance-1",
  capabilityId: textSummaryDefinition.id,
  contractVersion: textSummaryDefinition.contractVersion,
  input: { text: "A normalized capability contract. A second sentence." },
  profile: { offlineOnly: true },
  authorization: {
    decision: "allow",
    purpose: "adapter conformance test",
    consentGranted: true,
    dataClassification: "internal",
    networkAllowed: false,
    remoteProcessingAllowed: false,
  },
};

test("AI implementation conforms to the same system-owned capability contract", async () => {
  await assertAdapterConformance(
    new DeterministicAiTestDouble(),
    textSummaryDefinition,
    request,
  );
});

test("AI adapter descriptor does not expose model or vendor identity", () => {
  const descriptor = JSON.stringify(aiTestDescriptor).toLowerCase();
  for (const forbidden of ["modelid", "modelname", "providerid", "apikey", "secretvalue"]) {
    if (descriptor.includes(forbidden)) throw new Error(`Descriptor leaks a prohibited field: ${forbidden}`);
  }
  if (aiTestDescriptor.implementationKind !== "ai") throw new Error("Expected an AI implementation descriptor.");
});
