import { useState } from "react";
import { TalentTab } from "../talents/TalentTab";
import { CharacterHeader } from "./CharacterHeader";
import { CharacterStats } from "./CharacterStats";
import { CharacterCharacteristics } from "./CharacterCharacteristics";
import { SkillsContainer } from "../skills/SkillsContainer";
import { BiographyEquipmentTab } from "./BiographyEquipmentTab";
import { calculateDicePools } from "../../utils/diceCalculator";
import { Actor } from "../../types/actor";
import styles from "./CharacterSheet.module.css";
import { CharacterWeapons } from "./CharacterWeapons";
import { CharacterExperience } from "./CharacterExperience";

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
  const [activeTab, setActiveTab] = useState<"stats" | "biography" | "talents">(() => {
    const saved = localStorage.getItem("characterSheetActiveTab");
    return (saved as "stats" | "biography" | "talents") || "stats";
  });

  const handleTabChange = (tab: "stats" | "biography" | "talents") => {
    setActiveTab(tab);
    localStorage.setItem("characterSheetActiveTab", tab);
  };

  const characteristicNames = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];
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
    <form className={styles["genesysCharacterSheet"]} autoComplete="off">
      <CharacterHeader actor={actor} system={system} onUpdateField={handleUpdateField} />

      <div className={styles["tabNavigation"]}>
        <button
          type="button"
          className={`${styles["tabButton"]} ${activeTab === "stats" ? styles["active"] : ""}`}
          onClick={() => handleTabChange("stats")}
        >
          Stats & Skills
        </button>
        <button
          type="button"
          className={`${styles["tabButton"]} ${activeTab === "biography" ? styles["active"] : ""}`}
          onClick={() => handleTabChange("biography")}
        >
          Biography & Equipment
        </button>
        <button
          type="button"
          className={`${styles["tabButton"]} ${activeTab === "talents" ? styles["active"] : ""}`}
          onClick={() => handleTabChange("talents")}
        >
          Talents
        </button>
      </div>

      <div className={styles["sheetBody"]}>
        {activeTab === "stats" && (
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

            <CharacterWeapons
              weapons={system.weapons || []}
              combatSkills={allDicePools.combat || {}}
              brawn={system.characteristics?.brawn || 0}
              onUpdateField={handleUpdateField}
              onOpenRoller={handleOpenWeaponRoller}
            />

            <CharacterExperience
              experience={system.experience || { totalXp: 0, availableXp: 0 }}
              onChangeAvailableXp={(amount) => {
                handleUpdateField({ fieldPath: "system.experience.availableXp", value: amount });
                const totalXp = system.experience?.totalXp || 0;
                if (totalXp < amount) {
                  handleUpdateField({ fieldPath: "system.experience.totalXp", value: amount });
                }
              }}
            />
          </div>
        )}

        {activeTab === "biography" && (
          <div key="biography-tab">
            <BiographyEquipmentTab
              actor={actor}
              onUpdateField={handleUpdateField}
              onEditImage={onEditImage}
            />
          </div>
        )}
        {activeTab === "talents" && (
          <div key="talents-tab">
            <TalentTab
              talents={system.talents || []}
              xp={system.experience?.availableXp || 0}
              onUpdateField={handleUpdateField}
            />
          </div>
        )}
      </div>
    </form>
  );
}
