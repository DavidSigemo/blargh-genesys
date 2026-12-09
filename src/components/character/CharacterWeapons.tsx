import styles from "./CharacterWeapons.module.css";
import type { Weapon } from "../../types/weapon";
import { Fragment } from "react/jsx-runtime";
import { SkillWithDice } from "@/utils/diceCalculator";
import { getSkillName } from "@/js/data/skills";
import type { Talent } from "../../types/talent";
import { Button } from "../../elements/Button/Button";
import { TextInput } from "../../elements/TextInput/TextInput";
import { NumberInput } from "../../elements/NumberInput/NumberInput";
import { Select } from "../../elements/Select/Select";
import { Panel } from "../../elements/Panel/Panel";
import { useState } from "react";

/**
 * Cleans up weapon damage: a fixed number ("5") or a Brawn bonus ("+3").
 * Empty or "+" becomes "0", and anything after the leading number is dropped.
 */
export function sanitizeDamage(value: string): string {
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "+") return "0";
  if (/^(\+)?\d+$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/^(\+)?(\d+)/);
  return match ? (match[1] || "") + match[2] : "0";
}

/** Crit is stored as text, with "" meaning not set. */
function parseCrit(crit: string): number | null {
  const parsed = parseInt(crit, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

interface CharacterWeaponsProps {
  weapons: Weapon[];
  combatSkills: Record<string, SkillWithDice>;
  brawn: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onOpenRoller?: (weaponData: any) => void;
}

export function CharacterWeapons({
  weapons,
  combatSkills,
  brawn,
  onUpdateField,
  onOpenRoller,
}: CharacterWeaponsProps) {
  // Draft state initialized empty, then becomes the single source of truth
  // No external syncing - values can only change via user input in this component
  const [draftValues, setDraftValues] = useState<Record<string, string>>(() => ({}));

  const getDraftValue = (index: number, field: string) => {
    const key = `${index}-${field}`;
    return draftValues[key] ?? weapons[index]?.[field as keyof Weapon] ?? "";
  };

  const setDraftValue = (index: number, field: string, value: string) => {
    setDraftValues((prev: Record<string, string>) => ({
      ...prev,
      [`${index}-${field}`]: value,
    }));
  };
  const handleWeaponAttack = (weapon: Weapon) => {
    if (onOpenRoller) {
      const skillData = combatSkills[weapon.skill];
      if (skillData) {
        onOpenRoller({
          weaponName: weapon.name,
          skillName: weapon.skill,
          proficiencyDice: skillData.proficiencyDice,
          abilityDice: skillData.abilityDice,
          damageFormula: weapon.damage,
          brawn: brawn,
          critThreshold: parseInt(weapon.crit) || 0,
        });
      }
    }
  };

  const updateWeapon = (index: number, property: keyof Weapon, value: string) =>
    onUpdateField({ fieldPath: `weapons.${index}.${property}`, value });

  const skillOptions = Object.keys(combatSkills).map((skill) => ({
    value: skill,
    label: getSkillName(skill),
  }));

  return (
    <Panel
      title="Weapons"
      className={styles.weaponsSection}
      bodyClassName={styles.weaponList}
      actions={
        <>
          <Button
            square
            size="sm"
            name="addWeapon"
            title="Add weapon"
            onClick={() => {
              // return onUpdateField({
              //   fieldPath: `weapons.${weapons.length}`,
              //   value: { name: "", skill: "", damage: "", crit: "", range: "", special: "" },
              // });
              return onUpdateField({
                fieldPath: `talents.0`,
                value: {
                  name: "Tier 1 talent asdf",
                  activation: true,
                  ranked: false,
                  ranks: 1,
                  rules: "asdf",
                  tier: 1,
                } as Talent,
              });
            }}
          >
            +
          </Button>
          <Button
            square
            size="sm"
            name="removeWeapon"
            title="Remove last weapon"
            onClick={() => onUpdateField({ fieldPath: `weapons`, value: weapons.slice(0, -1) })}
          >
            -
          </Button>
        </>
      }
    >
      <h3 className={styles.weaponListHeader}>Weapon</h3>
      <h3 className={styles.weaponListHeader}>Skill</h3>
      <h3 className={styles.weaponListHeader}>Damage</h3>
      <h3 className={styles.weaponListHeader}>Crit</h3>
      <h3 className={styles.weaponListHeader}>Range</h3>
      <h3 className={styles.weaponListHeader}>Special</h3>
      <h3 className={styles.weaponListHeader}></h3>
      {weapons.map((weapon, index) => (
        <Fragment key={index}>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Weapon name"
              value={getDraftValue(index, "name")}
              onChange={(value) => setDraftValue(index, "name", value)}
              onCommit={(value) => updateWeapon(index, "name", value)}
              placeholder="Weapon name"
            />
          </div>
          <div className={styles.weaponField}>
            <Select
              aria-label="Weapon skill"
              className={styles.weaponSkill}
              value={weapon.skill}
              options={skillOptions}
              onCommit={(value) => updateWeapon(index, "skill", value)}
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Damage"
              value={getDraftValue(index, "damage")}
              onChange={(value) => setDraftValue(index, "damage", value)}
              normalize={sanitizeDamage}
              onCommit={(value) => updateWeapon(index, "damage", value)}
              placeholder="5 or +3"
            />
          </div>
          <div className={styles.weaponField}>
            <NumberInput
              aria-label="Crit"
              value={parseCrit(weapon.crit)}
              min={0}
              allowEmpty
              onCommit={(value) => updateWeapon(index, "crit", value === null ? "" : String(value))}
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Range"
              value={getDraftValue(index, "range")}
              onChange={(value) => setDraftValue(index, "range", value)}
              onCommit={(value) => updateWeapon(index, "range", value)}
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Special"
              value={getDraftValue(index, "special")}
              onChange={(value) => setDraftValue(index, "special", value)}
              onCommit={(value) => updateWeapon(index, "special", value)}
            />
          </div>
          <div className={styles.weaponField}>
            <Button
              variant="primary"
              className={styles.attackButton}
              onClick={() => handleWeaponAttack(weapon)}
            >
              Attack
            </Button>
          </div>
        </Fragment>
      ))}
    </Panel>
  );
}
