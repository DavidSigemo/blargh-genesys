import { SkillsTable } from './SkillsTable';
import styles from './SkillsContainer.module.css';

interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

interface SkillsByCategory {
  general: Record<string, SkillData>;
  magic: Record<string, SkillData>;
  combat: Record<string, SkillData>;
  social: Record<string, SkillData>;
  customKnowledge: Record<string, SkillData>;
  custom: Record<string, SkillData>;
}

interface SkillsContainerProps {
  skillsWithDice: SkillsByCategory;
  characteristics: string[];
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  onOpenRoller: (skillData: SkillData, skillKey: string, category: string, customCategory?: string | null) => void;
  onAddSkill: (category: string, skillKey: string, skillData: SkillData) => void;
  onRemoveSkill: (category: string, skillKey: string) => void;
}

export function SkillsContainer({
  skillsWithDice,
  characteristics,
  onUpdateField,
  onRankToggle,
  onOpenRoller,
  onAddSkill,
  onRemoveSkill,
}: SkillsContainerProps) {
  return (
    <div className={styles['skillsSection']}>
      <h2>Skills</h2>
      <div className={styles['skillsColumns']}>
        <div className={styles['skillsColumn']}>
          <SkillsTable
            title="General Skills"
            skills={skillsWithDice.general}
            category="general"
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
          />

          <SkillsTable
            title="Magic Skills"
            skills={skillsWithDice.magic}
            category="magic"
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
          />
        </div>

        <div className={styles['skillsColumn']}>
          <SkillsTable
            title="Combat Skills"
            skills={skillsWithDice.combat}
            category="combat"
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
          />

          <SkillsTable
            title="Social Skills"
            skills={skillsWithDice.social}
            category="social"
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
          />

          <SkillsTable
            title="Knowledge Skills"
            skills={{}}
            customSkills={skillsWithDice.customKnowledge}
            category="knowledge"
            customCategory="customKnowledge"
            isCustomKnowledge
            isCustomCategory
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
            onAddSkill={onAddSkill}
            onRemoveSkill={onRemoveSkill}
          />

          <SkillsTable
            title="Custom Skills"
            skills={skillsWithDice.custom}
            category="custom"
            isCustom
            isCustomCategory
            characteristics={characteristics}
            onUpdateField={onUpdateField}
            onRankToggle={onRankToggle}
            onOpenRoller={onOpenRoller}
            onAddSkill={onAddSkill}
            onRemoveSkill={onRemoveSkill}
          />
        </div>
      </div>
    </div>
  );
}
