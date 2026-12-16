import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterStats } from "./CharacterStats";

function renderStats() {
  const onUpdateField = vi.fn();
  render(
    <CharacterStats
      soakValue={3}
      wounds={{ threshold: 12, current: 2 }}
      strain={{ threshold: 10, current: 1 }}
      defense={{ ranged: 1, melee: 0 }}
      onUpdateField={onUpdateField}
      brawn={3}
      willpower={4}
    />
  );
  return { onUpdateField };
}

async function replaceAndBlur(input: HTMLElement, text: string) {
  await userEvent.clear(input);
  if (text) await userEvent.type(input, text);
  await userEvent.tab();
}

describe("CharacterStats", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows every stat value", () => {
    renderStats();
    const values = screen.getAllByRole<HTMLInputElement>("spinbutton").map((input) => input.value);
    expect(values).toEqual(["3", "15", "2", "14", "1", "1", "0"]);
  });

  it.each([
    ["Soak Value", "system.soakValue"],
    ["wounds-threshold", "system.wounds.threshold"],
    ["wounds-current", "system.wounds.current"],
    ["strain-threshold", "system.strain.threshold"],
    ["strain-current", "system.strain.current"],
    ["defense-ranged", "system.defense.ranged"],
    ["defense-melee", "system.defense.melee"],
  ])("saves %s to %s as a number, once", async (idOrLabel, fieldPath) => {
    const { onUpdateField } = renderStats();
    const input =
      document.getElementById(idOrLabel) ?? screen.getByRole("spinbutton", { name: idOrLabel });

    await replaceAndBlur(input, "7");

    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath, value: 7 });
  });

  it("does not let a stat go below zero", async () => {
    const { onUpdateField } = renderStats();

    await replaceAndBlur(screen.getByRole("spinbutton", { name: "Soak Value" }), "-4");

    expect(onUpdateField).toHaveBeenCalledWith({ fieldPath: "system.soakValue", value: 0 });
  });

  it("keeps the saved value when a stat is cleared", async () => {
    const { onUpdateField } = renderStats();
    const input = screen.getByRole<HTMLInputElement>("spinbutton", { name: "Soak Value" });

    await replaceAndBlur(input, "");

    expect(onUpdateField).not.toHaveBeenCalled();
    expect(input.value).toBe("3");
  });
});
