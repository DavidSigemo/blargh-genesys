import { act } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { FakeActor, FakeFilePicker, installFoundryMocks } from "../../test/foundryMocks";
import { calculateCharacteristicCost } from "../../utils/xpCalculator";
import type { SystemData } from "../../types/actor";

type SheetProps = {
  actor: { name: string };
  onUpdateField: (payload: { fieldPath: string; value: unknown; isRankToggle?: boolean }) => void;
  onOpenRoller: (skillData: Record<string, unknown>) => void;
  onEditImage: (fieldPath: string) => Promise<void>;
};

const spies = vi.hoisted(() => ({
  sheetProps: { current: null as SheetProps | null },
  sheetUnmounted: vi.fn(),
  diceRoller: vi.fn(),
  weaponRoller: vi.fn(),
  rollerRender: vi.fn(),
}));

vi.mock("../../components/character/CharacterSheet", async () => {
  const { createElement, useEffect } = await import("react");
  return {
    CharacterSheet: (props: SheetProps) => {
      spies.sheetProps.current = props;
      useEffect(() => spies.sheetUnmounted, []);
      return createElement("div", { "data-testid": "character-sheet" }, props.actor.name);
    },
  };
});

vi.mock("../dialogs/dice-roller", () => ({
  DiceRollerDialog: class {
    constructor(...args: unknown[]) {
      spies.diceRoller(...args);
    }
    render = spies.rollerRender;
  },
}));

vi.mock("../dialogs/weapon-roller", () => ({
  WeaponRollerDialog: class {
    constructor(...args: unknown[]) {
      spies.weaponRoller(...args);
    }
    render = spies.rollerRender;
  },
}));

installFoundryMocks();
const { GenesysCharacterSheet } = await import("./character-sheet");

function createSheet(system: Record<string, unknown> = {}) {
  const actor = new FakeActor("Kara", {
    characteristics: { brawn: 2 },
    experience: { availableXp: 100, totalXp: 100 },
    biography: { illustration: "portraits/kara.png" },
    ...system,
  });
  const sheet = new GenesysCharacterSheet({ document: actor as unknown as Actor<SystemData> });
  return { actor, sheet };
}

function contentOf(sheet: InstanceType<typeof GenesysCharacterSheet>): HTMLElement {
  return sheet.element.querySelector<HTMLElement>(".window-content")!;
}

describe("GenesysCharacterSheet", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    spies.sheetProps.current = null;
    FakeFilePicker.instances = [];
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("shows the actor name in the window title", () => {
    const { sheet } = createSheet();
    expect(sheet.title).toBe("Kara - Character");
  });

  it("never submits the form on change because React writes updates itself", () => {
    expect(GenesysCharacterSheet.DEFAULT_OPTIONS.form).toEqual({
      submitOnChange: false,
      closeOnSubmit: false,
    });
  });

  it("mounts the React sheet inside the window content on first render", async () => {
    const { sheet } = createSheet();
    await act(() => sheet.render(true));

    const mount = contentOf(sheet).querySelector(".genesys-character-sheet");
    expect(mount).not.toBeNull();
    expect(mount?.textContent).toBe("Kara");
  });

  it("re-renders into the same React root when the actor updates", async () => {
    const { actor, sheet } = createSheet();
    await act(() => sheet.render(true));
    const firstMount = contentOf(sheet).querySelector(".genesys-character-sheet");

    actor.name = "Kara the Bold";
    await act(() => sheet.render());

    const mounts = contentOf(sheet).querySelectorAll(".genesys-character-sheet");
    expect(mounts).toHaveLength(1);
    expect(mounts[0]).toBe(firstMount);
    expect(mounts[0].textContent).toBe("Kara the Bold");
    expect(spies.sheetUnmounted).not.toHaveBeenCalled();
  });

  it("unmounts React on close and mounts a fresh root when reopened", async () => {
    const { sheet } = createSheet();
    await act(() => sheet.render(true));

    await act(() => sheet.close());
    expect(spies.sheetUnmounted).toHaveBeenCalledTimes(1);

    await act(() => sheet.render(true));
    expect(contentOf(sheet).querySelector(".genesys-character-sheet")?.textContent).toBe("Kara");
  });

  describe("field updates", () => {
    it("deducts XP when raising a characteristic", async () => {
      const { actor, sheet } = createSheet();
      await act(() => sheet.render(true));

      spies.sheetProps.current!.onUpdateField({ fieldPath: "system.characteristics.brawn", value: 3 });

      const cost = calculateCharacteristicCost(3);
      expect(actor.update).toHaveBeenCalledWith({
        "system.characteristics.brawn": 3,
        "system.experience.availableXp": 100 - cost,
        "system.experience.totalXp": 100 - cost,
      });
    });

    it("does not raise a characteristic without enough XP", async () => {
      const { actor, sheet } = createSheet({ experience: { availableXp: 0, totalXp: 0 } });
      await act(() => sheet.render(true));
      vi.spyOn(console, "warn").mockImplementation(() => {});

      spies.sheetProps.current!.onUpdateField({ fieldPath: "system.characteristics.brawn", value: 3 });

      expect(actor.update).not.toHaveBeenCalled();
    });

    it("syncs the biography illustration to the actor portrait", async () => {
      const { actor, sheet } = createSheet();
      await act(() => sheet.render(true));

      spies.sheetProps.current!.onUpdateField({
        fieldPath: "system.biography.illustration",
        value: "portraits/new.png",
      });

      expect(actor.update).toHaveBeenCalledWith({
        "system.biography.illustration": "portraits/new.png",
        img: "portraits/new.png",
      });
    });
  });

  describe("image picker", () => {
    it("opens the FilePicker beside the sheet at the current image", async () => {
      const { actor, sheet } = createSheet();
      await act(() => sheet.render(true));

      await spies.sheetProps.current!.onEditImage("system.biography.illustration");

      expect(FakeFilePicker.instances).toHaveLength(1);
      const picker = FakeFilePicker.instances[0];
      expect(picker.config).toMatchObject({
        current: "portraits/kara.png",
        type: "image",
        redirectToRoot: ["icons/svg/mystery-man.svg"],
        position: { top: sheet.position.top + 40, left: sheet.position.left + 10 },
        document: actor,
      });
      expect(picker.browse).toHaveBeenCalled();
    });

    it("saves the picked image to the field and the actor portrait", async () => {
      const { actor, sheet } = createSheet();
      await act(() => sheet.render(true));
      await spies.sheetProps.current!.onEditImage("system.biography.illustration");

      FakeFilePicker.instances[0].config.callback("portraits/picked.png");

      expect(actor.update).toHaveBeenCalledWith({
        "system.biography.illustration": "portraits/picked.png",
        img: "portraits/picked.png",
      });
    });

    it("passes no current path when the field is empty", async () => {
      const { sheet } = createSheet({ biography: {} });
      await act(() => sheet.render(true));

      await spies.sheetProps.current!.onEditImage("system.biography.illustration");

      expect(FakeFilePicker.instances[0].config.current).toBeUndefined();
    });
  });

  describe("rollers", () => {
    it("opens the dice roller for a skill roll", async () => {
      const { sheet } = createSheet();
      await act(() => sheet.render(true));

      spies.sheetProps.current!.onOpenRoller({ skillName: "Athletics", abilityDice: 2, proficiencyDice: 1 });

      expect(spies.diceRoller).toHaveBeenCalledWith("Athletics", 2, 1);
      expect(spies.weaponRoller).not.toHaveBeenCalled();
      expect(spies.rollerRender).toHaveBeenCalledWith(true);
    });

    it("opens the weapon roller for a weapon roll", async () => {
      const { sheet } = createSheet();
      await act(() => sheet.render(true));

      spies.sheetProps.current!.onOpenRoller({
        weaponName: "Sword",
        skillName: "Melee",
        proficiencyDice: 1,
        abilityDice: 2,
        damageFormula: "+2",
        brawn: 3,
        critThreshold: 2,
      });

      expect(spies.weaponRoller).toHaveBeenCalledWith("Sword", "Melee", 1, 2, "+2", 3, 2);
      expect(spies.diceRoller).not.toHaveBeenCalled();
      expect(spies.rollerRender).toHaveBeenCalledWith(true);
    });
  });
});
