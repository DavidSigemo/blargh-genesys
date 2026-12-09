/* eslint-disable react-hooks/set-state-in-effect */
import { Actor } from "../../types/actor";
import { TextInput } from "../../elements/TextInput/TextInput";
import { Field } from "../../elements/Field/Field";
import { Button } from "../../elements/Button/Button";
import styles from "./CharacterHeader.module.css";
import { useContext, useEffect, useState } from "react";
import { ItemContext } from "@/context/ItemContext";

interface CharacterHeaderProps {
  actor: Actor;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRemoveCareer?: () => void;
  onRemoveArchetype?: () => void;
}

export function CharacterHeader({
  actor,
  onUpdateField,
  onRemoveCareer,
  onRemoveArchetype,
}: CharacterHeaderProps) {
  // Draft state initialized once from props, then becomes the single source of truth
  // No external syncing - values can only change via user input in this component
  const [draftName, setDraftName] = useState(() => actor.name);
  const [draftArchetype, setDraftArchetype] = useState(() => actor.system?.species ?? "");
  const [draftCareer, setDraftCareer] = useState(() => actor.system?.career ?? "");
  const [draftPlayer, setDraftPlayer] = useState(() => actor.system?.player ?? "");

  const { career: careerItem, archetype: archetypeItem } = useContext(ItemContext) || {};

  useEffect(() => {
    if (archetypeItem && draftArchetype.length === 0) {
      setDraftArchetype(archetypeItem.name);
    } else if (!archetypeItem && draftArchetype.length > 0) {
      setDraftArchetype("");
    }
    if (careerItem && draftCareer.length === 0) {
      setDraftCareer(careerItem.name);
    } else if (!careerItem && draftCareer.length > 0) {
      setDraftCareer("");
    }
  }, [careerItem, archetypeItem, draftArchetype.length, draftCareer.length]);

  return (
    <div className={styles.sheetHeader}>
      <div className={styles.headerRow}>
        <Field label="Character Name" className={styles.headerField}>
          <TextInput
            id="charName"
            value={draftName}
            onChange={setDraftName}
            onCommit={(value) => onUpdateField({ fieldPath: "name", value })}
          />
        </Field>

        <Field label="Archetype" className={styles.headerField}>
          <div className={styles.fieldWithAction}>
            <TextInput
              id="archetype"
              value={draftArchetype}
              onChange={setDraftArchetype}
              onCommit={(value) => onUpdateField({ fieldPath: "system.species", value })}
              disabled={!!archetypeItem}
            />
            {archetypeItem && onRemoveArchetype && (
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

        <Field label="Career" className={styles.headerField}>
          <div className={styles.fieldWithAction}>
            <TextInput
              id="career"
              value={draftCareer}
              onChange={setDraftCareer}
              onCommit={(value) => onUpdateField({ fieldPath: "system.career", value })}
              disabled={!!careerItem}
            />
            {careerItem && onRemoveCareer && (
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

        <Field label="Player" className={styles.headerField}>
          <TextInput
            id="player"
            value={draftPlayer}
            onChange={setDraftPlayer}
            onCommit={(value) => onUpdateField({ fieldPath: "system.player", value })}
          />
        </Field>
      </div>
    </div>
  );
}
