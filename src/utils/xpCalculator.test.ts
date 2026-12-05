import { describe, it, expect } from 'vitest';
import { calculateTalentCost, calculateSpentXp } from './xpCalculator';
import { Talent } from '@/types/talent';

describe('xpCalculator - Talent functions', () => {
  describe('calculateTalentCost', () => {
    it('calculates cost for non-ranked talent', () => {
      const talent: Talent = {
        name: 'Test Talent',
        tier: 2,
        ranked: false,
        ranks: 0,
        activation: false,
        rules: 'Test'
      };

      expect(calculateTalentCost(talent)).toBe(10); // 5 * 2
    });

    it('calculates cost for ranked talent with multiple ranks', () => {
      const talent: Talent = {
        name: 'Ranked Talent',
        tier: 2,
        ranked: true,
        ranks: 3,
        activation: false,
        rules: 'Test'
      };

      expect(calculateTalentCost(talent)).toBe(30); // 5 * 2 * 3
    });

    it('calculates cost for tier 1 talent', () => {
      const talent: Talent = {
        name: 'Tier 1 Talent',
        tier: 1,
        ranked: false,
        ranks: 0,
        activation: false,
        rules: 'Test'
      };

      expect(calculateTalentCost(talent)).toBe(5); // 5 * 1
    });

    it('calculates cost for high tier ranked talent', () => {
      const talent: Talent = {
        name: 'High Tier Talent',
        tier: 5,
        ranked: true,
        ranks: 2,
        activation: false,
        rules: 'Test'
      };

      expect(calculateTalentCost(talent)).toBe(50); // 5 * 5 * 2
    });
  });

  describe('calculateSpentXp - with talents', () => {
    it('includes ranked talents in spent XP calculation', () => {
      const talents: Talent[] = [
        {
          name: 'Talent 1',
          tier: 2,
          ranked: true,
          ranks: 2,
          activation: false,
          rules: 'Test'
        }
      ];

      const spent = calculateSpentXp({}, {}, talents);
      expect(spent).toBe(20); // 5 * 2 * 2
    });

    it('includes non-ranked talents in spent XP calculation', () => {
      const talents: Talent[] = [
        {
          name: 'Talent 1',
          tier: 1,
          ranked: false,
          ranks: 0,
          activation: false,
          rules: 'Test'
        },
        {
          name: 'Talent 2',
          tier: 3,
          ranked: false,
          ranks: 0,
          activation: false,
          rules: 'Test'
        }
      ];

      const spent = calculateSpentXp({}, {}, talents);
      expect(spent).toBe(20); // (5 * 1) + (5 * 3)
    });

    it('includes mixed talents in spent XP calculation', () => {
      const talents: Talent[] = [
        {
          name: 'Ranked Talent',
          tier: 2,
          ranked: true,
          ranks: 3,
          activation: false,
          rules: 'Test'
        },
        {
          name: 'Non-ranked Talent',
          tier: 1,
          ranked: false,
          ranks: 0,
          activation: false,
          rules: 'Test'
        }
      ];

      const spent = calculateSpentXp({}, {}, talents);
      expect(spent).toBe(35); // (5 * 2 * 3) + (5 * 1)
    });
  });
});
