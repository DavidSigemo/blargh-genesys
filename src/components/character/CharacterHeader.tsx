import { SystemData } from '../../types/actor';
import { TextInput } from '../../elements/TextInput/TextInput';
import { Field } from '../../elements/Field/Field';
import styles from './CharacterSheet.module.css';

interface CharacterHeaderProps {
  actor: { name: string };
  system: SystemData;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

const HEADER_FIELDS = [
  { id: 'charName', label: 'Character Name', fieldPath: 'name' },
  { id: 'species', label: 'Species/Archetype', fieldPath: 'system.species' },
  { id: 'career', label: 'Career', fieldPath: 'system.career' },
  { id: 'player', label: 'Player', fieldPath: 'system.player' },
] as const;

export function CharacterHeader({ actor, system, onUpdateField }: CharacterHeaderProps) {
  const values: Record<(typeof HEADER_FIELDS)[number]['id'], string> = {
    charName: actor.name,
    species: system.species ?? '',
    career: system.career ?? '',
    player: system.player ?? '',
  };

  return (
    <div className={styles['sheetHeader']}>
      <div className={styles['headerRow']}>
        {HEADER_FIELDS.map(({ id, label, fieldPath }) => (
          <Field key={id} label={label} className={styles['headerField']}>
            <TextInput
              id={id}
              value={values[id]}
              onCommit={(value) => onUpdateField({ fieldPath, value })}
            />
          </Field>
        ))}
      </div>
    </div>
  );
}
