interface SkillTableHeaderProps {
  isCustomKnowledge?: boolean;
}

export function SkillTableHeader({ isCustomKnowledge = false }: SkillTableHeaderProps) {
  return (
    <div className="skill-table-header">
      <div className="skill-name">{isCustomKnowledge ? 'Skill Name' : 'Skill'}</div>
      <div className="skill-char">Char</div>
      <div className="skill-dice">Dice Pool</div>
      <div className="skill-career">Career?</div>
      <div className="skill-rank">Rank</div>
    </div>
  );
}
