import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { TalentTierAccordion } from "./TalentTierAccordion";
import type { Talent } from "@/types/talent";
import { PlayerContext } from "@/context/PlayerContext";

vi.mock("@/hooks/useUserActorPermission", () => ({
  // adjust path
  useUserActorPermission: () => 3, // Owner
}));

const mockTalents: Talent[] = [
  {
    name: "Test Talent",
    tier: 1,
    ranked: false,
    ranks: 0,
    activation: false,
    rules: "Test rules",
  },
];

function renderAccordion(
  props: Partial<ComponentProps<typeof TalentTierAccordion>> = {},
  actor = { name: "Kara", system: {} }
) {
  const allProps = {
    tier: 1,
    talents: mockTalents,
    isExpanded: false,
    canPurchase: true,
    disabledReason: null,
    onToggleTier: vi.fn(),
    onAddTalent: vi.fn(),
    onUpdateField: vi.fn(),
    talentStartIndex: 0,
    availableXp: 100,
    ...props,
  };

  render(
    <PlayerContext.Provider value={{ actor } as any}>
      <TalentTierAccordion {...allProps} />
    </PlayerContext.Provider>
  );

  return allProps;
}

describe("TalentTierAccordion", () => {
  // Only needed if Vitest `globals` is off; harmless otherwise
  beforeEach(() => {
    vi.stubGlobal("game", { user: { _id: "user1", isGM: true } });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the tier and talent count", () => {
    renderAccordion();
    expect(screen.getByText("Tier 1 (1)")).toBeDefined();
  });

  it("toggles the tier when the header is clicked", async () => {
    const { onToggleTier } = renderAccordion({ tier: 2 });
    await userEvent.click(screen.getByText("Tier 2 (1)"));
    expect(onToggleTier).toHaveBeenCalledWith(2);
  });

  it.each([1, 2, 3, 4, 5])("renders tier %i expanded", (tier) => {
    renderAccordion({ tier, isExpanded: true });
    expect(screen.getByText(`Tier ${tier} (1)`)).toBeDefined();
    expect(screen.getByText("▼")).toBeDefined();
  });

  it("shows why a talent can't be purchased", () => {
    renderAccordion({
      tier: 3,
      isExpanded: true,
      canPurchase: false,
      disabledReason: "Requires prerequisites",
    });
    expect(screen.getByText("Requires prerequisites")).toBeDefined();
  });
});
