import { SkillTableHeader } from './SkillTableHeader';
import { SkillTableBody } from './SkillTableBody';

interface SkillData {
  name: string;
  characteristic: string;
  rank?: number;
  career?: boolean;
  proficiencyDice?: number;
  abilityDice?: number;
}

interface SkillsTableProps {
  title: string;
  skills: Record<string, SkillData>;
  customSkills?: Record<string, SkillData>;
  category: string;
  customCategory?: string | null;
  characteristics: string[];
  isCustom?: boolean;
  isCustomKnowledge?: boolean;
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

  const handleRemoveSkill = () => {
    if (!onRemoveSkill) return;
    const targetCategory = customCategory || category;
    const skillsToUse = isCustomKnowledge ? customSkills : skills;
    const skillEntries = Object.entries(skillsToUse).filter(([_, skill]) => skill);

    if (skillEntries.length === 0) return;

    if (skillEntries.length === 1) {
      const [skillKey, skill] = skillEntries[0];
      if (confirm(`Remove skill "${skill.name || 'Unnamed'}"?`)) {
        onRemoveSkill(targetCategory, skillKey);
      }
      return;
    }

    const skillOptions = skillEntries.map(([key, skill]) => `<option value="${key}">${skill.name || 'Unnamed'}</option>`).join('');

    const dialog = new (window as any).Dialog(
      {
        title: 'Remove Skill',
        content: `
          <div>
            <label style="font-weight: bold;">Select skill to remove:</label>
            <select id="skill-to-remove" style="width: 100%; padding: 5px; margin-top: 5px;">
              ${skillOptions}
            </select>
          </div>
        `,
        buttons: {
          remove: {
            icon: '<i class="fas fa-trash"></i>',
            label: 'Remove',
            callback: (html: HTMLElement | any) => {
              const form = html instanceof (window as any).jQuery ? html[0] : html;
              const skillKey = form.querySelector('#skill-to-remove')?.value;
              if (skillKey) {
                onRemoveSkill(targetCategory, skillKey);
              }
            },
          },
          cancel: {
            icon: '<i class="fas fa-times"></i>',
            label: 'Cancel',
          },
        },
        default: 'remove',
      },
      { width: 400 }
    );

    dialog.render(true);
  };

  const canRemove = isCustom || isCustomKnowledge;
  const skillsToCheck = isCustomKnowledge ? customSkills : skills;
  const hasSkills = Object.keys(skillsToCheck).length > 0;

  return (
    <div className="skills-table">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3>{title}</h3>
        {canRemove && (
          <div style={{ display: 'flex', gap: '5px' }}>
            <button type="button" className="skill-btn-add" onClick={handleAddSkill} title="Add skill">
              +
            </button>
            <button
              type="button"
              className="skill-btn-remove"
              onClick={handleRemoveSkill}
              title="Remove last skill"
              disabled={!hasSkills}
            >
              −
            </button>
          </div>
        )}
      </div>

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
  );
}
