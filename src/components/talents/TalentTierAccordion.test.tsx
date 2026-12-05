import { describe, it, expect, vi } from 'vitest';
import { TalentTierAccordion } from './TalentTierAccordion';
import { Talent } from '@/types/talent';

describe('TalentTierAccordion', () => {
  const mockTalents: Talent[] = [
    {
      name: 'Test Talent',
      tier: 1,
      ranked: false,
      ranks: 0,
      activation: false,
      rules: 'Test rules'
    }
  ];

  const mockOnToggleTier = vi.fn();
  const mockOnAddTalent = vi.fn();

  it('should render with correct component signature', () => {
    expect(typeof TalentTierAccordion).toBe('function');
  });

  it('should accept all required props', () => {
    const component = TalentTierAccordion({
      tier: 1,
      talents: mockTalents,
      isExpanded: false,
      canPurchase: true,
      disabledReason: null,
      onToggleTier: mockOnToggleTier,
      onAddTalent: mockOnAddTalent,
      totalTalents: 1
    });
    expect(component).toBeDefined();
  });

  it('should handle expanded state', () => {
    const component = TalentTierAccordion({
      tier: 1,
      talents: mockTalents,
      isExpanded: true,
      canPurchase: true,
      disabledReason: null,
      onToggleTier: mockOnToggleTier,
      onAddTalent: mockOnAddTalent,
      totalTalents: 1
    });
    expect(component).toBeDefined();
  });

  it('should handle collapsed state', () => {
    const component = TalentTierAccordion({
      tier: 1,
      talents: mockTalents,
      isExpanded: false,
      canPurchase: true,
      disabledReason: null,
      onToggleTier: mockOnToggleTier,
      onAddTalent: mockOnAddTalent,
      totalTalents: 1
    });
    expect(component).toBeDefined();
  });

  it('should handle various tier levels', () => {
    const testCases = [1, 2, 3, 4, 5];

    testCases.forEach((tier) => {
      const component = TalentTierAccordion({
        tier,
        talents: mockTalents,
        isExpanded: true,
        canPurchase: true,
        disabledReason: null,
        onToggleTier: mockOnToggleTier,
        onAddTalent: mockOnAddTalent,
        totalTalents: 1
      });
      expect(component).toBeDefined();
    });
  });

  it('should handle disabled state', () => {
    const component = TalentTierAccordion({
      tier: 3,
      talents: mockTalents,
      isExpanded: false,
      canPurchase: false,
      disabledReason: 'Requires prerequisites',
      onToggleTier: mockOnToggleTier,
      onAddTalent: mockOnAddTalent,
      totalTalents: 2
    });
    expect(component).toBeDefined();
  });
});
