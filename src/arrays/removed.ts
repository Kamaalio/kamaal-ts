export function removed<T>(array: T[], index: number): T[];
export function removed<T>(array: readonly T[], index: number): readonly T[];
export function removed<T>(array: readonly T[], index: number): readonly T[] {
  if (index < array.length) {
    const newArray = [...array];
    newArray.splice(index, 1);

    return newArray;
  }

  return array;
}

export default removed;
