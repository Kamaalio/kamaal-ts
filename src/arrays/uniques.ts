export function uniques<TargetElement>(
  values: Iterable<TargetElement>
): TargetElement[] {
  return Array.from(new Set(values));
}

export default uniques;
