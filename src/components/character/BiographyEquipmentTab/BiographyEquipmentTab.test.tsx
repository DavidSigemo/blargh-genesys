import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BiographyEquipmentTab } from "./BiographyEquipmentTab";
import { Actor } from "../../../types/actor";

function createActor(): Actor {
  return {
    name: "Kara",
    system: {
      biography: {
        motivations: { strength: { title: "Loyal", description: "Never abandons a friend" } },
        description: { age: "32" },
        equipment: { money: "50 silver" },
        criticalInjuries: [
          { severities: [1], result: "Stunned" },
          { severities: [], result: "" },
        ],
      },
    },
  };
}

function renderTab(actor = createActor()) {
  const onUpdateField = vi.fn();
  render(<BiographyEquipmentTab actor={actor} onUpdateField={onUpdateField} />);
  return { actor, onUpdateField };
}

describe("BiographyEquipmentTab", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("saves a text field once, when editing finishes", async () => {
    const { onUpdateField } = renderTab();
    const input = screen.getByDisplayValue("50 silver");

    await userEvent.clear(input);
    await userEvent.type(input, "75 silver");
    expect(onUpdateField).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: "system.biography.equipment.money",
      value: "75 silver",
    });
  });

  it("saves a multi-line field once, keeping new lines", async () => {
    const { onUpdateField } = renderTab();
    const textarea = screen.getByDisplayValue("Never abandons a friend");

    await userEvent.type(textarea, "{Enter}Even enemies");
    await userEvent.tab();

    expect(onUpdateField).toHaveBeenCalledTimes(1);
    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: "system.biography.motivations.strength.description",
      value: "Never abandons a friend\nEven enemies",
    });
  });

  it("saves an injury result as a new list without changing the actor's data", async () => {
    const { actor, onUpdateField } = renderTab();
    const original = actor.system.biography!.criticalInjuries!;
    const input = screen.getByDisplayValue("Stunned");

    await userEvent.clear(input);
    await userEvent.type(input, "Dazed");
    await userEvent.tab();

    expect(onUpdateField).toHaveBeenCalledWith({
      fieldPath: "system.biography.criticalInjuries",
      value: [
        { severities: [1], result: "Dazed" },
        { severities: [], result: "" },
      ],
    });
    expect(original[0]).toEqual({ severities: [1], result: "Stunned" });
  });

  it("toggles an injury severity without changing the actor's data", () => {
    const { actor, onUpdateField } = renderTab();
    const original = actor.system.biography!.criticalInjuries!;
    const checkboxes = screen.getAllByRole("checkbox");

    // First injury, severity 2 (unchecked), then severity 1 (checked)
    fireEvent.click(checkboxes[1]);
    fireEvent.click(checkboxes[0]);

    expect(onUpdateField).toHaveBeenNthCalledWith(1, {
      fieldPath: "system.biography.criticalInjuries",
      value: [
        { severities: [1, 2], result: "Stunned" },
        { severities: [], result: "" },
      ],
    });
    expect(onUpdateField).toHaveBeenNthCalledWith(2, {
      fieldPath: "system.biography.criticalInjuries",
      value: [
        { severities: [], result: "Stunned" },
        { severities: [], result: "" },
      ],
    });
    expect(original[0]).toEqual({ severities: [1], result: "Stunned" });
  });

  it("shows each section as a named region", () => {
    renderTab();

    for (const name of [
      "Motivations",
      "Character Illustration",
      "Character Description",
      "Archetype/Species Abilities",
      "Equipment Log",
      "Critical Injuries",
    ]) {
      expect(screen.getByRole("region", { name })).toBeDefined();
    }
  });

  it("gives every field an accessible name", () => {
    renderTab();

    expect(screen.getByLabelText<HTMLInputElement>("Money").value).toBe("50 silver");
    expect(screen.getByLabelText<HTMLInputElement>("Age").value).toBe("32");
    expect(screen.getByLabelText<HTMLInputElement>("Strength").value).toBe("Loyal");
    expect(screen.getByLabelText<HTMLTextAreaElement>("Strength description").value).toBe(
      "Never abandons a friend"
    );
    expect(screen.getByLabelText<HTMLInputElement>("Injury 1 result").value).toBe("Stunned");
    expect(screen.getByLabelText<HTMLInputElement>("Injury 1 severity 1").checked).toBe(true);
  });
});
