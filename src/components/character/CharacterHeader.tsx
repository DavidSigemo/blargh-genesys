import { SystemData } from '../../types/actor';
import styles from './CharacterSheet.module.css';

interface CharacterHeaderProps {
  actor: { name: string };
  system: SystemData;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
}

export function CharacterHeader({ actor, system, onUpdateField }: CharacterHeaderProps) {
  const handleChange = (fieldPath: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.type === 'number' ? parseInt(event.target.value, 10) || 0 : event.target.value;
    onUpdateField({ fieldPath, value });
  };

  return (
    <div className={styles['sheetHeader']}>
      <div className={styles['headerRow']}>
        <div className={styles['formGroup']}>
          <label htmlFor="charName">Character Name</label>
          <input
            type="text"
            id="charName"
            value={actor.name}
            onChange={(e) => handleChange('name', e)}
          />
        </div>
        <div className={styles['formGroup']}>
          <label htmlFor="species">Species/Archetype</label>
          <input
            type="text"
            id="species"
            value={system.species}
            onChange={(e) => handleChange('system.species', e)}
          />
        </div>
        <div className={styles['formGroup']}>
          <label htmlFor="career">Career</label>
          <input
            type="text"
            id="career"
            value={system.career}
            onChange={(e) => handleChange('system.career', e)}
          />
        </div>
        <div className={styles['formGroup']}>
          <label htmlFor="player">Player</label>
          <input
            type="text"
            id="player"
            value={system.player}
            onChange={(e) => handleChange('system.player', e)}
          />
        </div>
      </div>
    </div>
  );
}
