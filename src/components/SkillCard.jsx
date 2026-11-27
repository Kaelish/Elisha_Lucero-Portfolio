import {
  Braces,
  Database,
  Layers3,
  TerminalSquare,
  UsersRound,
} from "lucide-react";

const iconMap = {
  code: Braces,
  layers: Layers3,
  database: Database,
  terminal: TerminalSquare,
  users: UsersRound,
};

export default function SkillCard({ group, index }) {
  const Icon = iconMap[group.icon];

  return (
    <article className={`skill-card skill-card-${index + 1} reveal`}>
      <div className="skill-card-heading">
        <span className="skill-icon">
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <span className="skill-card-index">0{index + 1}</span>
      </div>
      <h3>{group.title}</h3>
      <ul className="skill-list">
        {group.skills.map((skill) => (
          <li key={skill}>
            <span className="skill-dot" />
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
