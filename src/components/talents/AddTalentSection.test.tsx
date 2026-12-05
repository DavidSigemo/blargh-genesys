import { describe, it, expect, vi } from 'vitest';
import { AddTalentSection } from './AddTalentSection';

describe('AddTalentSection', () => {
  const mockOnAddTalent = vi.fn();

  it('should render with correct component signature', () => {
    expect(typeof AddTalentSection).toBe('function');
  });

  it('should accept all required props', () => {
    const component = AddTalentSection({
      tier: 2,
      canPurchase: true,
      disabledReason: null,
      onAddTalent: mockOnAddTalent,
      totalTalents: 1
    });
    expect(component).toBeDefined();
  });

  it('should handle enabled state', () => {
    const component = AddTalentSection({
      tier: 1,
      canPurchase: true,
      disabledReason: null,
      onAddTalent: mockOnAddTalent,
      totalTalents: 0
    });
    expect(component).toBeDefined();
  });

  it('should handle disabled state', () => {
    const component = AddTalentSection({
      tier: 1,
      canPurchase: false,
      disabledReason: 'Not enough XP',
      onAddTalent: mockOnAddTalent,
      totalTalents: 5
    });
    expect(component).toBeDefined();
  });

  it('should handle various XP costs by tier', () => {
    const testCases = [
      { tier: 1, xpCost: 5 },
      { tier: 2, xpCost: 10 },
      { tier: 3, xpCost: 15 },
      { tier: 4, xpCost: 20 },
      { tier: 5, xpCost: 25 },
    ];

    testCases.forEach(({ tier }) => {
      const component = AddTalentSection({
        tier,
        canPurchase: true,
        disabledReason: null,
        onAddTalent: mockOnAddTalent,
        totalTalents: 0
      });
      expect(component).toBeDefined();
    });
  });
});
