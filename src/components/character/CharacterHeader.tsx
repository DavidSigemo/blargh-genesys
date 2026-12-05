import { SystemData } from "../../types/actor";
import { TextInput } from "../../elements/TextInput/TextInput";
import { Field } from "../../elements/Field/Field";
import { Button } from "../../elements/Button/Button";
import styles from "./CharacterSheet.module.css";

interface CharacterHeaderProps {
  actor: { name: string };
  system: SystemData;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRemoveCareer?: () => void;
  onRemoveArchetype?: () => void;
}

const HEADER_FIELDS = [
  { id: "charName", label: "Character Name", fieldPath: "name" },
  { id: "species", label: "Species/Archetype", fieldPath: "system.species" },
  { id: "player", label: "Player", fieldPath: "system.player" },
] as const;

export function CharacterHeader({
  actor,
  system,
  onUpdateField,
  onRemoveCareer,
  onRemoveArchetype,
}: CharacterHeaderProps) {
  const values: Record<(typeof HEADER_FIELDS)[number]["id"], string> = {
    charName: actor.name,
    species: system.species ?? "",
    player: system.player ?? "",
  };

  const careerName = system.career ?? "";
  const archetypeName = system.species ?? "";

  return (
    <div className={styles["sheetHeader"]}>
      <div className={styles["headerRow"]}>
        {HEADER_FIELDS.map(({ id, label, fieldPath }) => (
          <Field key={id} label={label} className={styles["headerField"]}>
            <TextInput
              id={id}
              value={values[id]}
              onCommit={(value) => onUpdateField({ fieldPath, value })}
            />
          </Field>
        ))}

        <Field label="Career" className={styles["headerField"]}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <TextInput
              id="career"
              value={careerName}
              onCommit={(value) => onUpdateField({ fieldPath: "system.career", value })}
              disabled={true}
            />
            {careerName && onRemoveCareer && (
              <Button
                variant="secondary"
                size="sm"
                square
                title="Remove Career"
                onClick={onRemoveCareer}
              >
                ✕
              </Button>
            )}
          </div>
        </Field>

        <Field label="Archetype" className={styles["headerField"]}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <TextInput
              id="archetype"
              value={archetypeName}
              onCommit={() => {}}
              disabled={true}
            />
            {archetypeName && onRemoveArchetype && (
              <Button
                variant="secondary"
                size="sm"
                square
                title="Remove Archetype"
                onClick={onRemoveArchetype}
              >
                ✕
              </Button>
            )}
          </div>
        </Field>
      </div>
    </div>
  );
}
