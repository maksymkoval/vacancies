import { describe, expect, it } from 'vitest';
import { getPageItems } from './pagination';

describe('getPageItems', () => {
  it('lists every page when they fit', () => {
    expect(getPageItems(1, 4)).toEqual([1, 2, 3, 4]);
  });
  it('collapses the tail near the start', () => {
    expect(getPageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'gap', 20]);
  });
  it('collapses both sides in the middle', () => {
    expect(getPageItems(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20]);
  });
  it('collapses the head near the end', () => {
    expect(getPageItems(20, 20)).toEqual([1, 'gap', 16, 17, 18, 19, 20]);
  });
});
