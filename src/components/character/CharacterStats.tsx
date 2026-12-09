import { NumberInput } from '../../elements/NumberInput/NumberInput';
import { Field } from '../../elements/Field/Field';
import { Panel } from '../../elements/Panel/Panel';
import styles from './CharacterStats.module.css';

interface CharacterStatsProps {
  soakValue: number;
  wounds: { threshold: number; current: number };
  strain: { threshold: number; current: number };
  defense: { ranged: number; melee: number };
  brawn: number;
  willpower: number;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

interface StatPairProps {
  title: string;
  fields: Array<{ id: string; label: string; value: number; fieldPath: string, readonly?: boolean; }>;
  onUpdateField: CharacterStatsProps['onUpdateField'];
}

function StatPair({ title, fields, onUpdateField }: StatPairProps) {
  return (
    <Panel title={title} level={3} className={styles['statBox']} bodyClassName={styles['statPair']}>
      {fields.map(({ id, label, value, fieldPath, readonly }) => (
        <Field key={id} label={label}>
          <NumberInput
            id={id}
            value={value}
            min={0}
            onCommit={(newValue) => onUpdateField({ fieldPath, value: newValue })}
            disabled={readonly}
          />
        </Field>
      ))}
    </Panel>
  );
}

export function CharacterStats({
  soakValue,
  wounds,
  strain,
  defense,
  brawn,
  willpower,
  onUpdateField,
}: CharacterStatsProps) {
  const woundsThreshold = wounds.threshold + brawn;
  const strainThreshold = strain.threshold + willpower;

  return (
    <div className={styles['statsRow']}>
      <Panel title="Soak Value" level={3} className={styles['statBox']}>
        <NumberInput
          aria-label="Soak Value"
          value={soakValue}
          min={0}
          onCommit={(value) => onUpdateField({ fieldPath: 'system.soakValue', value })}
        />
      </Panel>

      <StatPair
        title="Wounds"
        onUpdateField={onUpdateField}
        fields={[
          { id: 'wounds-threshold', label: 'Threshold', value: woundsThreshold, fieldPath: 'system.wounds.threshold', readonly: true },
          { id: 'wounds-current', label: 'Current', value: wounds.current, fieldPath: 'system.wounds.current' },
        ]}
      />

      <StatPair
        title="Strain"
        onUpdateField={onUpdateField}
        fields={[
          { id: 'strain-threshold', label: 'Threshold', value: strainThreshold, fieldPath: 'system.strain.threshold', readonly: true },
          { id: 'strain-current', label: 'Current', value: strain.current, fieldPath: 'system.strain.current' },
        ]}
      />

      <StatPair
        title="Defense"
        onUpdateField={onUpdateField}
        fields={[
          { id: 'defense-ranged', label: 'Ranged', value: defense.ranged, fieldPath: 'system.defense.ranged' },
          { id: 'defense-melee', label: 'Melee', value: defense.melee, fieldPath: 'system.defense.melee' },
        ]}
      />
    </div>
  );
}
