import { SkillRow } from './SkillRow';
import styles from './SkillsTable.module.css';

interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

interface SkillTableBodyProps {
  skills: Record<string, SkillData>;
  customSkills?: Record<string, SkillData>;
  category: string;
  customCategory?: string | null;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  onOpenRoller: (skillData: any, skillKey: string, category: string, customCategory?: string | null) => void;
}

export function SkillTableBody({
  skills,
  customSkills = {},
  category,
  customCategory = null,
  characteristics,
  isCustom = false,
  isCustomKnowledge = false,
  onUpdateField,
  onRankToggle,
  onOpenRoller,
}: SkillTableBodyProps) {
  return (
    <div className={styles['skillTableBody']}>
      {Object.entries(skills).map(([skillKey, skill]) => (
        <SkillRow
          key={skillKey}
          skill={skill}
          skillKey={skillKey}
          category={category}
          characteristics={characteristics}
          isCustom={isCustom}
          isCustomKnowledge={isCustomKnowledge}
          customCategory={customCategory}
          onUpdateField={onUpdateField}
          onRankToggle={onRankToggle}
          onOpenRoller={onOpenRoller}
        />
      ))}

      {Object.entries(customSkills).map(([skillKey, skill]) => (
        <SkillRow
          key={`custom-${skillKey}`}
          skill={skill}
          skillKey={skillKey}
          category={customCategory || category}
          characteristics={characteristics}
          isCustom={isCustom}
          isCustomKnowledge={isCustomKnowledge}
          customCategory={customCategory}
          onUpdateField={onUpdateField}
          onRankToggle={onRankToggle}
          onOpenRoller={onOpenRoller}
        />
      ))}
    </div>
  );
}
