import { TalentTab } from "./TalentsTab/TalentTab";
import { useState } from "react";
import { CharacterHeader } from "./StatsTab/CharacterHeader/CharacterHeader";
import { BiographyEquipmentTab } from "./BiographyEquipmentTab/BiographyEquipmentTab";
import { calculateDicePools } from "../../utils/diceCalculator";
import { useXpCalculation } from "../../hooks/useXpCalculation";
import { calculateSkillRankCost } from "../../utils/xpCalculator";
import { Actor, PlayerSystemData } from "../../types/actor";
import styles from "./CharacterSheet.module.css";
import { PlayerContext } from "@/context/PlayerContext";
import { TopBar } from "./TopBar/TopBar";
import { debugLog } from "@/utils/debug";
import { StatsTab } from "./StatsTab/StatsTab";
import { TabNavigation } from "./TabNavigation";

interface CharacterSheetProps {
  actor: Actor<PlayerSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
  onOpenRoller: (skillData: any) => void;
  onAddSkill: (payload: { category: string; skillKey: string; skillData: any }) => void;
  onRemoveSkill: (payload: { fieldPath: string }) => void;
  onEditImage?: (fieldPath: string) => Promise<void>;
  onRemoveCareer?: () => void;
  onRemoveArchetype?: () => void;
  onRollDiceClick: () => void;
}

export function CharacterSheet({
  actor,
  onUpdateField,
  onOpenRoller,
  onAddSkill,
  onRemoveSkill,
  onEditImage,
  onRemoveCareer,
  onRemoveArchetype,
  onRollDiceClick,
}: CharacterSheetProps) {
  const [currentTab, setCurrentTab] = useState<"stats" | "biography" | "talents">("stats");
  debugLog("Actor", actor);
  const characteristicNames = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];
  const system = actor.system || {};

  // Find career and archetype items - must be before useXpCalculation call
  const careerItem = actor.items?.contents.find((item) => item.type === "career");
  const archetypeItem = actor.items?.contents.find((item) => item.type === "archetype");

  useXpCalculation({
    characteristics: system.characteristics || {},
    skills: system.skills || {},
    talents: system.talents || [],
    availableXp: system.experience?.availableXp || 0,
    currentTotalXp: system.experience?.totalXp || 0,
    onUpdateField,
    archetype: archetypeItem,
    chosenCareerSkills: actor.system.chosenCareerSkills,
    chosenArchetypeSkills: actor.system.chosenArchetypeSkills,
  });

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
    const currentRank = system.skills?.[category]?.[skillKey]?.rank || 0;
    const isCareer = system.skills?.[category]?.[skillKey]?.career || false;

    // If clicking a marked box, set rank to that index; otherwise set to index + 1
    const newRank = boxIndex < currentRank ? boxIndex : boxIndex + 1;

    onUpdateField({ fieldPath, value: newRank, isRankToggle: true });

    // Handle XP refund when decreasing rank
    if (newRank < currentRank) {
      let refund = 0;
      for (let r = newRank + 1; r <= currentRank; r++) {
        refund += calculateSkillRankCost(r, isCareer);
      }
      const newAvailableXp = (system.experience?.availableXp || 0) + refund;
      onUpdateField({ fieldPath: "system.experience.availableXp", value: newAvailableXp });
    }
  };

  const handleOpenRoller = (
    skillData: any,
    skillKey: string,
    category: string,
    customCategory?: string | null
  ) => {
    const targetCategory = customCategory || category;
    onOpenRoller({
      skillName: skillData.name,
      skillPath: `${targetCategory}.${skillKey}`,
      proficiencyDice: skillData.proficiencyDice,
      abilityDice: skillData.abilityDice,
    });
  };

  const handleOpenWeaponRoller = (weaponData: any) => {
    onOpenRoller(weaponData);
  };

  const handleAddSkill = (category: string, skillKey: string, skillData: any) => {
    onAddSkill({ category, skillKey, skillData });
  };

  const handleRemoveSkill = (category: string, skillKey: string) => {
    const fieldPath = `system.skills.${category}.${skillKey}`;
    onRemoveSkill({ fieldPath });
  };

  return (
    <PlayerContext.Provider
      value={{
        actor,
        career: careerItem,
        archetype: archetypeItem,
        chosenCareerSkills: actor.system.chosenCareerSkills,
        chosenArchetypeSkills: actor.system.chosenArchetypeSkills,
        currentTab: "stats",
      }}
    >
      <form className={styles.genesysCharacterSheet} autoComplete="off">
        <TopBar onRollDiceClick={onRollDiceClick} />

        <CharacterHeader
          actor={actor}
          onUpdateField={handleUpdateField}
          onRemoveCareer={onRemoveCareer}
          onRemoveArchetype={onRemoveArchetype}
        />

        <TabNavigation updateCurrentTab={setCurrentTab} />

        <div className={styles.sheetBody}>
          {currentTab === "stats" && (
            <StatsTab
              allDicePools={allDicePools}
              handleUpdateField={handleUpdateField}
              handleRankToggle={handleRankToggle}
              handleOpenRoller={handleOpenRoller}
              handleOpenWeaponRoller={handleOpenWeaponRoller}
              handleAddSkill={handleAddSkill}
              handleRemoveSkill={handleRemoveSkill}
              skillsWithDice={skillsWithDice}
              characteristicNames={characteristicNames}
            />
          )}

          {currentTab === "biography" && (
            <BiographyEquipmentTab
              actor={actor}
              onUpdateField={handleUpdateField}
              onEditImage={onEditImage}
            />
          )}
          {currentTab === "talents" && (
            <TalentTab
              talents={system.talents || []}
              availableXp={system.experience?.availableXp || 0}
              onUpdateField={handleUpdateField}
            />
          )}
        </div>
      </form>
    </PlayerContext.Provider>
  );
}
