export function appended<T>(array: readonly T[], newElement: T): T[] {
  return array.concat([newElement]);
}

export default appended;
