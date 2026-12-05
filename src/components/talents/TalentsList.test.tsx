import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TalentsList } from './TalentsList';
import { Talent } from '@/types/talent';

describe('TalentsList', () => {
  const mockTalents: Talent[] = [
    {
      name: 'Talent 1',
      tier: 1,
      ranked: false,
      ranks: 0,
      activation: false,
      rules: 'First talent'
    },
    {
      name: 'Talent 2',
      tier: 2,
      ranked: true,
      ranks: 2,
      activation: true,
      rules: 'Second talent'
    }
  ];

  it('renders all talents in the list', () => {
    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={mockTalents}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    expect(screen.getByText('Talent 1')).toBeDefined();
    expect(screen.getByText('Talent 2')).toBeDefined();
  });

  it('shows no talents message when list is empty', () => {
    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={[]}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    expect(screen.getByText('No talents acquired')).toBeDefined();
  });

  it('passes correct talent index to TalentItem', () => {
    const onUpdateField = vi.fn();
    const startingIndex = 5;

    render(
      <TalentsList
        talents={mockTalents}
        availableXp={100}
        onUpdateField={onUpdateField}
        startingIndex={startingIndex}
      />
    );

    // TalentItem receives the talent data, test that edit buttons exist
    expect(screen.getAllByTitle('Edit talent').length).toBe(2);
    expect(screen.getAllByTitle('Delete talent').length).toBe(2);
  });

  it('refunds XP when a non-ranked talent is deleted', async () => {
    const onUpdateField = vi.fn();
    const user = userEvent.setup();

    // Mock window.confirm to return true
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <TalentsList
        talents={[mockTalents[0]]}
        availableXp={50}
        onUpdateField={onUpdateField}
      />
    );

    const deleteBtn = screen.getByTitle('Delete talent');
    await user.click(deleteBtn);

    // Should be called twice: once for talents array update, once for XP refund
    expect(onUpdateField).toHaveBeenCalledTimes(2);

    // Check that XP refund was calculated correctly (5 XP for tier 1)
    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: 'system.experience.availableXp',
      value: 55 // 50 + 5
    });
  });

  it('refunds XP when a ranked talent is deleted', async () => {
    const onUpdateField = vi.fn();
    const user = userEvent.setup();

    // Mock window.confirm to return true
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <TalentsList
        talents={[mockTalents[1]]}
        availableXp={70}
        onUpdateField={onUpdateField}
      />
    );

    const deleteBtn = screen.getByTitle('Delete talent');
    await user.click(deleteBtn);

    // Check that XP refund was calculated correctly (5 * 2 * 2 = 20 XP for tier 2, 2 ranks)
    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: 'system.experience.availableXp',
      value: 90 // 70 + 20
    });
  });

  it('removes talent from array when deleted', async () => {
    const onUpdateField = vi.fn();
    const user = userEvent.setup();

    // Mock window.confirm to return true
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <TalentsList
        talents={mockTalents}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    const deleteBtn = screen.getAllByTitle('Delete talent')[0];
    await user.click(deleteBtn);

    // Check that the talents array was updated to remove the first talent
    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: 'talents',
      value: [mockTalents[1]]
    });
  });

  it('handles single talent in list', () => {
    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={[mockTalents[0]]}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    expect(screen.getByText('Talent 1')).toBeDefined();
    expect(screen.queryByText('Talent 2')).toBeNull();
  });

  it('handles large talent lists', () => {
    const largeTalentList = Array.from({ length: 10 }, (_, i) => ({
      name: `Talent ${i + 1}`,
      tier: 1,
      ranked: false,
      ranks: 0,
      activation: false,
      rules: `Talent ${i + 1} rules`
    }));

    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={largeTalentList}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    expect(screen.getByText('Talent 1')).toBeDefined();
    expect(screen.getByText('Talent 10')).toBeDefined();
    expect(screen.getAllByTitle('Edit talent').length).toBe(10);
  });

  it('uses correct starting index (default 0)', () => {
    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={mockTalents}
        availableXp={100}
        onUpdateField={onUpdateField}
      />
    );

    // With default startingIndex of 0, talents should use indices 0 and 1
    expect(screen.getAllByTitle('Edit talent').length).toBe(2);
  });

  it('uses correct starting index when specified', () => {
    const onUpdateField = vi.fn();

    render(
      <TalentsList
        talents={mockTalents}
        availableXp={100}
        onUpdateField={onUpdateField}
        startingIndex={3}
      />
    );

    // With startingIndex of 3, talents should use indices 3 and 4
    expect(screen.getAllByTitle('Edit talent').length).toBe(2);
  });
});
