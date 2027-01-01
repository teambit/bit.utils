const { expect } = require('chai');

import first from '../../src/array/first';

describe('#first()', () => {
  it('should return `null` when the first element is missing', () => {
    expect(first([])).to.equal(null);
    expect(first(new Array(1))).to.equal(null);
  });

  it('should preserve falsy first elements', () => {
    [false, 0, '', null, undefined, NaN].forEach(value => {
      expect(first([value, 1])).to.deep.equal(value);
    });
  });

  it('should return the first value of the array', () => {
    expect(first([1, 2, 3])).to.equal(1);
  });
});