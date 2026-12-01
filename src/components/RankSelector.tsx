interface RankSelectorProps {
  rank: number;
  skillKey: string;
  category: string;
  onRankToggle: (skillKey: string, boxIndex: number, category: string) => void;
}

export function RankSelector({ rank, skillKey, category, onRankToggle }: RankSelectorProps) {
  return (
    <div className="skill-rank">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`skill-rank-box ${i < rank ? 'marked' : ''}`}
          onClick={() => onRankToggle(skillKey, i, category)}
        />
      ))}
    </div>
  );
}
