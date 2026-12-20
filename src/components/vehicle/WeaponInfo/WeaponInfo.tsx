import { Panel } from "@/elements/Panel/Panel";
import classNames from "classnames";
import { NumberInput } from "@/elements/NumberInput/NumberInput";
import { Button } from "@/elements/Button/Button";
import styles from "./WeaponInfo.module.css";
import { Actor, VehicleSystemData } from "@/types/actor";
import { VehicleWeapon } from "@/types/vehicleWeapon";
import { Fragment } from "react/jsx-runtime";
import { TextInput } from "@/elements/TextInput/TextInput";
import {
  parseCrit,
  sanitizeDamage,
} from "@/components/character/StatsTab/CharacterWeapons/CharacterWeapons";

export interface WeaponInfoProps {
  actor: Actor<VehicleSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
}

export const WeaponInfo = ({ actor, onUpdateField }: WeaponInfoProps) => {
  const { weapons } = actor.system.offense || { weapons: [] };
  const { weapons: weaponsComponent } = actor.system.components;
  const weaponCount = weapons?.length || 0;

  return (
    <Panel
      title="Weapons"
      className={classNames({ [styles.damaged]: weaponsComponent })}
      bodyClassName={styles.weaponList}
      actions={
        <>
          <Button
            square
            size="sm"
            name="addWeapon"
            title="Add weapon"
            onClick={() => {
              return onUpdateField({
                fieldPath: `system.offense.weapons.${weaponCount}`,
                value: {
                  name: `Weapon ${weaponCount + 1}`,
                  damage: "",
                  crit: "",
                  range: "",
                  fireArc: "",
                  special: "",
                } as VehicleWeapon,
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
            onClick={() =>
              onUpdateField({ fieldPath: `system.offense.weapons`, value: weapons?.slice(0, -1) })
            }
            disabled={weaponCount === 0}
          >
            -
          </Button>
        </>
      }
    >
      <h3 className={styles.weaponListHeader}>Weapon</h3>
      <h3 className={styles.weaponListHeader}>Damage</h3>
      <h3 className={styles.weaponListHeader}>Crit</h3>
      <h3 className={styles.weaponListHeader}>Range</h3>
      <h3 className={styles.weaponListHeader}>Fire Arc</h3>
      <h3 className={styles.weaponListHeader}>Special</h3>
      {(weapons ?? []).map((weapon, index) => (
        <Fragment key={index}>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Weapon name"
              value={weapon.name || ""}
              onChange={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.name`, value })
              }
              onCommit={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.name`, value })
              }
              placeholder="Weapon name"
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Damage"
              value={weapon.damage || ""}
              normalize={sanitizeDamage}
              onChange={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.damage`, value })
              }
              onCommit={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.damage`, value })
              }
              placeholder="5 or +3"
            />
          </div>
          <div className={styles.weaponField}>
            <NumberInput
              aria-label="Crit"
              value={parseCrit(weapon.crit || "")}
              min={0}
              allowEmpty
              onCommit={(value) =>
                onUpdateField({
                  fieldPath: `system.offense.weapons.${index}.crit`,
                  value: value === null ? "" : String(value),
                })
              }
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Range"
              value={weapon.range || ""}
              onChange={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.range`, value })
              }
              onCommit={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.range`, value })
              }
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Fire arc"
              value={weapon.fireArc || ""}
              onChange={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.fireArc`, value })
              }
              onCommit={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.fireArc`, value })
              }
            />
          </div>
          <div className={styles.weaponField}>
            <TextInput
              aria-label="Special"
              value={weapon.special || ""}
              onChange={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.special`, value })
              }
              onCommit={(value) =>
                onUpdateField({ fieldPath: `system.offense.weapons.${index}.special`, value })
              }
            />
          </div>
        </Fragment>
      ))}
    </Panel>
  );
};
