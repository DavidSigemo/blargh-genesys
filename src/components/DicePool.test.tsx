import { describe, it, expect } from 'vitest';
import { DicePool } from './DicePool';

describe('DicePool', () => {
  it('should have correct component signature', () => {
    // Just verify the component exists and is callable
    expect(typeof DicePool).toBe('function');
  });

  it('should accept proficiencyDice and abilityDice props', () => {
    // Test that the component can be instantiated with props
    const component = DicePool({ proficiencyDice: 2, abilityDice: 1 });
    expect(component).toBeDefined();
  });

  it('should handle zero dice', () => {
    const component = DicePool({ proficiencyDice: 0, abilityDice: 0 });
    expect(component).toBeDefined();
  });

  it('should render with various dice combinations', () => {
    const testCases = [
      { prof: 1, ability: 1 },
      { prof: 2, ability: 0 },
      { prof: 0, ability: 3 },
      { prof: 5, ability: 5 },
    ];

    testCases.forEach(({ prof, ability }) => {
      const component = DicePool({ proficiencyDice: prof, abilityDice: ability });
      expect(component).toBeDefined();
    });
  });
});

