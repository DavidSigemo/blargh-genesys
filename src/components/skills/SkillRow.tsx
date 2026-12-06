import { DicePool } from "../dice/DicePool";
import { RankSelector } from "./RankSelector";
import { CharacteristicSelect } from "./CharacteristicSelect";
import { SkillData } from "../../types/skills";
import styles from "./SkillRow.module.css";
import { useContext } from "react";
import { ItemContext } from "@/context/ItemContext";
interface SkillRowProps {
  skill: SkillData;
  skillKey: string;
  category: string;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
  customCategory?: string | null;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  onOpenRoller: (
    skillData: any,
    skillKey: string,
    category: string,
    customCategory?: string | null
  ) => void;
}

export function SkillRow({
  skill,
  skillKey,
  category,
  characteristics,
  isCustom = false,
  isCustomKnowledge = false,
  customCategory = null,
  onUpdateField,
  onRankToggle,
  onOpenRoller,
}: SkillRowProps) {
  const targetCategory = customCategory || category;
  const proficiencyDice = skill.proficiencyDice || 0;
  const abilityDice = skill.abilityDice || 0;

  const {
    career: career,
    chosenCareerSkills,
    chosenArchetypeSkills,
  } = useContext(ItemContext) || {};

  const isCareerSkill = career && career.system.careerSkills.includes(skill.name);

  const frozenSkillRanks =
    (chosenCareerSkills || []).filter((skillName) => skillName === skill.name).length +
    (chosenArchetypeSkills?.filter((skillName) => skillName === skill.name).length || 0);

  return (
    <div className={styles.skillRow}>
      <div className={styles.skillName}>
        <span
          className={styles.skillNameClickable}
          onClick={() => onOpenRoller(skill, skillKey, category, customCategory)}
        >
          {skill.name}
        </span>
      </div>
      <div className={styles.skillChar}>
        <CharacteristicSelect
          characteristic={skill.characteristic}
          characteristics={characteristics}
          isEditable={isCustom || isCustomKnowledge}
          onChange={(fieldPath, value) => onUpdateField({ fieldPath, value })}
          fieldPath={`system.skills.${targetCategory}.${skillKey}.characteristic`}
        />
      </div>
      <div className={styles.skillDice}>
        <DicePool proficiencyDice={proficiencyDice} abilityDice={abilityDice} />
      </div>
      <div className={styles.skillCareer}>
        <input
          type="checkbox"
          checked={skill.career || false}
          onChange={(e) =>
            onUpdateField({
              fieldPath: `system.skills.${targetCategory}.${skillKey}.career`,
              value: e.target.checked,
            })
          }
          disabled={isCareerSkill}
        />
      </div>
      <RankSelector
        rank={skill.rank || 0}
        skillKey={skillKey}
        category={targetCategory}
        isCareer={skill.career || false}
        onRankToggle={onRankToggle}
        disabledSkillRanks={frozenSkillRanks}
      />
    </div>
  );
}
