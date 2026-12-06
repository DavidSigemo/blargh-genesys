import { SKILLS, CUSTOM_KNOWLEDGE_SKILLS } from "./skills";

function createSkillField(skillList: Array<{ name: string; characteristic: string }>) {
  const fields = foundry.data.fields;
  const schema: foundry.data.fields.DataSchema = {};
  skillList.forEach((skill) => {
    schema[skill.name.toLowerCase().replace(/\s+/g, "-")] = new fields.SchemaField({
      name: new fields.StringField({ initial: skill.name }),
      characteristic: new fields.StringField({ initial: skill.characteristic }),
      rank: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new fields.BooleanField({ initial: false }),
    });
  });
  return new fields.SchemaField(schema);
}

function createCustomSkillField() {
  const fields = foundry.data.fields;
  return new fields.ObjectField({
    initial: {},
  });
}

function createTalentsField() {
  const fields = foundry.data.fields;
  return new fields.ArrayField(
    new fields.SchemaField({
      name: new fields.StringField({ initial: "" }),
      tier: new fields.NumberField({ initial: 1, min: 1, max: 5 }),
      activation: new fields.BooleanField({ initial: false }),
      ranked: new fields.BooleanField({ initial: false }),
      ranks: new fields.NumberField({ initial: 0, min: 0 }),
      rules: new fields.StringField({ initial: "" }),
    }),
    {
      initial: [],
    }
  );
}

function createCustomKnowledgeField(
  initialSkills: Array<{ name: string; characteristic: string }>
) {
  const fields = foundry.data.fields;
  const initial: Record<
    string,
    { name: string; characteristic: string; rank: number; career: boolean }
  > = {};
  initialSkills.forEach((skill, index) => {
    const key = `custom-knowledge-${index + 1}`;
    initial[key] = {
      name: skill.name,
      characteristic: skill.characteristic,
      rank: 0,
      career: false,
    };
  });
  return new fields.ObjectField({
    initial,
  });
}

export class GenesysCharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema(): foundry.data.fields.DataSchema {
    const fields = foundry.data.fields;
    return {
      // Character Info
      species: new fields.StringField({ initial: "" }),
      career: new fields.StringField({ initial: "" }),
      player: new fields.StringField({ initial: "" }),

      // Defense & Health
      soakValue: new fields.NumberField({ initial: 0, min: 0 }),
      wounds: new fields.SchemaField({
        threshold: new fields.NumberField({ initial: 0, min: 0 }),
        current: new fields.NumberField({ initial: 0, min: 0 }),
      }),
      strain: new fields.SchemaField({
        threshold: new fields.NumberField({ initial: 0, min: 0 }),
        current: new fields.NumberField({ initial: 0, min: 0 }),
      }),
      defense: new fields.SchemaField({
        ranged: new fields.NumberField({ initial: 0, min: 0 }),
        melee: new fields.NumberField({ initial: 0, min: 0 }),
      }),

      // Characteristics
      characteristics: new fields.SchemaField({
        brawn: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        agility: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        intellect: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        cunning: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        willpower: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
        presence: new fields.NumberField({ initial: 2, min: 1, max: 5 }),
      }),

      // Skills
      skills: new fields.SchemaField({
        general: createSkillField(SKILLS.general),
        magic: createSkillField(SKILLS.magic),
        combat: createSkillField(SKILLS.combat),
        social: createSkillField(SKILLS.social),
        customKnowledge: createCustomKnowledgeField(CUSTOM_KNOWLEDGE_SKILLS),
        custom: createCustomSkillField(),
      }),

      // Chosen Career skills
      chosenCareerSkills: new fields.ArrayField(
        new fields.StringField({ initial: "" }),
        { initial: [] }
      ),
      chosenArchetypeSkills: new fields.ArrayField(
        new fields.StringField({ initial: "" }),
        { initial: [] }
      ),

      // Weapons
      weapons: new fields.ArrayField(
        new fields.SchemaField({
          name: new fields.StringField({ initial: "" }),
          skill: new fields.StringField({ initial: "" }),
          damage: new fields.StringField({ initial: "" }),
          crit: new fields.StringField({ initial: "" }),
          range: new fields.StringField({ initial: "" }),
          special: new fields.StringField({ initial: "" }),
        }),
        {
          initial: [
            {
              name: "",
              skill: "",
              damage: "",
              crit: "",
              range: "",
              special: "",
            },
          ],
        }
      ),

      // Experience
      experience: new fields.SchemaField({
        availableXp: new fields.NumberField({ initial: 0, min: 0 }),
        totalXp: new fields.NumberField({ initial: 0, min: 0 }),
      }),

      // Talents - using ObjectField like custom skills for better update support
      talents: createTalentsField(),

      // Biography
      biography: new fields.SchemaField({
        motivations: new fields.SchemaField({
          strength: new fields.SchemaField({
            title: new fields.StringField({ initial: "" }),
            description: new fields.StringField({ initial: "" }),
          }),
          flaw: new fields.SchemaField({
            title: new fields.StringField({ initial: "" }),
            description: new fields.StringField({ initial: "" }),
          }),
          desire: new fields.SchemaField({
            title: new fields.StringField({ initial: "" }),
            description: new fields.StringField({ initial: "" }),
          }),
          fear: new fields.SchemaField({
            title: new fields.StringField({ initial: "" }),
            description: new fields.StringField({ initial: "" }),
          }),
        }),
        illustration: new fields.StringField({ initial: "" }),
        description: new fields.SchemaField({
          gender: new fields.StringField({ initial: "" }),
          age: new fields.StringField({ initial: "" }),
          height: new fields.StringField({ initial: "" }),
          build: new fields.StringField({ initial: "" }),
          hair: new fields.StringField({ initial: "" }),
          eyes: new fields.StringField({ initial: "" }),
          notableFeatures: new fields.StringField({ initial: "" }),
        }),
        archetypeAbilities: new fields.StringField({ initial: "" }),
        equipment: new fields.SchemaField({
          money: new fields.StringField({ initial: "" }),
          weaponsArmor: new fields.StringField({ initial: "" }),
          personalGear: new fields.StringField({ initial: "" }),
        }),
        criticalInjuries: new fields.ArrayField(
          new fields.SchemaField({
            severities: new fields.ArrayField(new fields.NumberField({ min: 1, max: 4 })),
            result: new fields.StringField({ initial: "" }),
          }),
          {
            initial: [
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
              {
                severities: [],
                result: "",
              },
            ],
          }
        ),
      }),
    };
  }
}
