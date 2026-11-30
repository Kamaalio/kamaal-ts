import { expectTypeOf } from 'vitest';

import { arrays, asserts, maths, objects } from './index';

describe('utility input compatibility', () => {
  it('accepts readonly arrays and returns new arrays for transformations', () => {
    const input: readonly number[] = Object.freeze([1, 2, 2, 3]);

    expect(arrays.appended(input, 4)).toEqual([1, 2, 2, 3, 4]);
    expect(arrays.prepended(input, 0)).toEqual([0, 1, 2, 2, 3]);
    expect(arrays.chunked(input, 2)).toEqual([
      [1, 2],
      [2, 3],
    ]);
    expect(
      arrays.compactMap(input, (value) => (value === 2 ? null : value * 2))
    ).toEqual([2, 6]);
    expect(arrays.zip(input, ['a', 'b'] as const)).toEqual([
      [1, 'a'],
      [2, 'b'],
    ]);
    expect(arrays.zip(input, ['a'] as const, true)).toEqual([
      [1, 'a'],
      [2, undefined],
      [2, undefined],
      [3, undefined],
    ]);
    expect(input).toEqual([1, 2, 2, 3]);
  });

  it('keeps the original array readonly when removal leaves it unchanged', () => {
    const input: readonly number[] = Object.freeze([1, 2, 3]);

    expect(arrays.removed(input, 1)).toEqual([1, 3]);
    expect(arrays.removed(input, 4)).toBe(input);
    expectTypeOf(arrays.removed(input, 4)).toEqualTypeOf<readonly number[]>();
    expectTypeOf(arrays.removed([1, 2, 3], 4)).toEqualTypeOf<number[]>();
  });

  it('deduplicates iterables and traverses array-like inputs in reverse', () => {
    const order: Array<[number, number]> = [];

    expect(arrays.uniques([1, 2, 1, 3].values())).toEqual([1, 2, 3]);
    arrays.reversedForEach(new Uint8Array([1, 2, 3]), (value, index) => {
      order.push([value, index]);
    });
    expect(order).toEqual([
      [3, 2],
      [2, 1],
      [1, 0],
    ]);
  });

  it('accepts readonly numbers and infers the median of a nonempty tuple', () => {
    const values = [3, 1, 2] as const;

    expect(maths.max(values)).toBe(3);
    expect(maths.min(values)).toBe(1);
    expect(maths.sum(values)).toBe(6);
    expect(maths.median(values)).toBe(2);
    expectTypeOf(maths.median(values)).toEqualTypeOf<number>();
  });

  it('accepts interface inputs, readonly keys, and multi-character delimiters', () => {
    interface Settings {
      readonly profile: { name: string; nickname: string | null };
      readonly enabled: boolean;
    }

    const settings: Settings = {
      profile: { name: 'Ada', nickname: null },
      enabled: true,
    };
    const omitKeys = ['enabled'] as const;

    expect(objects.omit(settings, omitKeys)).toEqual({
      profile: settings.profile,
    });
    expect(objects.flatten(settings)).toEqual({
      'profile.name': 'Ada',
      'profile.nickname': null,
      enabled: true,
    });
    expect(objects.recordGet(settings, 'profile')).toBe(settings.profile);
    expectTypeOf(objects.recordGet(settings, 'profile')).toEqualTypeOf<
      Settings['profile']
    >();
    expect(objects.unflatten({ 'profile::name': 'Ada' }, '::')).toEqual({
      profile: { name: 'Ada' },
    });
  });

  it('narrows a truthy value passed directly to invariant', () => {
    const value = ['ready'].at(0);

    asserts.invariant(value);

    expectTypeOf(value).toEqualTypeOf<string>();
    expect(value).toBe('ready');
  });
});
