const SKILLS = {
  general: [
    { name: "Alchemy", characteristic: "intellect" },
    { name: "Astrocartography", characteristic: "intellect" },
    { name: "Athletics", characteristic: "brawn" },
    { name: "Computers", characteristic: "intellect" },
    { name: "Cool", characteristic: "presence" },
    { name: "Coordination", characteristic: "agility" },
    { name: "Discipline", characteristic: "willpower" },
    { name: "Driving", characteristic: "agility" },
    { name: "Mechanics", characteristic: "intellect" },
    { name: "Medicine", characteristic: "intellect" },
    { name: "Operating", characteristic: "intellect" },
    { name: "Perception", characteristic: "cunning" },
    { name: "Piloting", characteristic: "agility" },
    { name: "Resilience", characteristic: "brawn" },
    { name: "Riding", characteristic: "agility" },
    { name: "Skulduggery", characteristic: "cunning" },
    { name: "Stealth", characteristic: "agility" },
    { name: "Streetwise", characteristic: "cunning" },
    { name: "Survival", characteristic: "cunning" },
    { name: "Vigilance", characteristic: "willpower" },
  ],
  magic: [
    { name: "Arcana", characteristic: "intellect" },
    { name: "Divine", characteristic: "willpower" },
    { name: "Primal", characteristic: "cunning" },
  ],
  combat: [
    { name: "Brawl", characteristic: "brawn" },
    { name: "Gunnery", characteristic: "agility" },
    { name: "Melee", characteristic: "brawn" },
    { name: "Melee (Light)", characteristic: "brawn" },
    { name: "Melee (Heavy)", characteristic: "brawn" },
    { name: "Ranged", characteristic: "agility" },
    { name: "Ranged (Heavy)", characteristic: "agility" },
    { name: "Ranged (Light)", characteristic: "agility" },
  ],
  social: [
    { name: "Charm", characteristic: "presence" },
    { name: "Coercion", characteristic: "willpower" },
    { name: "Deception", characteristic: "cunning" },
    { name: "Leadership", characteristic: "presence" },
    { name: "Negotiation", characteristic: "presence" },
  ],
  knowledge: [{ name: "Knowledge", characteristic: "intellect" }],
};

const CUSTOM_SKILLS = [
  { name: "", characteristic: "brawn" },
  { name: "", characteristic: "agility" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "cunning" },
];

const CUSTOM_KNOWLEDGE_SKILLS = [
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" },
  { name: "", characteristic: "intellect" },
];

function createSkillField(skillList: Array<{ name: string; characteristic: string }>) {
  const fields = (foundry as any).data.fields;
  const schema: Record<string, any> = {};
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

function createCustomSkillField(skillList: Array<{ name: string; characteristic: string }>) {
  const fields = (foundry as any).data.fields;
  const schema: Record<string, any> = {};
  skillList.forEach((skill, index) => {
    const key = `custom-${index + 1}`;
    schema[key] = new fields.SchemaField({
      name: new fields.StringField({ initial: skill.name }),
      characteristic: new fields.StringField({ initial: skill.characteristic }),
      rank: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new fields.BooleanField({ initial: false }),
    });
  });
  return new fields.SchemaField(schema);
}

function createCustomKnowledgeField(skillList: Array<{ name: string; characteristic: string }>) {
  const fields = (foundry as any).data.fields;
  const schema: Record<string, any> = {};
  skillList.forEach((skill, index) => {
    const key = `custom-knowledge-${index + 1}`;
    schema[key] = new fields.SchemaField({
      name: new fields.StringField({ initial: skill.name }),
      characteristic: new fields.StringField({ initial: skill.characteristic }),
      rank: new fields.NumberField({ initial: 0, min: 0, max: 5 }),
      career: new fields.BooleanField({ initial: false }),
    });
  });
  return new fields.SchemaField(schema);
}

export class GenesysCharacterData extends (foundry as any).abstract.TypeDataModel {
  static defineSchema() {
    const fields = (foundry as any).data.fields;
    return {
      // Character Info
      species: new fields.StringField({ initial: "" }),
      career: new fields.StringField({ initial: "" }),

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
        knowledge: createSkillField(SKILLS.knowledge),
        customKnowledge: createCustomKnowledgeField(CUSTOM_KNOWLEDGE_SKILLS),
        custom: createCustomSkillField(CUSTOM_SKILLS),
      }),
    };
  }
}
