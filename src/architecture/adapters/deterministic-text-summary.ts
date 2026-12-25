import {
  AdapterExecutionContext,
  AdapterDescriptor,
  CapabilityAdapter,
  CapabilityInvocation,
} from "../core/contracts.js";

export interface TextSummaryInput {
  readonly text: string;
}

export interface TextSummaryOutput {
  readonly summary: string;
}

export const textSummaryDefinition = {
  id: "text.summarization",
  contractVersion: "1.0.0",
  consentRequired: false,
  validateInput(value: unknown): value is TextSummaryInput {
    return typeof value === "object" && value !== null &&
      "text" in value && typeof value.text === "string" && value.text.trim().length > 0;
  },
  validateOutput(value: unknown): value is TextSummaryOutput {
    return typeof value === "object" && value !== null &&
      "summary" in value && typeof value.summary === "string" && value.summary.length > 0;
  },
} as const;

export const deterministicSummaryDescriptor: AdapterDescriptor = {
  adapterId: "rsl.deterministic.text-summary",
  capabilityIds: [textSummaryDefinition.id],
  contractVersion: textSummaryDefinition.contractVersion,
  implementationKind: "deterministic",
  features: {
    modalities: ["text"],
    streaming: false,
    structuredOutput: true,
    cancellation: true,
    toolInvocation: false,
    offlineExecution: true,
  },
  priority: 10,
  networkRequired: false,
  locality: "local",
  enabled: true,
};

export class DeterministicTextSummaryAdapter
implements CapabilityAdapter<TextSummaryInput, TextSummaryOutput> {
  readonly descriptor = deterministicSummaryDescriptor;

  async execute(
    invocation: CapabilityInvocation<TextSummaryInput>,
    _context: AdapterExecutionContext,
  ): Promise<TextSummaryOutput> {
    if (invocation.signal?.aborted) {
      throw new Error("Execution cancelled.");
    }
    const firstSentence = invocation.input.text.trim().split(/(?<=[.!?])\s+/u)[0] ?? "";
    return { summary: firstSentence.slice(0, 240) };
  }
}
