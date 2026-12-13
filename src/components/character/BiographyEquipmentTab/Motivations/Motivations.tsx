import { Panel } from "@/elements/Panel/Panel";
import { Field } from "@/elements/Field/Field";
import { TextInput } from "@/elements/TextInput/TextInput";
import { TextArea } from "@/elements/TextArea/TextArea";
import { capitalizeFirst } from "@/utils/stringUtils";
import styles from "./Motivations.module.css";

const MOTIVATIONS = ["strength", "flaw", "desire", "fear"] as const;

export interface MotivationProps {
  motivations: Record<string, { title: string; description: string }>;
  getDraftValue: (key: string, fallback?: string) => string;
  setDraftValue: (key: string, value: string) => void;
  handleUpdateField: (fieldPath: string, value: any) => void;
}

export function Motivations({
  motivations,
  getDraftValue,
  setDraftValue,
  handleUpdateField,
}: MotivationProps) {
  return (
    <Panel title="Motivations" bodyClassName={styles.motivationsGrid}>
      {MOTIVATIONS.map((motivation) => {
        const label = capitalizeFirst(motivation);
        return (
          <div key={motivation} className={styles.motivationItem}>
            <Field label={label}>
              <TextInput
                className={styles.input}
                value={getDraftValue(
                  `motivation-${motivation}`,
                  motivations[motivation]?.title || ""
                )}
                onChange={(value) => setDraftValue(`motivation-${motivation}`, value)}
                onCommit={(value) =>
                  handleUpdateField(`system.biography.motivations.${motivation}.title`, value)
                }
                placeholder={`Enter ${motivation}...`}
              />
            </Field>
            <TextArea
              aria-label={`${label} description`}
              className={styles.textarea}
              value={getDraftValue(
                `motivation-desc-${motivation}`,
                motivations[motivation]?.description || ""
              )}
              onChange={(value) => setDraftValue(`motivation-desc-${motivation}`, value)}
              onCommit={(value) =>
                handleUpdateField(`system.biography.motivations.${motivation}.description`, value)
              }
              placeholder={`Describe your ${motivation}...`}
              rows={3}
            />
          </div>
        );
      })}
    </Panel>
  );
}
