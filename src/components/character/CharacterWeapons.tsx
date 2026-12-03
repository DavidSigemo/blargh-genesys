import styles from "./CharacterWeapons.module.css";
import type { Weapon } from "../../types/weapon";
import { Fragment } from "react/jsx-runtime";

interface CharacterWeaponsProps {
  weapons: Weapon[];
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function CharacterWeapons({ weapons, onUpdateField }: CharacterWeaponsProps) {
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
        {weapons.map((weapon, index) => (
          <Fragment key={index}>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.name}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.name`, value: e.target.value })
                }
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.skill}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.skill`, value: e.target.value })
                }
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
                value={weapon.damage}
                onChange={(e) =>
                  onUpdateField({ fieldPath: `weapons.${index}.damage`, value: e.target.value })
                }
              />
            </div>
            <div className={styles.weaponField}>
              <input
                type="text"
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
          </Fragment>
        ))}
      </div>
      <div className={styles.weaponButtons}>
        <button
          type="button"
          name="addWeapon"
          onClick={() =>
            onUpdateField({
              fieldPath: `weapons.${weapons.length}`,
              value: { name: "", skill: "", damage: "", crit: "", range: "", special: "" },
            })
          }
        >
          +
        </button>
        <button
          type="button"
          name="removeWeapon"
          onClick={() => onUpdateField({ fieldPath: `weapons`, value: weapons.slice(0, -1) })}
        >
          -
        </button>
      </div>
    </div>
  );
}
