import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterHeader } from "./CharacterHeader";
import { SystemData } from "../../types/actor";

const SYSTEM: SystemData = { species: "Human", career: "Soldier", player: "David" };

function renderHeader() {
  const onUpdateField = vi.fn();
  render(<CharacterHeader actor={{ name: "Kara" }} system={SYSTEM} onUpdateField={onUpdateField} />);
  return { onUpdateField };
}

describe("CharacterHeader", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows each field with its label linked to the input", () => {
    renderHeader();

    expect(screen.getByLabelText<HTMLInputElement>("Character Name").value).toBe("Kara");
    expect(screen.getByLabelText<HTMLInputElement>("Species/Archetype").value).toBe("Human");
    expect(screen.getByLabelText<HTMLInputElement>("Career").value).toBe("Soldier");
    expect(screen.getByLabelText<HTMLInputElement>("Player").value).toBe("David");
  });

  it("shows empty fields for missing system values", () => {
    render(<CharacterHeader actor={{ name: "Kara" }} system={{}} onUpdateField={vi.fn()} />);
    expect(screen.getByLabelText<HTMLInputElement>("Career").value).toBe("");
  });

  it.each([
    ["Character Name", "name"],
    ["Species/Archetype", "system.species"],
    ["Career", "system.career"],
    ["Player", "system.player"],
  ])("saves %s to %s once, when editing finishes", async (label, fieldPath) => {
    const { onUpdateField } = renderHeader();
    const input = screen.getByLabelText(label);

    await userEvent.clear(input);
    await userEvent.type(input, "New value");
    expect(onUpdateField).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath, value: "New value" });
  });
});
