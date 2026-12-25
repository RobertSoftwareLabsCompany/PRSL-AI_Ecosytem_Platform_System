import assert from "node:assert/strict";
import {
  CapabilityAdapter,
  CapabilityDefinition,
  CapabilityInvocation,
} from "../../../src/architecture/core/contracts.js";

export async function assertAdapterConformance<TInput, TOutput>(
  adapter: CapabilityAdapter<TInput, TOutput>,
  definition: CapabilityDefinition<TInput, TOutput>,
  invocation: CapabilityInvocation<TInput>,
): Promise<void> {
  assert.ok(adapter.descriptor.adapterId.length > 0);
  assert.ok(adapter.descriptor.capabilityIds.includes(definition.id));
  assert.equal(adapter.descriptor.contractVersion, definition.contractVersion);
  assert.ok(adapter.descriptor.enabled);
  assert.ok(Number.isFinite(adapter.descriptor.priority));
  assert.equal(definition.validateInput(invocation.input), true);

  const output = await adapter.execute(invocation, {
    requestId: invocation.requestId,
    purpose: invocation.authorization.purpose,
    dataClassification: invocation.authorization.dataClassification,
    ...(invocation.signal ? { signal: invocation.signal } : {}),
  });

  assert.equal(definition.validateOutput(output), true);
}
