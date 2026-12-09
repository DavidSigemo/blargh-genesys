export interface ArchetypeSystem extends Record<string, unknown> {
  description: string;
  characteristics: Record<string, number>;
  woundThresholdBase: number;
  strainThresholdBase: number;
  startingExperience: number;
  startingSkills: {
    description: string;
    skills: string[];
    skillOptions: string[];
    ranksEach: number;
    chooseFromNonCareerSkills: number;
  };
  ability: {
    name: string;
    description: string;
  };
  notes: string;
}

export interface Archetype extends Item<ArchetypeSystem> {
  type: "archetype";
}