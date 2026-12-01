import { describe, it, expect } from 'vitest';
import { calculateDicePools } from './diceCalculator';

describe('diceCalculator', () => {
  describe('calculateDicePools', () => {
    it('should calculate dice pools correctly when characteristic >= rank', () => {
      const skills = {
        general: {
          athletics: {
            name: 'Athletics',
            characteristic: 'brawn',
            rank: 2,
          },
        },
      };

      const characteristics = {
        brawn: 3,
        agility: 2,
        intellect: 2,
        cunning: 2,
        willpower: 2,
        presence: 2,
      };

      const result = calculateDicePools(skills, characteristics);

      expect(result.general.athletics).toEqual({
        name: 'Athletics',
        characteristic: 'brawn',
        rank: 2,
        charValue: 3,
        totalDice: 3,
        proficiencyDice: 2,
        abilityDice: 1,
      });
    });

    it('should calculate dice pools correctly when rank > characteristic', () => {
      const skills = {
        general: {
          computers: {
            name: 'Computers',
            characteristic: 'intellect',
            rank: 4,
          },
        },
      };

      const characteristics = {
        brawn: 2,
        agility: 2,
        intellect: 2,
        cunning: 2,
        willpower: 2,
        presence: 2,
      };

      const result = calculateDicePools(skills, characteristics);

      expect(result.general.computers).toEqual({
        name: 'Computers',
        characteristic: 'intellect',
        rank: 4,
        charValue: 2,
        totalDice: 4,
        proficiencyDice: 2,
        abilityDice: 2,
      });
    });

    it('should skip null/deleted skills', () => {
      const skills = {
        general: {
          athletics: {
            name: 'Athletics',
            characteristic: 'brawn',
            rank: 1,
          },
          deleted: null,
        },
      };

      const characteristics = {
        brawn: 2,
        agility: 2,
        intellect: 2,
        cunning: 2,
        willpower: 2,
        presence: 2,
      };

      const result = calculateDicePools(skills, characteristics);

      expect(result.general.deleted).toBeUndefined();
      expect(result.general.athletics).toBeDefined();
      expect(Object.keys(result.general)).toHaveLength(1);
    });

    it('should handle multiple skill categories', () => {
      const skills = {
        general: {
          athletics: {
            name: 'Athletics',
            characteristic: 'brawn',
            rank: 2,
          },
        },
        magic: {
          arcana: {
            name: 'Arcana',
            characteristic: 'intellect',
            rank: 1,
          },
        },
      };

      const characteristics = {
        brawn: 3,
        agility: 2,
        intellect: 3,
        cunning: 2,
        willpower: 2,
        presence: 2,
      };

      const result = calculateDicePools(skills, characteristics);

      expect(Object.keys(result)).toContain('general');
      expect(Object.keys(result)).toContain('magic');
      expect(result.general.athletics).toBeDefined();
      expect(result.magic.arcana).toBeDefined();
    });

    it('should use characteristic value of 0 for missing characteristic', () => {
      const skills = {
        general: {
          athletics: {
            name: 'Athletics',
            characteristic: 'brawn',
            rank: 2,
          },
        },
      };

      const characteristics = {
        agility: 2,
        intellect: 2,
        cunning: 2,
        willpower: 2,
        presence: 2,
      };

      const result = calculateDicePools(skills, characteristics);

      expect(result.general.athletics.charValue).toBe(0);
      expect(result.general.athletics.totalDice).toBe(2);
      expect(result.general.athletics.proficiencyDice).toBe(0);
      expect(result.general.athletics.abilityDice).toBe(2);
    });
  });
});
