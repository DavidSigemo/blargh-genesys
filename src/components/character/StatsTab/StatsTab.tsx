import { PermissionGate } from "@/components/shared/PermissionGate";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { useContext } from "react";
import { CharacterStats } from "./CharacterStats/CharacterStats";
import { PlayerContext } from "@/context/PlayerContext";
import { CharacterCharacteristics } from "./CharacterCharacteristics/CharacterCharacteristics";
import { SkillsContainer } from "@/components/skills/SkillsContainer";
import { CharacterWeapons } from "./CharacterWeapons/CharacterWeapons";
import { CharacterExperience } from "./CharacterExperience/CharacterExperience";

export interface StatsTabProps {
  handleUpdateField: (payload: { fieldPath: string; value: any }) => void;
  handleRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  handleOpenRoller: (
    skillData: any,
    skillKey: string,
    category: string,
    customCategory?: string | null
  ) => void;
  handleOpenWeaponRoller: (args: any) => void;
  handleAddSkill: (category: string, skillKey: string, skillData: any) => void;
  handleRemoveSkill: (category: string, skillKey: string) => void;
  skillsWithDice: any;
  characteristicNames: string[];
  allDicePools: any;
}

export function StatsTab({
  handleUpdateField,
  handleRankToggle,
  handleOpenRoller,
  handleOpenWeaponRoller,
  handleAddSkill,
  handleRemoveSkill,
  skillsWithDice,
  characteristicNames,
  allDicePools,
}: StatsTabProps) {
  const { actor } = useContext(PlayerContext) || {};
  const system = actor?.system || {};

  if (!actor || !system) return null;

  return (
    <div key="stats-tab">
      <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Limited}>
        <CharacterStats
          soakValue={system.soakValue || 0}
          wounds={system.wounds || { threshold: 0, current: 0 }}
          strain={system.strain || { threshold: 0, current: 0 }}
          defense={system.defense || { ranged: 0, melee: 0 }}
          brawn={system.characteristics?.brawn || 0}
          willpower={system.characteristics?.willpower || 0}
          onUpdateField={handleUpdateField}
        />
      </PermissionGate>

      <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Observer}>
        <CharacterCharacteristics
          characteristics={system.characteristics || {}}
          characteristicNames={characteristicNames}
          onUpdateField={handleUpdateField}
          availableXp={system.experience?.availableXp || 0}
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

        <CharacterWeapons
          weapons={system.weapons || []}
          combatSkills={allDicePools.combat || {}}
          brawn={system.characteristics?.brawn || 0}
          onUpdateField={handleUpdateField}
          onOpenRoller={handleOpenWeaponRoller}
        />

        <CharacterExperience
          experience={system.experience || { totalXp: 0, availableXp: 0 }}
          onAddXp={(amountToAdd) => {
            const currentAvailable = system.experience?.availableXp || 0;
            const newAvailable = currentAvailable + amountToAdd;
            handleUpdateField({ fieldPath: "system.experience.availableXp", value: newAvailable });
            const totalXp = system.experience?.totalXp || 0;
            if (totalXp < newAvailable) {
              handleUpdateField({ fieldPath: "system.experience.totalXp", value: newAvailable });
            }
          }}
        />
      </PermissionGate>
    </div>
  );
}
