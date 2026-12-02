import { useState, useRef, useEffect } from 'react';
import { CharacterHeader } from './CharacterHeader';
import { CharacterStats } from './CharacterStats';
import { CharacterCharacteristics } from './CharacterCharacteristics';
import { SkillsContainer } from '../skills/SkillsContainer';
import { BiographyEquipmentTab } from './BiographyEquipmentTab';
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
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export function CharacterSheet({
  actor,
  onUpdateField,
  onOpenRoller,
  onAddSkill,
  onRemoveSkill,
  onEditImage,
}: CharacterSheetProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'biography'>(() => {
    const saved = localStorage.getItem('characterSheetActiveTab');
    return (saved as 'stats' | 'biography') || 'stats';
  });

  const handleTabChange = (tab: 'stats' | 'biography') => {
    setActiveTab(tab);
    localStorage.setItem('characterSheetActiveTab', tab);
  };

  const characteristicNames = ['brawn', 'agility', 'intellect', 'cunning', 'willpower', 'presence'];
  const system = actor.system || {};

  console.log('CharacterSheet rendering, actor:', actor);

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

  try {
    return (
      <form className={styles['genesysCharacterSheet']} autoComplete="off">
        <CharacterHeader
          actor={actor}
          system={system}
          onUpdateField={handleUpdateField}
        />

        <div className={styles['tabNavigation']}>
          <button
            type="button"
            className={`${styles['tabButton']} ${activeTab === 'stats' ? styles['active'] : ''}`}
            onClick={() => handleTabChange('stats')}
          >
            Stats & Skills
          </button>
          <button
            type="button"
            className={`${styles['tabButton']} ${activeTab === 'biography' ? styles['active'] : ''}`}
            onClick={() => handleTabChange('biography')}
          >
            Biography & Equipment
          </button>
        </div>

        <div className={styles['sheetBody']}>
          {activeTab === 'stats' && (
            <div key="stats-tab">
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
          )}

          {activeTab === 'biography' && (
            <div key="biography-tab">
              <BiographyEquipmentTab
                actor={actor}
                onUpdateField={handleUpdateField}
                onEditImage={onEditImage}
              />
            </div>
          )}
        </div>
      </form>
    );
  } catch (error) {
    console.error('CharacterSheet render error:', error);
    return <div>Error rendering character sheet: {String(error)}</div>;
  }
}
