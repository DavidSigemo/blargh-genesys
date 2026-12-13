import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TalentItem } from './TalentItem';
import { Talent } from '@/types/talent';

describe('TalentItem', () => {
  const mockTalent: Talent = {
    name: 'Test Talent',
    tier: 1,
    ranked: true,
    ranks: 2,
    activation: false,
    rules: 'This is a test talent'
  };

  it('renders talent name, ranked status, and rules', () => {
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    render(
      <TalentItem
        talent={mockTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    expect(screen.getByText('Test Talent')).toBeDefined();
    expect(screen.getByText('Ranked x2')).toBeDefined();
    expect(screen.getByText('This is a test talent')).toBeDefined();
  });

  it('shows edit and delete buttons', () => {
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    render(
      <TalentItem
        talent={mockTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    expect(screen.getByTitle('Edit talent')).toBeDefined();
    expect(screen.getByTitle('Delete talent')).toBeDefined();
  });

  it('opens edit dialog when edit button is clicked', async () => {
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();
    const user = userEvent.setup();

    render(
      <TalentItem
        talent={mockTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    const editBtn = screen.getByTitle('Edit talent');
    await user.click(editBtn);

    expect(screen.getByText('Edit Talent')).toBeDefined();
  });

  it('shows active status when activation is true', () => {
    const activeTalent: Talent = { ...mockTalent, activation: true };
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    render(
      <TalentItem
        talent={activeTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    expect(screen.getByText('Active')).toBeDefined();
  });

  it('does not show ranked status when ranked is false', () => {
    const nonRankedTalent: Talent = { ...mockTalent, ranked: false, ranks: 0 };
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    render(
      <TalentItem
        talent={nonRankedTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    expect(screen.queryByText(/Ranked/)).toBeNull();
  });

  it('calls onDeleteTalent when delete is confirmed', async () => {
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();
    const user = userEvent.setup();

    // Mock window.confirm
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <TalentItem
        talent={mockTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    const deleteBtn = screen.getByTitle('Delete talent');
    await user.click(deleteBtn);

    expect(onDeleteTalent).toHaveBeenCalledWith();
  });

  it('does not call onDeleteTalent when delete is cancelled', async () => {
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();
    const user = userEvent.setup();

    // Mock window.confirm to return false
    vi.spyOn(window, 'confirm').mockReturnValue(false);

    render(
      <TalentItem
        talent={mockTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    const deleteBtn = screen.getByTitle('Delete talent');
    await user.click(deleteBtn);

    expect(onDeleteTalent).not.toHaveBeenCalled();
  });

  it('handles various talent configurations', () => {
    const testCases = [
      { name: 'Talent 1', tier: 1, ranked: true, ranks: 1, activation: false, rules: 'Test 1' },
      { name: 'Talent 2', tier: 2, ranked: false, ranks: 0, activation: true, rules: 'Test 2' },
      { name: 'Talent 3', tier: 5, ranked: true, ranks: 5, activation: true, rules: 'Test 3' },
    ];

    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    testCases.forEach((talent, index) => {
      const { unmount } = render(
        <TalentItem
          talent={talent as Talent}
          talentIndex={index}
          onUpdateField={onUpdateField}
          onDeleteTalent={onDeleteTalent}
        />
      );
      expect(screen.getByText(talent.name)).toBeDefined();
      unmount();
    });
  });

  it('does not show rules if they are empty', () => {
    const noRulesTalent: Talent = { ...mockTalent, rules: '' };
    const onUpdateField = vi.fn();
    const onDeleteTalent = vi.fn();

    render(
      <TalentItem
        talent={noRulesTalent}
        talentIndex={0}
        onUpdateField={onUpdateField}
        onDeleteTalent={onDeleteTalent}
      />
    );

    // The paragraph should not be rendered if rules is empty
    expect(screen.queryByText('This is a test talent')).toBeNull();
  });
});
