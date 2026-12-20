import { Panel } from "@/elements/Panel/Panel";
import { Field } from "@/elements/Field/Field";
import { NumberInput } from "@/elements/NumberInput/NumberInput";
import { Button } from "@/elements/Button/Button";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import classNames from "classnames";
import styles from "./GeneralInfo.module.css";
import { Actor, VehicleSystemData, VehicleGeneral } from "@/types/actor";

export interface GeneralInfoProps {
  actor: Actor<VehicleSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
}

export const GeneralInfo = ({ actor, onUpdateField }: GeneralInfoProps) => {
  const { handling, maxSpeed } = actor.system.general;
  const { navigation } = actor.system.components;

  const handleIncrease = (field: keyof VehicleGeneral) => {
    const currentValue = actor.system.general?.[field] ?? 0;
    onUpdateField({ fieldPath: `system.general.${field}`, value: currentValue + 1 });
  };

  const handleDecrease = (field: keyof VehicleGeneral) => {
    const currentValue = actor.system.general?.[field] || 0;
    onUpdateField({ fieldPath: `system.general.${field}`, value: currentValue - 1 });
  };

  const canIncrease = (field: keyof VehicleGeneral, maxValue: number): boolean => {
    const currentValue = actor.system.general?.[field] || 0;
    if (currentValue >= maxValue) return false;
    return true;
  };

  const canDecrease = (field: keyof VehicleGeneral, minValue: number): boolean => {
    const currentValue = actor.system.general?.[field] || 0;
    if (currentValue <= minValue) return false;
    return true;
  };

  const handlingDisplayValue = navigation ? handling - 3 : handling;
  const handlingDie = " j ".repeat(Math.abs(handlingDisplayValue));

  return (
    <Panel title="General" bodyClassName={styles.row}>
      <div className={styles.fieldColumn}>
        <Field
          label="Handling"
          name="handling"
          hint="Enter the vehicle's handling"
          className={classNames({ [styles.damaged]: navigation })}
        >
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("handling")}
              disabled={!canDecrease("handling", -4)}
            >
              ▼
            </Button>
            <NumberInput
              value={handlingDisplayValue}
              onCommit={(value) => onUpdateField({ fieldPath: "system.general.handling", value })}
              placeholder="Enter handling"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={-4}
              max={4}
              readOnly={navigation}
            />
            <Button
              square
              onClick={() => handleIncrease("handling")}
              disabled={!canIncrease("handling", 4)}
            >
              ▲
            </Button>
          </div>
        </Field>
        {handlingDie.length > 0 && (
          <p className={styles.diceContainer}>
            <span
              className={classNames(styles.diceDisplay, {
                [styles.boost]: handlingDisplayValue > 0,
                [styles.setback]: handlingDisplayValue < 0,
              })}
            >
              {handlingDie}
            </span>
            Add to piloting checks
          </p>
        )}
      </div>

      <div
        className={classNames(styles.fieldColumn, {
          [styles.boost]: actor.system.general?.maxSpeed && actor.system.general?.maxSpeed > 0,
          [styles.setback]: actor.system.general?.maxSpeed && actor.system.general?.maxSpeed < 0,
        })}
      >
        <Field label="Max speed" name="maxSpeed" hint="Enter the vehicle's max speed">
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("maxSpeed")}
              disabled={!canDecrease("maxSpeed", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={maxSpeed}
              onCommit={(value) => onUpdateField({ fieldPath: "system.general.maxSpeed", value })}
              placeholder="Enter max speed"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
            />
            <Button
              square
              onClick={() => handleIncrease("maxSpeed")}
              disabled={!canIncrease("maxSpeed", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
      </div>

      <div
        className={classNames(styles.fieldColumn, {
          [styles.boost]: actor.system.general?.silhouette && actor.system.general?.silhouette > 0,
          [styles.setback]:
            actor.system.general?.silhouette && actor.system.general?.silhouette < 0,
        })}
      >
        <Field label="Silhouette" name="silhouette" hint="Enter the vehicle's silhouette">
          <div className={styles.numberContainer}>
            <Button
              square
              onClick={() => handleDecrease("silhouette")}
              disabled={!canDecrease("silhouette", 0)}
            >
              ▼
            </Button>
            <NumberInput
              value={actor.system.general?.silhouette}
              onCommit={(value) => onUpdateField({ fieldPath: "system.general.silhouette", value })}
              placeholder="Enter silhouette"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              min={0}
            />
            <Button
              square
              onClick={() => handleIncrease("silhouette")}
              disabled={!canIncrease("silhouette", 999)}
            >
              ▲
            </Button>
          </div>
        </Field>
      </div>
    </Panel>
  );
};
