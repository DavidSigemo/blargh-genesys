/* eslint-disable react-hooks/set-state-in-effect */
import { Actor, PlayerSystemData } from "@/types/actor";
import { TextInput } from "@/elements/TextInput/TextInput";
import { Field } from "@/elements/Field/Field";
import { Button } from "@/elements/Button/Button";
import styles from "./CharacterHeader.module.css";
import { useContext, useEffect, useState } from "react";
import { PlayerContext } from "@/context/PlayerContext";

interface CharacterHeaderProps {
  actor: Actor<PlayerSystemData>;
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
const { career: careerItem, archetype: archetypeItem } = useContext(PlayerContext) || {};

const savedName = actor.name;
const savedArchetype = actor.system?.species ?? "";
const savedCareer = actor.system?.career ?? "";
const savedPlayer = actor.system?.player ?? "";

const [draftName, setDraftName] = useState(savedName);
const [draftArchetype, setDraftArchetype] = useState(savedArchetype);
const [draftCareer, setDraftCareer] = useState(savedCareer);
const [draftPlayer, setDraftPlayer] = useState(savedPlayer);

useEffect(() => setDraftName(savedName), [savedName]);
useEffect(() => setDraftArchetype(savedArchetype), [savedArchetype]);
useEffect(() => setDraftCareer(savedCareer), [savedCareer]);
useEffect(() => setDraftPlayer(savedPlayer), [savedPlayer]);

// An item, when present, takes precedence over the typed value
const archetypeValue = archetypeItem?.name ?? draftArchetype;
const careerValue = careerItem?.name ?? draftCareer;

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

        <Field
          name="archetype"
          label="Archetype"
          className={styles.headerField}
          action={
            archetypeItem && onRemoveArchetype ? (
              <Button
                variant="secondary"
                size="sm"
                square
                title="Remove Archetype"
                onClick={onRemoveArchetype}
              >
                ✕
              </Button>
            ) : null
          }
        >
          <TextInput
            id="archetype"
            value={archetypeValue}
            onChange={setDraftArchetype}
            onCommit={(value) => onUpdateField({ fieldPath: "system.species", value })}
            disabled={!!archetypeItem}
          />
        </Field>

        <Field
          label="Career"
          className={styles.headerField}
          action={
            careerItem && onRemoveCareer ? (
              <Button
                variant="secondary"
                size="sm"
                square
                title="Remove Career"
                onClick={onRemoveCareer}
              >
                ✕
              </Button>
            ) : null
          }
        >
          <TextInput
            id="career"
            value={careerValue}
            onChange={setDraftCareer}
            onCommit={(value) => onUpdateField({ fieldPath: "system.career", value })}
            disabled={!!careerItem}
          />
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
