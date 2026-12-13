import classNames from "classnames";
import { useEffect, useState } from "react";
import { TalentTab } from "../talents/TalentTab";
import { CharacterHeader } from "./CharacterHeader/CharacterHeader";
import { CharacterStats } from "./CharacterStats";
import { CharacterCharacteristics } from "./CharacterCharacteristics";
import { SkillsContainer } from "../skills/SkillsContainer";
import { BiographyEquipmentTab } from "./BiographyEquipmentTab";
import { calculateDicePools } from "../../utils/diceCalculator";
import { useXpCalculation } from "../../hooks/useXpCalculation";
import { calculateSkillRankCost } from "../../utils/xpCalculator";
import { Actor } from "../../types/actor";
import styles from "./CharacterSheet.module.css";
import { CharacterWeapons } from "./CharacterWeapons/CharacterWeapons";
import { CharacterExperience } from "./CharacterExperience";
import { Button } from "../../elements/Button/Button";
import { ActorContext } from "@/context/ActorContext";
import { TopBar } from "./TopBar/TopBar";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { PermissionGate } from "../shared/PermissionGate";
import { useUserActorPermission } from "@/hooks/useUser";
import { debugLog } from "@/utils/debug";

interface CharacterSheetProps {
  actor: Actor;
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
  const [activeTab, setActiveTab] = useState<"stats" | "biography" | "talents">(() => {
    const saved = localStorage.getItem("characterSheetActiveTab");
    return (saved as "stats" | "biography" | "talents") || "stats";
  });

  const handleTabChange = (tab: "stats" | "biography" | "talents") => {
    setActiveTab(tab);
    localStorage.setItem("characterSheetActiveTab", tab);
  };
  debugLog("Actor", actor);
  const permission = useUserActorPermission({ actor });
  const characteristicNames = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];
  const system = actor.system || {};

  // Find career and archetype items - must be before useXpCalculation call
  const careerItem = actor.items.contents.find((item) => item.type === "career");
  const archetypeItem = actor.items.contents.find((item) => item.type === "archetype");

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

  useEffect(() => {
    if (actor && permission < DocumentOwnershipLevelEnum.Observer) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("stats");
    }
  }, [actor, permission]);

  return (
    <ActorContext.Provider
      value={{
        actor,
        career: careerItem,
        archetype: archetypeItem,
        chosenCareerSkills: actor.system.chosenCareerSkills,
        chosenArchetypeSkills: actor.system.chosenArchetypeSkills,
      }}
    >
      <form className={styles["genesysCharacterSheet"]} autoComplete="off">
        <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Owner}>
          <TopBar onRollDiceClick={onRollDiceClick} />
        </PermissionGate>

        <CharacterHeader
          actor={actor}
          onUpdateField={handleUpdateField}
          onRemoveCareer={onRemoveCareer}
          onRemoveArchetype={onRemoveArchetype}
        />

        <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Observer}>
          <div className={styles["tabNavigation"]}>
            <Button
              variant="ghost"
              size="lg"
              className={classNames(styles["tabButton"], {
                [styles["active"]]: activeTab === "stats",
              })}
              onClick={() => handleTabChange("stats")}
              permissionToEdit={DocumentOwnershipLevelEnum.Observer}
            >
              Stats & Skills
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className={classNames(styles["tabButton"], {
                [styles["active"]]: activeTab === "biography",
              })}
              onClick={() => handleTabChange("biography")}
              permissionToEdit={DocumentOwnershipLevelEnum.Observer}
            >
              Biography & Equipment
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className={classNames(styles["tabButton"], {
                [styles["active"]]: activeTab === "talents",
              })}
              onClick={() => handleTabChange("talents")}
              permissionToEdit={DocumentOwnershipLevelEnum.Observer}
            >
              Talents
            </Button>
          </div>
        </PermissionGate>
        <div className={styles["sheetBody"]}>
          {activeTab === "stats" && (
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
                    handleUpdateField({
                      fieldPath: "system.experience.availableXp",
                      value: newAvailable,
                    });
                    const totalXp = system.experience?.totalXp || 0;
                    if (totalXp < newAvailable) {
                      handleUpdateField({
                        fieldPath: "system.experience.totalXp",
                        value: newAvailable,
                      });
                    }
                  }}
                />
              </PermissionGate>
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
                availableXp={system.experience?.availableXp || 0}
                onUpdateField={handleUpdateField}
              />
            </div>
          )}
        </div>
      </form>
    </ActorContext.Provider>
  );
}
