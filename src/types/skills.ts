export interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

export interface SkillsByCategory {
  general: Record<string, SkillData>;
  magic: Record<string, SkillData>;
  combat: Record<string, SkillData>;
  social: Record<string, SkillData>;
  customKnowledge: Record<string, SkillData>;
  custom: Record<string, SkillData>;
}
