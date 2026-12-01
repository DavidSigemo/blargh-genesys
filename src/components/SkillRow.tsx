import { DicePool } from './DicePool';
import { RankSelector } from './RankSelector';
import { CharacteristicSelect } from './CharacteristicSelect';

interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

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
  onOpenRoller: (skillData: any, skillKey: string, category: string, customCategory?: string | null) => void;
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

  return (
    <div className="skill-row">
      <div className="skill-name">
        <span
          className="skill-name-clickable"
          onClick={() => onOpenRoller(skill, skillKey, category, customCategory)}
        >
          {skill.name}
        </span>
      </div>
      <div className="skill-char">
        <CharacteristicSelect
          characteristic={skill.characteristic}
          characteristics={characteristics}
          isEditable={isCustom || isCustomKnowledge}
          onChange={(fieldPath, value) => onUpdateField({ fieldPath, value })}
          fieldPath={`system.skills.${targetCategory}.${skillKey}.characteristic`}
        />
      </div>
      <div className="skill-dice">
        <DicePool proficiencyDice={proficiencyDice} abilityDice={abilityDice} />
      </div>
      <div className="skill-career">
        <input
          type="checkbox"
          className="skill-career-checkbox"
          checked={skill.career || false}
          onChange={(e) =>
            onUpdateField({
              fieldPath: `system.skills.${targetCategory}.${skillKey}.career`,
              value: e.target.checked,
            })
          }
        />
      </div>
      {/* <div className="skill-rank"> */}
        <RankSelector
          rank={skill.rank || 0}
          skillKey={skillKey}
          category={targetCategory}
          onRankToggle={onRankToggle}
        />
      {/* </div> */}
    </div>
  );
}
