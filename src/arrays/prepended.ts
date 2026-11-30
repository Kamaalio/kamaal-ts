export function prepended<T>(array: readonly T[], newElement: T): T[] {
  return [newElement].concat(array);
}

export default prepended;
