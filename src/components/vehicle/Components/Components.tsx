import { Panel } from "@/elements/Panel/Panel";
import { VehicleComponents } from "../../../types/actor";
import { Field } from "@/elements/Field/Field";
import styles from "./Components.module.css";

export interface ComponentsProps {
  components: VehicleComponents;
  onChange?: (field: keyof VehicleComponents, value: boolean) => void;
}

export const Components = ({ components, onChange }: ComponentsProps) => {
  const { brakes, defenses, hull, navigation, propulsion, weapons } = components;

  return (
    <Panel title="Damaged Components" bodyClassName={styles.componentsPanel}>
      <div className={styles.componentGroup}>
        <Field label="Brakes" className={styles.field}>
          <input
            type="checkbox"
            checked={brakes}
            readOnly={!onChange}
            onChange={(e) => onChange?.("brakes", e.target.checked)}
          />
        </Field>
        <Field label="Defenses" className={styles.field}>
          <input
            type="checkbox"
            checked={defenses}
            readOnly={!onChange}
            onChange={(e) => onChange?.("defenses", e.target.checked)}
          />
        </Field>
        <Field label="Hull" className={styles.field}>
          <input
            type="checkbox"
            checked={hull}
            readOnly={!onChange}
            onChange={(e) => onChange?.("hull", e.target.checked)}
          />
        </Field>
      </div>
      <div className={styles.componentGroup}>
        <Field label="Navigation" className={styles.field}>
          <input
            type="checkbox"
            checked={navigation}
            readOnly={!onChange}
            onChange={(e) => onChange?.("navigation", e.target.checked)}
          />
        </Field>
        <Field label="Propulsion" className={styles.field}>
          <input
            type="checkbox"
            checked={propulsion}
            readOnly={!onChange}
            onChange={(e) => onChange?.("propulsion", e.target.checked)}
          />
        </Field>
        <Field label="Weapons" className={styles.field}>
          <input
            type="checkbox"
            checked={weapons}
            readOnly={!onChange}
            onChange={(e) => onChange?.("weapons", e.target.checked)}
          />
        </Field>
      </div>
    </Panel>
  );
};
