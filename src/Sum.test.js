import { Sum } from "./Sum";
import { describe, it, expect } from 'vitest';

describe('sum function', () => {
  it('add numbers correctly', () => {
    expect(Sum(1, 2)).toBe(3);
  });
});