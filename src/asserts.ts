export function invariant<Assertion>(
  assertion: Assertion,
  message?: string
): asserts assertion {
  if (!assertion) throw new Error(message ?? 'Assertion failed');
}
