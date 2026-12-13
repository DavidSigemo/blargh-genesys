import { Panel } from "@/elements/Panel/Panel";
import { TextArea } from "@/elements/TextArea/TextArea";
import styles from "./Abilities.module.css";

export interface AbilitiesProps {
  abilities?: string;
  getDraftValue: (key: string, fallback?: string) => string;
  setDraftValue: (key: string, value: string) => void;
  handleUpdateField: (fieldPath: string, value: any) => void;
}

export function Abilities({
  abilities,
  getDraftValue,
  setDraftValue,
  handleUpdateField,
}: AbilitiesProps) {
  return (
    <Panel title="Archetype/Species Abilities">
      <TextArea
        aria-label="Archetype/Species Abilities"
        className={styles.textarea}
        value={getDraftValue("archetypeAbilities", abilities || "")}
        onChange={(value) => setDraftValue("archetypeAbilities", value)}
        onCommit={(value) => handleUpdateField("system.biography.archetypeAbilities", value)}
        placeholder="Describe your archetype or species abilities..."
        rows={5}
      />
    </Panel>
  );
}
