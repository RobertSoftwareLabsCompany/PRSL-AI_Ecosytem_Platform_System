import {
  CapabilityAdapter,
  CapabilityDefinition,
  CapabilityError,
  CapabilityFeatures,
  CapabilityInvocation,
  CapabilityResult,
  ImplementationKind,
} from "./contracts.js";

type AnyDefinition = CapabilityDefinition<unknown, unknown>;
type AnyAdapter = CapabilityAdapter<unknown, unknown>;

function supportsFeatures(
  available: CapabilityFeatures,
  required: Partial<CapabilityFeatures> | undefined,
): boolean {
  if (!required) return true;
  for (const [key, value] of Object.entries(required)) {
    if (key === "modalities") {
      const requested = value as readonly string[];
      if (!requested.every((item) => available.modalities.includes(item as never))) return false;
    } else if (value === true && available[key as keyof CapabilityFeatures] !== true) {
      return false;
    } else if (value === false && available[key as keyof CapabilityFeatures] !== false) {
      return false;
    }
  }
  return true;
}

function includesKind(
  allowed: readonly ImplementationKind[] | undefined,
  kind: ImplementationKind,
): boolean {
  return !allowed || allowed.includes(kind);
}

export class CapabilityResolver {
  private readonly definitions = new Map<string, AnyDefinition>();
  private readonly adapters: AnyAdapter[];

  constructor(
    definitions: readonly AnyDefinition[],
    adapters: readonly AnyAdapter[],
  ) {
    for (const definition of definitions) {
      if (this.definitions.has(definition.id)) {
        throw new Error(`Duplicate capability definition: ${definition.id}`);
      }
      this.definitions.set(definition.id, definition);
    }
    this.adapters = [...adapters];
  }

  async execute<TInput, TOutput>(
    invocation: CapabilityInvocation<TInput>,
  ): Promise<CapabilityResult<TOutput>> {
    const definition = this.definitions.get(invocation.capabilityId) as
      | CapabilityDefinition<TInput, TOutput>
      | undefined;

    if (!definition) {
      throw new CapabilityError("capability_not_found", "The requested capability is not registered.");
    }
    if (definition.contractVersion !== invocation.contractVersion) {
      throw new CapabilityError("capability_unsupported", "The requested contract version is not supported.");
    }
    if (!definition.validateInput(invocation.input)) {
      throw new CapabilityError("invalid_input", "The capability input does not satisfy its contract.");
    }

    const authorization = invocation.authorization;
    if (authorization.decision !== "allow" || !authorization.purpose.trim()) {
      throw new CapabilityError("authorization_denied", "The consuming system did not authorize this operation.");
    }
    if (definition.consentRequired && !authorization.consentGranted) {
      throw new CapabilityError("consent_required", "Explicit user consent is required for this capability.");
    }

    const registered = this.adapters.filter((adapter) =>
      adapter.descriptor.capabilityIds.includes(definition.id),
    );
    const compatible = registered.filter((adapter) => {
      const descriptor = adapter.descriptor;
      if (!descriptor.enabled || descriptor.contractVersion !== definition.contractVersion) return false;
      if (!includesKind(invocation.profile.allowedImplementationKinds, descriptor.implementationKind)) return false;
      if (!includesKind(authorization.allowedImplementationKinds, descriptor.implementationKind)) return false;
      if (!supportsFeatures(descriptor.features, invocation.profile.requiredFeatures)) return false;
      if (invocation.signal && !descriptor.features.cancellation) return false;
      if (invocation.profile.offlineOnly && (descriptor.networkRequired || !descriptor.features.offlineExecution)) return false;
      return true;
    });

    if (compatible.length === 0) {
      if (registered.length === 0) {
        throw new CapabilityError("implementation_unavailable", "No implementation is registered for this capability.");
      }
      throw new CapabilityError("feature_unsupported", "No registered implementation satisfies the capability contract.");
    }

    const candidates = compatible
      .filter((adapter) => {
        const descriptor = adapter.descriptor;
        if (descriptor.networkRequired && !authorization.networkAllowed) return false;
        if (descriptor.locality !== "local" && !authorization.remoteProcessingAllowed) return false;
        if (authorization.dataClassification === "restricted" && descriptor.locality !== "local") return false;
        return true;
      })
      .sort((left, right) => right.descriptor.priority - left.descriptor.priority);

    const adapter = candidates[0];
    if (!adapter) {
      if (compatible.some((item) => item.descriptor.networkRequired) && !authorization.networkAllowed) {
        throw new CapabilityError("network_not_authorized", "Network access was not authorized for this operation.");
      }
      if (compatible.some((item) => item.descriptor.locality !== "local") &&
          (!authorization.remoteProcessingAllowed || authorization.dataClassification === "restricted")) {
        throw new CapabilityError("remote_processing_not_authorized", "Remote processing is not authorized for this data and purpose.");
      }
      throw new CapabilityError("feature_unsupported", "No implementation satisfies the execution policy.");
    }

    if (invocation.signal?.aborted) {
      throw new CapabilityError("execution_cancelled", "The operation was cancelled before execution.");
    }

    const startedAt = performance.now();
    let output: unknown;
    try {
      output = await adapter.execute(invocation as CapabilityInvocation<unknown>, {
        requestId: invocation.requestId,
        purpose: authorization.purpose,
        dataClassification: authorization.dataClassification,
        ...(invocation.signal ? { signal: invocation.signal } : {}),
      });
    } catch (error) {
      if (invocation.signal?.aborted) {
        throw new CapabilityError("execution_cancelled", "The operation was cancelled.", { cause: error });
      }
      if (error instanceof CapabilityError) throw error;
      throw new CapabilityError("execution_failed", "The selected implementation failed.", { cause: error });
    }

    if (invocation.signal?.aborted) {
      throw new CapabilityError("execution_cancelled", "The operation was cancelled during execution.");
    }

    if (!definition.validateOutput(output)) {
      throw new CapabilityError("invalid_output", "The implementation returned data outside the capability contract.");
    }

    return {
      output,
      metadata: {
        adapterId: adapter.descriptor.adapterId,
        implementationKind: adapter.descriptor.implementationKind,
        durationMs: Math.max(0, performance.now() - startedAt),
      },
    };
  }
}
