import styles from "./CharacterWeapons.module.css";
import type { Weapon } from "../../types/weapon";
import { Fragment } from "react/jsx-runtime";
import { SkillWithDice } from "@/utils/diceCalculator";
import { getSkillName } from "@/js/data/skills";
import type { Talent } from "../../types/talent";
import { Button } from "../../elements/Button";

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

  const validateDamageInput = (value: string): string => {
    // Allow empty string
    if (value === "") return value;
    // Allow just a + for typing
    if (value === "+") return value;
    // Validate: either numbers or +numbers
    if (/^(\+)?\d+$/.test(value)) return value;
    // If invalid, keep the previous value (handled by not updating state)
    return value;
  };

  const handleDamageBlur = (index: number, value: string) => {
    // Sanitize on blur: remove everything except first char if it's + and remaining digits
    let sanitized = value.trim();
    if (sanitized === "" || sanitized === "+") {
      sanitized = "0"; // Default to 0 if empty or just +
    } else if (!/^(\+)?\d+$/.test(sanitized)) {
      // Extract just the number part if it has invalid characters
      const match = sanitized.match(/^(\+)?(\d+)/);
      sanitized = match ? (match[1] || "") + match[2] : "0";
    }
    onUpdateField({ fieldPath: `weapons.${index}.damage`, value: sanitized });
  };

  return (
    <div className={styles.weaponsSection}>
      <h2>Weapons</h2>
      <div className={styles.weaponList}>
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
              <input
                type="text"
                value={weapon.name}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.name`, value: e.target.value })
                }
                placeholder="Weapon name"
              />
            </div>
            <div className={styles.weaponField}>
              <select
                className={styles.weaponSkill}
                value={weapon.skill}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.skill`, value: e.target.value })
                }
              >
                {Object.keys(combatSkills).map((skill) => (
                  <option key={skill} value={skill}>
                    {getSkillName(skill)}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.damage}
                onChange={(e) => {
                  const validated = validateDamageInput(e.target.value);
                  onUpdateField({ fieldPath: `weapons.${index}.damage`, value: validated });
                }}
                onBlur={(e) => handleDamageBlur(index, e.target.value)}
                placeholder="5 or +3"
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="number"
                value={weapon.crit}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.crit`, value: e.target.value })
                }
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.range}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.range`, value: e.target.value })
                }
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.special}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.special`, value: e.target.value })
                }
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
      </div>
      <div className={styles.weaponButtons}>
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
      </div>
    </div>
  );
}
