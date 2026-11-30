function _flatten<Result extends Record<string, unknown>>(
  obj: object,
  recursiveContext?: { parentKey: string; result: Result }
): Result {
  const initialResult = recursiveContext?.result ?? ({} as unknown as Result);
  const parentKey = recursiveContext?.parentKey;

  return Object.entries(obj).reduce<Result>((acc, [key, value]) => {
    const newKey = parentKey != null ? `${parentKey}.${key}` : key;
    if (value === null || typeof value !== 'object')
      return { ...acc, [newKey]: value };
    if (Array.isArray(value)) return { ...acc, [newKey]: value };

    return _flatten(value, {
      parentKey: newKey,
      result: acc,
    });
  }, initialResult);
}

export function flatten<Result extends Record<string, unknown>>(
  obj: object
): Result {
  return _flatten(obj);
}

export default flatten;
