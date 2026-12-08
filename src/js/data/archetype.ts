export class GenesysArchetypeData extends foundry.abstract.TypeDataModel {
  static defineSchema(): foundry.data.fields.DataSchema {
    const fields = foundry.data.fields;
    return {
      // Archetype Info
      description: new fields.StringField({ initial: "" }),

      // Characteristics
      characteristics: new fields.SchemaField({
        brawn: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        agility: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        intellect: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        cunning: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        willpower: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        presence: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
      }),

      // Health thresholds
      woundThresholdBase: new fields.NumberField({ initial: 0, min: 0 }),
      strainThresholdBase: new fields.NumberField({ initial: 0, min: 0 }),

      // Starting XP
      startingExperience: new fields.NumberField({ initial: 0, min: 0 }),

      // Starting Skills
      startingSkills: new fields.SchemaField({
        description: new fields.StringField({ initial: "" }),
        skills: new fields.ArrayField(
          new fields.StringField({ initial: "" }),
          { initial: [] }
        ),
        skillOptions: new fields.ArrayField(
          new fields.StringField({ initial: "" }),
          { initial: [] }
        ),
        ranksEach: new fields.NumberField({ initial: 1, min: 0, max: 5 }),
        chooseFromNonCareerSkills: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
      }),

      // Archetype Ability
      ability: new fields.SchemaField({
        name: new fields.StringField({ initial: "" }),
        description: new fields.StringField({ initial: "" }),
      }),

      // Additional Notes
      notes: new fields.StringField({ initial: "" }),
    };
  }
}
