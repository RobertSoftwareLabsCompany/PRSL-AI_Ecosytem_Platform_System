export type ImplementationKind = "deterministic" | "non-ai" | "ai" | "hybrid";
export type DataClassification = "public" | "internal" | "confidential" | "restricted";
export type Modality = "text" | "image" | "audio" | "video" | "structured-data" | "other";

export interface CapabilityFeatures {
  readonly modalities: readonly Modality[];
  readonly streaming: boolean;
  readonly structuredOutput: boolean;
  readonly cancellation: boolean;
  readonly toolInvocation: boolean;
  readonly offlineExecution: boolean;
}

export interface CapabilityDefinition<TInput, TOutput> {
  readonly id: string;
  readonly contractVersion: string;
  readonly consentRequired: boolean;
  readonly validateInput: (value: unknown) => value is TInput;
  readonly validateOutput: (value: unknown) => value is TOutput;
}

export interface ExecutionProfile {
  readonly requiredFeatures?: Partial<CapabilityFeatures>;
  readonly offlineOnly?: boolean;
  readonly allowedImplementationKinds?: readonly ImplementationKind[];
  readonly maxLatencyMs?: number;
}

export interface AuthorizationContext {
  readonly decision: "allow" | "deny";
  readonly purpose: string;
  readonly consentGranted: boolean;
  readonly dataClassification: DataClassification;
  readonly networkAllowed: boolean;
  readonly remoteProcessingAllowed: boolean;
  readonly allowedImplementationKinds?: readonly ImplementationKind[];
}

export interface CapabilityInvocation<TInput> {
  readonly requestId: string;
  readonly capabilityId: string;
  readonly contractVersion: string;
  readonly input: TInput;
  readonly profile: ExecutionProfile;
  readonly authorization: AuthorizationContext;
  readonly signal?: AbortSignal;
}

export interface AdapterDescriptor {
  readonly adapterId: string;
  readonly capabilityIds: readonly string[];
  readonly contractVersion: string;
  readonly implementationKind: ImplementationKind;
  readonly features: CapabilityFeatures;
  readonly priority: number;
  readonly networkRequired: boolean;
  readonly locality: "local" | "remote" | "hybrid";
  readonly enabled: boolean;
}

export interface AdapterExecutionContext {
  readonly requestId: string;
  readonly purpose: string;
  readonly dataClassification: DataClassification;
  readonly signal?: AbortSignal;
}

export interface CapabilityExecutionMetadata {
  readonly adapterId: string;
  readonly implementationKind: ImplementationKind;
  readonly durationMs: number;
}

export interface CapabilityResult<TOutput> {
  readonly output: TOutput;
  readonly metadata: CapabilityExecutionMetadata;
}

export type CapabilityFailureCode =
  | "authorization_denied"
  | "consent_required"
  | "invalid_input"
  | "invalid_output"
  | "capability_not_found"
  | "implementation_unavailable"
  | "capability_unsupported"
  | "feature_unsupported"
  | "network_not_authorized"
  | "remote_processing_not_authorized"
  | "execution_cancelled"
  | "execution_timeout"
  | "execution_failed";

export class CapabilityError extends Error {
  constructor(
    readonly code: CapabilityFailureCode,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "CapabilityError";
  }
}

export interface CapabilityAdapter<TInput, TOutput> {
  readonly descriptor: AdapterDescriptor;
  execute(
    invocation: CapabilityInvocation<TInput>,
    context: AdapterExecutionContext,
  ): Promise<TOutput>;
}
