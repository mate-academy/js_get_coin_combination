'use strict';

describe('getCoinCombination', () => {
  const { getCoinCombination } = require('./getCoinCombination');

  it(`should be declared`, () => {
    expect(getCoinCombination).toBeInstanceOf(Function);
  });

  it('if zero', () => {
    expect(getCoinCombination(0)).toEqual([0, 0, 0, 0]);
  });

  it('penny', () => {
    expect(getCoinCombination(1)).toEqual([1, 0, 0, 0]);
  });

  it('nickel', () => {
    expect(getCoinCombination(6)).toEqual([1, 1, 0, 0]);
  });

  it('dimer', () => {
    expect(getCoinCombination(17)).toEqual([2, 1, 1, 0]);
  });

  it('quarter #1', () => {
    expect(getCoinCombination(50)).toEqual([0, 0, 0, 2]);
  });

  it('quarter #2', () => {
    expect(getCoinCombination(100)).toEqual([0, 0, 0, 4]);
  });
});
