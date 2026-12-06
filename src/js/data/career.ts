export class GenesysCareerData extends foundry.abstract.TypeDataModel {
  static defineSchema(): foundry.data.fields.DataSchema {
    const fields = foundry.data.fields;
    return {
      // Career Info
      description: new fields.StringField({ initial: "" }),

      // Career Skills (array of skill names that are career skills for this career)
      careerSkills: new fields.ArrayField(
        new fields.StringField({ initial: "" }),
        { initial: [] }
      ),
    };
  }
}
