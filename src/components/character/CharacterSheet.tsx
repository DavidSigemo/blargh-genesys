import { CharacterHeader } from './CharacterHeader';
import { CharacterStats } from './CharacterStats';
import { CharacterCharacteristics } from './CharacterCharacteristics';
import { SkillsContainer } from '../skills/SkillsContainer';
import { calculateDicePools } from '../../utils/diceCalculator';
import styles from './CharacterSheet.module.css';

interface Actor {
  name: string;
  system: {
    species: string;
    career: string;
    player: string;
    soakValue: number;
    wounds: { threshold: number; current: number };
    strain: { threshold: number; current: number };
    defense: { ranged: number; melee: number };
    characteristics: Record<string, number>;
    skills: Record<string, Record<string, any>>;
  };
}

interface CharacterSheetProps {
  actor: Actor;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
  onOpenRoller: (skillData: any) => void;
  onAddSkill: (payload: { category: string; skillKey: string; skillData: any }) => void;
  onRemoveSkill: (payload: { fieldPath: string }) => void;
}

export function CharacterSheet({
  actor,
  onUpdateField,
  onOpenRoller,
  onAddSkill,
  onRemoveSkill,
}: CharacterSheetProps) {
  const characteristicNames = ['brawn', 'agility', 'intellect', 'cunning', 'willpower', 'presence'];
  const system = actor.system || {};

  const allDicePools = calculateDicePools(system.skills || {}, system.characteristics || {});

  const skillsWithDice: Record<string, any> = {
    general: allDicePools.general || {},
    magic: allDicePools.magic || {},
    combat: allDicePools.combat || {},
    social: allDicePools.social || {},
    customKnowledge: allDicePools.customKnowledge || {},
    custom: allDicePools.custom || {},
  } as any;

  const handleUpdateField = (payload: { fieldPath: string; value: any }) => {
    onUpdateField(payload);
  };

  const handleRankToggle = (skillKey: string, boxIndex: number, category: string) => {
    const fieldPath = `system.skills.${category}.${skillKey}.rank`;
    onUpdateField({ fieldPath, value: boxIndex + 1, isRankToggle: true });
  };

  const handleOpenRoller = (skillData: any, skillKey: string, category: string, customCategory?: string | null) => {
    const targetCategory = customCategory || category;
    onOpenRoller({
      skillName: skillData.name,
      skillPath: `${targetCategory}.${skillKey}`,
      proficiencyDice: skillData.proficiencyDice,
      abilityDice: skillData.abilityDice,
    });
  };

  const handleAddSkill = (category: string, skillKey: string, skillData: any) => {
    onAddSkill({ category, skillKey, skillData });
  };

  const handleRemoveSkill = (category: string, skillKey: string) => {
    const fieldPath = `system.skills.${category}.${skillKey}`;
    onRemoveSkill({ fieldPath });
  };

  return (
    <form className={styles['genesysCharacterSheet']} autoComplete="off">
      <CharacterHeader
        actor={actor}
        system={system}
        onUpdateField={handleUpdateField}
      />

      <div className={styles['sheetBody']}>
        <CharacterStats
          soakValue={system.soakValue || 0}
          wounds={system.wounds || { threshold: 0, current: 0 }}
          strain={system.strain || { threshold: 0, current: 0 }}
          defense={system.defense || { ranged: 0, melee: 0 }}
          onUpdateField={handleUpdateField}
        />

        <CharacterCharacteristics
          characteristics={system.characteristics || {}}
          characteristicNames={characteristicNames}
          onUpdateField={handleUpdateField}
        />

        <SkillsContainer
          skillsWithDice={skillsWithDice as any}
          characteristics={characteristicNames}
          onUpdateField={handleUpdateField}
          onRankToggle={handleRankToggle}
          onOpenRoller={handleOpenRoller}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
        />
      </div>
    </form>
  );
}
