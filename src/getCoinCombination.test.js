'use strict';

describe('getCoinCombination', () => {
  const { getCoinCombination } = require('./getCoinCombination');

  it(`should be declared`, () => {
    expect(getCoinCombination).toBeInstanceOf(Function);
  });

  it(`should return an array of length 4`, () => {
    const result = getCoinCombination(0);

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(4);
  });

  it(`should return the correct coin combination for 0 cents`, () => {
    const result = getCoinCombination(0);

    expect(result).toEqual([0, 0, 0, 0]);
  });

  it('should return pennies for 1 to 4 cents', () => {
    expect(getCoinCombination(1)).toEqual([1, 0, 0, 0]);
    expect(getCoinCombination(2)).toEqual([2, 0, 0, 0]);
    expect(getCoinCombination(3)).toEqual([3, 0, 0, 0]);
    expect(getCoinCombination(4)).toEqual([4, 0, 0, 0]);
  });

  it('should combine pennies and nickels properly', () => {
    expect(getCoinCombination(5)).toEqual([0, 1, 0, 0]);
    expect(getCoinCombination(6)).toEqual([1, 1, 0, 0]);
    expect(getCoinCombination(7)).toEqual([2, 1, 0, 0]);
    expect(getCoinCombination(8)).toEqual([3, 1, 0, 0]);
    expect(getCoinCombination(9)).toEqual([4, 1, 0, 0]);
  });

  it('should combine dimes, nickels, and pennies properly', () => {
    expect(getCoinCombination(10)).toEqual([0, 0, 1, 0]);
    expect(getCoinCombination(11)).toEqual([1, 0, 1, 0]);
    expect(getCoinCombination(12)).toEqual([2, 0, 1, 0]);
    expect(getCoinCombination(13)).toEqual([3, 0, 1, 0]);
    expect(getCoinCombination(14)).toEqual([4, 0, 1, 0]);
  });

  it('should use quarters for 25 cents and larger amounts', () => {
    expect(getCoinCombination(25)).toEqual([0, 0, 0, 1]);
    expect(getCoinCombination(26)).toEqual([1, 0, 0, 1]);
    expect(getCoinCombination(27)).toEqual([2, 0, 0, 1]);
    expect(getCoinCombination(28)).toEqual([3, 0, 0, 1]);
    expect(getCoinCombination(29)).toEqual([4, 0, 0, 1]);
  });

  it('should handle larger amounts and multiple coins', () => {
    expect(getCoinCombination(17)).toEqual([2, 1, 1, 0]);
    expect(getCoinCombination(41)).toEqual([1, 1, 1, 1]);
    expect(getCoinCombination(50)).toEqual([0, 0, 0, 2]);
    expect(getCoinCombination(99)).toEqual([4, 0, 2, 3]);
  });
});
