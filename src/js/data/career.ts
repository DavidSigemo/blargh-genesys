export class GenesysCareerData extends foundry.abstract.TypeDataModel {
  static defineSchema(): foundry.data.fields.DataSchema {
    const fields = foundry.data.fields;
    return {
      // Career Info
      description: new fields.StringField({ initial: "" }),

      // Starting Characteristics (bonus dice to add)
      startingCharacteristics: new fields.SchemaField({
        brawn: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
        agility: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
        intellect: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
        cunning: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
        willpower: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
        presence: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
      }),

      // Career Skills (array of skill names that are career skills for this career)
      careerSkills: new fields.ArrayField(
        new fields.StringField({ initial: "" }),
        { initial: [] }
      ),

      // Starting Talents (array of talent names)
      startingTalents: new fields.ArrayField(
        new fields.StringField({ initial: "" }),
        { initial: [] }
      ),

      // Additional Notes
      notes: new fields.StringField({ initial: "" }),
    };
  }
}
