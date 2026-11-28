export class GenesysCharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      // Character Info
      species: new fields.StringField({ initial: "" }),
      career: new fields.StringField({ initial: "" }),

      // Defense & Health
      soakValue: new fields.NumberField({ initial: 0, min: 0 }),
      wounds: new fields.SchemaField({
        threshold: new fields.NumberField({ initial: 0, min: 0 }),
        current: new fields.NumberField({ initial: 0, min: 0 })
      }),
      strain: new fields.SchemaField({
        threshold: new fields.NumberField({ initial: 0, min: 0 }),
        current: new fields.NumberField({ initial: 0, min: 0 })
      }),
      defense: new fields.SchemaField({
        ranged: new fields.NumberField({ initial: 0, min: 0 }),
        melee: new fields.NumberField({ initial: 0, min: 0 })
      }),

      // Characteristics
      characteristics: new fields.SchemaField({
        brawn: new fields.NumberField({ initial: 2, min: 1, max: 6 }),
        agility: new fields.NumberField({ initial: 2, min: 1, max: 6 }),
        intellect: new fields.NumberField({ initial: 2, min: 1, max: 6 }),
        cunning: new fields.NumberField({ initial: 2, min: 1, max: 6 }),
        willpower: new fields.NumberField({ initial: 2, min: 1, max: 6 }),
        presence: new fields.NumberField({ initial: 2, min: 1, max: 6 })
      })
    };
  }
}
