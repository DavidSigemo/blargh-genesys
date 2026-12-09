import { SkillRow } from './SkillRow';
import { SkillData } from '../../types/skills';
import styles from './SkillsTable.module.css';

interface SkillTableBodyProps {
  skills: Record<string, SkillData>;
  customSkills?: Record<string, SkillData>;
  category: string;
  customCategory?: string | null;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
  editMode?: boolean;
  onExitEditMode?: (skillKey: string, skillName: string) => void;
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
  editMode = false,
  onExitEditMode,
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
          editMode={editMode}
          onExitEditMode={(skillName) => onExitEditMode?.(skillKey, skillName)}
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
          editMode={editMode}
          onExitEditMode={(skillName) => onExitEditMode?.(skillKey, skillName)}
          onUpdateField={onUpdateField}
          onRankToggle={onRankToggle}
          onOpenRoller={onOpenRoller}
        />
      ))}
    </div>
  );
}
