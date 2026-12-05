import { SkillTableHeader } from './SkillTableHeader';
import { SkillTableBody } from './SkillTableBody';
import { SkillData } from '../../types/skills';
import { escapeHtml } from '../../utils/stringUtils';
import styles from './SkillsTable.module.css';
import classNames from 'classnames';
import { Button } from '../../elements/Button';

interface SkillsTableProps {
  title: string;
  skills: Record<string, SkillData>;
  customSkills?: Record<string, SkillData>;
  category: string;
  customCategory?: string | null;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
  isCustomCategory?: boolean;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
  onOpenRoller: (skillData: any, skillKey: string, category: string, customCategory?: string | null) => void;
  onAddSkill?: (category: string, skillKey: string, skillData: SkillData) => void;
  onRemoveSkill?: (category: string, skillKey: string) => void;
}

export function SkillsTable({
  title,
  skills,
  customSkills = {},
  isCustomCategory = false,
  category,
  customCategory = null,
  characteristics,
  isCustom = false,
  isCustomKnowledge = false,
  onUpdateField,
  onRankToggle,
  onOpenRoller,
  onAddSkill,
  onRemoveSkill,
}: SkillsTableProps) {
  const handleAddSkill = () => {
    if (!onAddSkill) return;
    const targetCategory = customCategory || category;
    const newSkillKey = `custom_${Date.now()}`;
    onAddSkill(targetCategory, newSkillKey, {
      name: 'New Skill',
      characteristic: characteristics[0],
      rank: 0,
      career: false,
    });
  };

  const handleRemoveSkill = async () => {
    if (!onRemoveSkill) return;
    const targetCategory = customCategory || category;
    const skillsToUse = isCustomKnowledge ? customSkills : skills;
    const skillEntries = Object.entries(skillsToUse).filter(([_, skill]) => skill);

    if (skillEntries.length === 0) return;

    const { DialogV2 } = foundry.applications.api;

    if (skillEntries.length === 1) {
      const [skillKey, skill] = skillEntries[0];
      const confirmed = await DialogV2.confirm({
        window: { title: 'Remove Skill' },
        content: `<p>Remove skill "${escapeHtml(skill.name || 'Unnamed')}"?</p>`,
        rejectClose: false,
      });
      if (confirmed === true) {
        onRemoveSkill(targetCategory, skillKey);
      }
      return;
    }

    const skillOptions = skillEntries
      .map(([key, skill]) => `<option value="${escapeHtml(key)}">${escapeHtml(skill.name || 'Unnamed')}</option>`)
      .join('');

    const result = await DialogV2.wait({
      window: { title: 'Remove Skill' },
      position: { width: 400 },
      content: `
        <div>
          <label class="${styles['skillRemoveDialogLabel']}">Select skill to remove:</label>
          <select name="skillToRemove" class="${styles['skillRemoveDialogSelect']}">
            ${skillOptions}
          </select>
        </div>
      `,
      buttons: [
        {
          action: 'remove',
          label: 'Remove',
          icon: 'fa-solid fa-trash',
          default: true,
          callback: (_event, button) => {
            const select = button.form?.elements.namedItem('skillToRemove');
            return select instanceof HTMLSelectElement ? select.value : null;
          },
        },
        { action: 'cancel', label: 'Cancel', icon: 'fa-solid fa-times' },
      ],
      rejectClose: false,
    });

    // Cancel resolves to its action name, so only accept a known skill key.
    const skillKey = skillEntries.find(([key]) => key === result)?.[0];
    if (skillKey) {
      onRemoveSkill(targetCategory, skillKey);
    }
  };

  const canRemove = isCustom || isCustomKnowledge;
  const skillsToCheck = isCustomKnowledge ? customSkills : skills;
  const hasSkills = Object.keys(skillsToCheck).length > 0;

  return (
    <div className={styles['skillsTable']}>
      <div className={classNames(styles['skillsTableHeader'], { [styles['customCategory']]: isCustomCategory })}>
        <h3>{title}</h3>
        {canRemove && (
          <div className={styles['skillsTableActions']}>
            <Button square size="sm" onClick={handleAddSkill} title="Add skill">
              +
            </Button>
            <Button
              square
              size="sm"
              onClick={handleRemoveSkill}
              title="Remove last skill"
              disabled={!hasSkills}
            >
              −
            </Button>
          </div>
        )}
      </div>

      <div className={styles['skillTable']}>
        <SkillTableHeader isCustomKnowledge={isCustomKnowledge} />

        <SkillTableBody
          skills={skills}
          customSkills={customSkills}
          category={category}
          customCategory={customCategory}
          characteristics={characteristics}
          isCustom={isCustom}
          isCustomKnowledge={isCustomKnowledge}
          onUpdateField={onUpdateField}
          onRankToggle={onRankToggle}
          onOpenRoller={onOpenRoller}
        />
      </div>
    </div>
  );
}
