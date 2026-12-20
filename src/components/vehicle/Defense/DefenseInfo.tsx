import { Panel } from "@/elements/Panel/Panel";
import { Field } from "@/elements/Field/Field";
import { NumberInput } from "@/elements/NumberInput/NumberInput";
import { Button } from "@/elements/Button/Button";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import classNames from "classnames";
import styles from "./DefenseInfo.module.css";
import { Actor, VehicleSystemData, VehicleDefense } from "@/types/actor";

export interface DefenseInfoProps {
  actor: Actor<VehicleSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
}

export const DefenseInfo = ({ actor, onUpdateField }: DefenseInfoProps) => {
  const { defense, armor, hullTraumaThreshold, systemStrainThreshold } = actor.system.defense || {};
  const { defenses: defenseComponent, hull: hullComponent } = actor.system.components;
  const handleIncrease = (field: keyof VehicleDefense) => {
    const currentValue = actor.system.defense?.[field] ?? 0;
    onUpdateField({ fieldPath: `system.defense.${field}`, value: currentValue + 1 });
  };

  const handleDecrease = (field: keyof VehicleDefense) => {
    const currentValue = actor.system.defense?.[field] || 0;
    onUpdateField({ fieldPath: `system.defense.${field}`, value: currentValue - 1 });
  };

  const canIncrease = (field: keyof VehicleDefense, maxValue: number): boolean => {
    const currentValue = actor.system.defense?.[field] || 0;
    if (currentValue >= maxValue) return false;
    return true;
  };

  const canDecrease = (field: keyof VehicleDefense, minValue: number): boolean => {
    const currentValue = actor.system.defense?.[field] || 0;
    if (currentValue <= minValue) return false;
    return true;
  };

  const defenseDisplayValue = defenseComponent ? 0 : defense;
  const defenseDie = " j ".repeat(Math.abs(defenseDisplayValue ?? 0));
  const armorDisplayValue = hullComponent ? 0 : armor;

  return (
    <Panel title="Defense" bodyClassName={styles.row}>
      <div className={styles.fieldColumn}>
        <Field
          label="Defense"
          name="defense"
          hint="Enter the vehicle's defense"
          className={classNames({ [styles.damaged]: defenseComponent })}
        >
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("defense")}
              disabled={!canDecrease("defense", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={defenseDisplayValue}
              onCommit={(value) => onUpdateField({ fieldPath: "system.defense.defense", value })}
              placeholder="Enter defense"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
              max={999}
            />
            <Button
              square
              onClick={() => handleIncrease("defense")}
              disabled={!canIncrease("defense", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
        {defenseDie.length > 0 && (
          <p className={styles.diceContainer}>
            <span
              className={classNames(styles.diceDisplay, {
                [styles.setback]: defenseDisplayValue > 0,
              })}
            >
              {defenseDie}
            </span>
            Opponent adds to attacks against this vehicle
          </p>
        )}
      </div>

      <div className={classNames(styles.fieldColumn)}>
        <Field
          label="Armor"
          name="armor"
          hint="Enter the vehicle's armor"
          className={classNames({ [styles.damaged]: hullComponent })}
        >
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("armor")}
              disabled={!canDecrease("armor", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={armorDisplayValue}
              onCommit={(value) => onUpdateField({ fieldPath: "system.defense.armor", value })}
              placeholder="Enter armor"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
            />
            <Button
              square
              onClick={() => handleIncrease("armor")}
              disabled={!canIncrease("armor", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
      </div>

      <div className={classNames(styles.fieldColumn)}>
        <Field
          label="Hull trauma threshold"
          name="hullTraumaThreshold"
          hint="Enter the vehicle's hull trauma threshold"
        >
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("hullTraumaThreshold")}
              disabled={!canDecrease("hullTraumaThreshold", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={hullTraumaThreshold}
              onCommit={(value) =>
                onUpdateField({ fieldPath: "system.defense.hullTraumaThreshold", value })
              }
              placeholder="Enter hull trauma threshold"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
            />
            <Button
              square
              onClick={() => handleIncrease("hullTraumaThreshold")}
              disabled={!canIncrease("hullTraumaThreshold", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
      </div>

      <div className={classNames(styles.fieldColumn)}>
        <Field
          label="System strain threshold"
          name="systemStrainThreshold"
          hint="Enter the vehicle's system strain threshold"
        >
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("systemStrainThreshold")}
              disabled={!canDecrease("systemStrainThreshold", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={systemStrainThreshold}
              onCommit={(value) =>
                onUpdateField({ fieldPath: "system.defense.systemStrainThreshold", value })
              }
              placeholder="Enter system strain threshold"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
            />
            <Button
              square
              onClick={() => handleIncrease("systemStrainThreshold")}
              disabled={!canIncrease("systemStrainThreshold", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
      </div>
    </Panel>
  );
};
