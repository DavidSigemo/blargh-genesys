import { Panel } from "@/elements/Panel/Panel";
import { Field } from "@/elements/Field/Field";
import { TextInput } from "@/elements/TextInput/TextInput";
import { TextArea } from "@/elements/TextArea/TextArea";
import styles from "./CharacterDescription.module.css";

const DESCRIPTION_FIELDS = [
  { key: "gender", label: "Gender" },
  { key: "age", label: "Age" },
  { key: "height", label: "Height" },
  { key: "build", label: "Build" },
  { key: "hair", label: "Hair" },
  { key: "eyes", label: "Eyes" },
] as const;

export interface CharacterDescriptionProps {
  description?: Record<string, string>;
  getDraftValue: (key: string, fallback?: string) => string;
  setDraftValue: (key: string, value: string) => void;
  handleUpdateField: (fieldPath: string, value: any) => void;
}

export function CharacterDescription({
  description,
  getDraftValue,
  setDraftValue,
  handleUpdateField,
}: CharacterDescriptionProps) {
  return (
    <Panel title="Character Description" bodyClassName={styles.fieldStack}>
      <div className={styles.descriptionGrid}>
        {DESCRIPTION_FIELDS.map((field) => (
          <Field key={field.key} label={field.label}>
            <TextInput
              className={styles.input}
              value={getDraftValue(`description-${field.key}`, description?.[field.key] || "")}
              onCommit={(value) =>
                handleUpdateField(`system.biography.description.${field.key}`, value)
              }
              onChange={(value) => setDraftValue(`description-${field.key}`, value)}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          </Field>
        ))}
      </div>
      <Field label="Notable Features">
        <TextArea
          className={styles.textarea}
          value={getDraftValue("description-notableFeatures", description?.notableFeatures || "")}
          onChange={(value) => setDraftValue("description-notableFeatures", value)}
          onCommit={(value) =>
            handleUpdateField("system.biography.description.notableFeatures", value)
          }
          placeholder="Describe any notable features..."
          rows={4}
        />
      </Field>
    </Panel>
  );
}
