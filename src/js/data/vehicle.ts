export class GenesysVehicleData extends foundry.abstract.TypeDataModel {
  static defineSchema(): foundry.data.fields.DataSchema {
    const fields = foundry.data.fields;
    return {
      description: new fields.StringField({ initial: "" }),

      // General
      general: new fields.SchemaField({
        handling: new fields.NumberField({ initial: 0, min: -4, max: 4 }),
        maxSpeed: new fields.NumberField({ initial: 0, min: 0 }),
        silhouette: new fields.NumberField({ initial: 0, min: 0, max: 10 }),
      }),

      // Defense & Health
      defense: new fields.SchemaField({
        defense: new fields.NumberField({ initial: 0, min: 0 }),
        armor: new fields.NumberField({ initial: 0, min: 0 }),
        hullTraumaThreshold: new fields.NumberField({ initial: 0, min: 0 }),
        systemStrainThreshold: new fields.NumberField({ initial: 0, min: 0 }),
      }),

      // Offense
      offense: new fields.SchemaField({
        weapons: new fields.ArrayField(
          new fields.SchemaField({
            name: new fields.StringField({ initial: "" }),
            damage: new fields.StringField({ initial: "" }),
            crit: new fields.StringField({ initial: "" }),
            range: new fields.StringField({ initial: "" }),
            fireArc: new fields.StringField({ initial: "" }),
            special: new fields.StringField({ initial: "" }),
          }),
          {
            initial: [
              {
                name: "",
                damage: "",
                crit: "",
                range: "",
                fireArc: "",
                special: "",
              },
            ],
          }
        ),
      }),
      
      // Components
      components: new fields.SchemaField({
        brakes: new fields.BooleanField({ initial: false }),
        defenses: new fields.BooleanField({ initial: false }),
        hull: new fields.BooleanField({ initial: false }),
        navigation: new fields.BooleanField({ initial: false }),
        propulsion: new fields.BooleanField({ initial: false }),
        weapons: new fields.BooleanField({ initial: false }),
      }),
    };
  }
}
