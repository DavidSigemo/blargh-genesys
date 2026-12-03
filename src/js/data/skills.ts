export const SKILLS = {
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
  knowledge: [],
};

export const CUSTOM_KNOWLEDGE_SKILLS: Array<{ name: string; characteristic: string }> = [
  { name: "Knowledge", characteristic: "intellect" },
];

function buildSkillNameMap(): Record<string, string> {
  const map: Record<string, string> = {};
  Object.values(SKILLS).forEach((skillList) => {
    skillList.forEach((skill) => {
      const key = skill.name.toLowerCase().replace(/\s+/g, "-");
      map[key] = skill.name;
    });
  });
  return map;
}

const SKILL_NAME_MAP = buildSkillNameMap();

export function getSkillName(skillKey: string): string {
  return SKILL_NAME_MAP[skillKey] || skillKey;
}
