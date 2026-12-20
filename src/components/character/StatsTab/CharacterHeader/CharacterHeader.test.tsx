import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterHeader } from "./CharacterHeader";
import { Actor, PlayerSystemData } from "@/types/actor";

const SYSTEM: PlayerSystemData = { species: "Human", career: "Soldier", player: "David" };
const actor: Actor<PlayerSystemData> = {
  name: "Kara",
  system: SYSTEM,
  id: "",
  _id: "",
  type: "",
  img: null,
  ownership: {},
  _source: {},
  uuid: "",
  documentName: "",
  items: undefined,
  createEmbeddedDocuments: function (
    _embeddedName: string,
    _data: Record<string, unknown>[],
    _options?: Record<string, unknown>
  ): Promise<Item<Record<string, unknown>>[]> {
    throw new Error("Function not implemented.");
  },
  deleteEmbeddedDocuments: function (
    _embeddedName: string,
    _ids: string[],
    _options?: Record<string, unknown>
  ): Promise<string[]> {
    throw new Error("Function not implemented.");
  },
  update: function (
    _data?: Record<string, unknown>,
    _operation?: foundry.abstract.DatabaseOperationOptions
  ): Promise<Actor<PlayerSystemData> | undefined> {
    throw new Error("Function not implemented.");
  },
  delete: function (
    _operation?: foundry.abstract.DatabaseOperationOptions
  ): Promise<Actor<PlayerSystemData> | undefined> {
    throw new Error("Function not implemented.");
  },
  parent: null,
  toObject: function (_source?: boolean): Record<string, unknown> {
    throw new Error("Function not implemented.");
  },
};
function renderHeader() {
  const onUpdateField = vi.fn();
  render(<CharacterHeader actor={actor} onUpdateField={onUpdateField} />);
  return { onUpdateField };
}

describe("CharacterHeader", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows each field with its label linked to the input", () => {
    renderHeader();

    expect(screen.getByLabelText<HTMLInputElement>("Character Name").value).toBe("Kara");
    expect(screen.getByLabelText<HTMLInputElement>("Archetype").value).toBe("Human");
    expect(screen.getByLabelText<HTMLInputElement>("Career").value).toBe("Soldier");
    expect(screen.getByLabelText<HTMLInputElement>("Player").value).toBe("David");
  });

  it("shows empty fields for missing system values", () => {
    const actorWithoutCareer: Actor<PlayerSystemData> = {
      ...actor, system: { ...actor.system, career: "" },
      update: function (_data?: Record<string, unknown>, _operation?: foundry.abstract.DatabaseOperationOptions): Promise<Actor<PlayerSystemData> | undefined> {
        throw new Error("Function not implemented.");
      },
      delete: function (_operation?: foundry.abstract.DatabaseOperationOptions): Promise<Actor<PlayerSystemData> | undefined> {
        throw new Error("Function not implemented.");
      },
      toObject: function (_source?: boolean): Record<string, unknown> {
        throw new Error("Function not implemented.");
      }
    };
    render(<CharacterHeader actor={actorWithoutCareer} onUpdateField={vi.fn()} />);
    expect(screen.getByLabelText<HTMLInputElement>("Career").value).toBe("");
  });

  it.each([
    ["Character Name", "name"],
    ["Archetype", "system.species"],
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
