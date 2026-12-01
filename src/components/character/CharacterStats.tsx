import styles from './CharacterStats.module.css';

interface CharacterStatsProps {
  soakValue: number;
  wounds: { threshold: number; current: number };
  strain: { threshold: number; current: number };
  defense: { ranged: number; melee: number };
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function CharacterStats({
  soakValue,
  wounds,
  strain,
  defense,
  onUpdateField,
}: CharacterStatsProps) {
  const handleChange = (fieldPath: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.type === 'number' ? parseInt(event.target.value, 10) || 0 : event.target.value;
    onUpdateField({ fieldPath, value });
  };

  return (
    <div className={styles['statsRow']}>
      <div className={styles['statBox']}>
        <h3>Soak Value</h3>
        <input
          type="number"
          value={soakValue}
          onChange={(e) => handleChange('system.soakValue', e)}
          min="0"
        />
      </div>

      <div className={styles['statBox']}>
        <h3>Wounds</h3>
        <div className={styles['statPair']}>
          <div className={styles['statInput']}>
            <label htmlFor="wounds-threshold">Threshold</label>
            <input
              type="number"
              id="wounds-threshold"
              value={wounds.threshold}
              onChange={(e) => handleChange('system.wounds.threshold', e)}
              min="0"
            />
          </div>
          <div className={styles['statInput']}>
            <label htmlFor="wounds-current">Current</label>
            <input
              type="number"
              id="wounds-current"
              value={wounds.current}
              onChange={(e) => handleChange('system.wounds.current', e)}
              min="0"
            />
          </div>
        </div>
      </div>

      <div className={styles['statBox']}>
        <h3>Strain</h3>
        <div className={styles['statPair']}>
          <div className={styles['statInput']}>
            <label htmlFor="strain-threshold">Threshold</label>
            <input
              type="number"
              id="strain-threshold"
              value={strain.threshold}
              onChange={(e) => handleChange('system.strain.threshold', e)}
              min="0"
            />
          </div>
          <div className={styles['statInput']}>
            <label htmlFor="strain-current">Current</label>
            <input
              type="number"
              id="strain-current"
              value={strain.current}
              onChange={(e) => handleChange('system.strain.current', e)}
              min="0"
            />
          </div>
        </div>
      </div>

      <div className={styles['statBox']}>
        <h3>Defense</h3>
        <div className={styles['statPair']}>
          <div className={styles['statInput']}>
            <label htmlFor="defense-ranged">Ranged</label>
            <input
              type="number"
              id="defense-ranged"
              value={defense.ranged}
              onChange={(e) => handleChange('system.defense.ranged', e)}
              min="0"
            />
          </div>
          <div className={styles['statInput']}>
            <label htmlFor="defense-melee">Melee</label>
            <input
              type="number"
              id="defense-melee"
              value={defense.melee}
              onChange={(e) => handleChange('system.defense.melee', e)}
              min="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
