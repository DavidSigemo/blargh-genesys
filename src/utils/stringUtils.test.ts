import { describe, it, expect } from 'vitest';
import { capitalizeFirst, substring } from './stringUtils';

describe('stringUtils', () => {
  describe('capitalizeFirst', () => {
    it('should capitalize the first letter', () => {
      expect(capitalizeFirst('hello')).toBe('Hello');
    });

    it('should handle single character strings', () => {
      expect(capitalizeFirst('a')).toBe('A');
    });

    it('should handle already capitalized strings', () => {
      expect(capitalizeFirst('Hello')).toBe('Hello');
    });

    it('should handle empty strings', () => {
      expect(capitalizeFirst('')).toBe('');
    });

    it('should preserve the rest of the string', () => {
      expect(capitalizeFirst('hELLO')).toBe('HELLO');
    });
  });

  describe('substring', () => {
    it('should extract substring between indices', () => {
      expect(substring('hello', 0, 3)).toBe('hel');
    });

    it('should handle start of string', () => {
      expect(substring('brawn', 0, 3)).toBe('bra');
    });

    it('should handle substring from middle', () => {
      expect(substring('intellect', 2, 5)).toBe('tel');
    });

    it('should handle substring to end', () => {
      expect(substring('test', 1, 4)).toBe('est');
    });

    it('should handle single character', () => {
      expect(substring('a', 0, 1)).toBe('a');
    });

    it('should handle indices that exceed string length', () => {
      expect(substring('hi', 0, 10)).toBe('hi');
    });
  });
});
