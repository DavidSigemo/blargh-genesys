import { describe, it, expect } from "vitest";
import { installFoundryMocks } from "../../test/foundryMocks";

installFoundryMocks();
const { GenesysCharacterData } = await import("./character");

type Field = foundry.data.fields.DataField;
type Schema = foundry.data.fields.SchemaField;
type ArrayOf = foundry.data.fields.ArrayField;

const schema = GenesysCharacterData.defineSchema();

describe("GenesysCharacterData.defineSchema", () => {
  it("defines all six characteristics rated 1 to 5, starting at 2", () => {
    const characteristics = (schema.characteristics as Schema).fields;

    expect(Object.keys(characteristics)).toEqual([
      "brawn",
      "agility",
      "intellect",
      "cunning",
      "willpower",
      "presence",
    ]);
    for (const field of Object.values(characteristics)) {
      expect(field.options).toEqual({ initial: 2, min: 1, max: 5 });
    }
  });

  it("defines skills with kebab-case keys, rank 0 to 5, and non-career by default", () => {
    const general = ((schema.skills as Schema).fields.general as Schema).fields;
    const athletics = (general["athletics"] as Schema).fields;

    expect(athletics.name.options).toEqual({ initial: "Athletics" });
    expect(athletics.characteristic.options).toEqual({ initial: "brawn" });
    expect(athletics.rank.options).toEqual({ initial: 0, min: 0, max: 5 });
    expect(athletics.career.options).toEqual({ initial: false });
  });

  it("starts custom knowledge skills with numbered keys", () => {
    const customKnowledge = (schema.skills as Schema).fields.customKnowledge as Field;

    expect(customKnowledge.options.initial).toEqual({
      "custom-knowledge-1": {
        name: "Knowledge",
        characteristic: "intellect",
        rank: 0,
        career: false,
      },
    });
  });

  it("starts with no talents and one empty weapon", () => {
    const weapons = schema.weapons as ArrayOf;

    expect((schema.talents as ArrayOf).options.initial).toEqual([]);
    expect(weapons.options.initial).toEqual([
      { name: "", skill: "", damage: "", crit: "", range: "", special: "" },
    ]);
  });

  it("starts with 5 available XP and eight empty critical injury slots", () => {
    const experience = (schema.experience as Schema).fields;
    const injuries = (schema.biography as Schema).fields.criticalInjuries as ArrayOf;

    expect(experience.availableXp.options).toEqual({ initial: 5, min: 0 });
    expect(injuries.options.initial).toHaveLength(8);
  });
});
