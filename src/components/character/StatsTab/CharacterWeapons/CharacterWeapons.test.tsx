import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterWeapons, sanitizeDamage } from "./CharacterWeapons";
import { Weapon } from "../../types/weapon";
import { SkillWithDice } from "../../utils/diceCalculator";

const SWORD: Weapon = { name: "Sword", skill: "melee", damage: "+2", crit: "3", range: "Engaged", special: "Defensive 1" };

function renderWeapons(weapons: Weapon[] = [SWORD]) {
  const onUpdateField = vi.fn();
  const combatSkills = {
    melee: { abilityDice: 2, proficiencyDice: 1 },
    ranged: { abilityDice: 1, proficiencyDice: 0 },
  } as unknown as Record<string, SkillWithDice>;
  render(
    <CharacterWeapons weapons={weapons} combatSkills={combatSkills} brawn={3} onUpdateField={onUpdateField} />
  );
  return { onUpdateField };
}

async function replaceAndBlur(input: HTMLElement, text: string) {
  await userEvent.clear(input);
  if (text) await userEvent.type(input, text);
  await userEvent.tab();
}

describe("sanitizeDamage", () => {
  it.each([
    ["5", "5"],
    ["+3", "+3"],
    ["  +3  ", "+3"],
    ["", "0"],
    ["+", "0"],
    ["+4abc", "+4"],
    ["7 damage", "7"],
    ["abc", "0"],
  ])("turns %j into %j", (input, expected) => {
    expect(sanitizeDamage(input)).toBe(expected);
  });
});

describe("CharacterWeapons", () => {
  afterEach(() => {
    cleanup();
  });

  it.each([
    ["Weapon name", "name", "Axe"],
    ["Range", "range", "Short"],
    ["Special", "special", "Vicious 2"],
  ])("saves %s once, when editing finishes", async (label, property, text) => {
    const { onUpdateField } = renderWeapons();
    const input = screen.getByLabelText(label);

    await userEvent.clear(input);
    await userEvent.type(input, text);
    expect(onUpdateField).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: `weapons.0.${property}`, value: text });
  });

  it("cleans up damage before saving it, in a single write", async () => {
    const { onUpdateField } = renderWeapons();
    const input = screen.getByLabelText<HTMLInputElement>("Damage");

    await replaceAndBlur(input, "+4abc");

    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "weapons.0.damage", value: "+4" });
    expect(input.value).toBe("+4");
  });

  it("saves crit as text", async () => {
    const { onUpdateField } = renderWeapons();

    await replaceAndBlur(screen.getByLabelText("Crit"), "4");

    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "weapons.0.crit", value: "4" });
  });

  it("lets crit be cleared, saving an empty string", async () => {
    const { onUpdateField } = renderWeapons();

    await replaceAndBlur(screen.getByLabelText("Crit"), "");

    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "weapons.0.crit", value: "" });
  });

  it("shows an unset crit as an empty field", () => {
    renderWeapons([{ ...SWORD, crit: "" }]);
    expect(screen.getByLabelText<HTMLInputElement>("Crit").value).toBe("");
  });

  it("saves a new skill as soon as it is chosen", async () => {
    const { onUpdateField } = renderWeapons();

    await userEvent.selectOptions(screen.getByLabelText("Weapon skill"), "ranged");

    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "weapons.0.skill", value: "ranged" });
  });

  it("shows the add and remove buttons in the Weapons header", () => {
    renderWeapons();

    const header = screen.getByRole("heading", { name: "Weapons" }).parentElement!;
    expect(header.contains(screen.getByTitle("Add weapon"))).toBe(true);
    expect(header.contains(screen.getByTitle("Remove last weapon"))).toBe(true);
  });

  it("removes the last weapon", () => {
    const { onUpdateField } = renderWeapons([SWORD, { ...SWORD, name: "Axe" }]);

    screen.getByTitle("Remove last weapon").click();

    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "weapons", value: [SWORD] });
  });
});
