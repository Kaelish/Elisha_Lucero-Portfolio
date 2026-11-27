import {
  ClipboardList,
  Braces,
  Database,
  FileCode2,
  Layers3,
  MousePointer2,
  PenTool,
  TerminalSquare,
  UsersRound,
} from "lucide-react";
import {
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siPython,
  siReact,
} from "simple-icons";

const iconMap = {
  code: Braces,
  layers: Layers3,
  database: Database,
  terminal: TerminalSquare,
  users: UsersRound,
};

const brandIconMap = {
  css: siCss,
  figma: siFigma,
  git: siGit,
  github: siGithub,
  html: siHtml5,
  javascript: siJavascript,
  python: siPython,
  react: siReact,
};

const skillIconMap = {
  database: Database,
  design: Layers3,
  documentation: ClipboardList,
  pen: PenTool,
  project: FileCode2,
  prototype: MousePointer2,
  team: UsersRound,
  vscode: FileCode2,
};

function SkillIcon({ icon }) {
  const brand = brandIconMap[icon];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    );
  }

  const Icon = skillIconMap[icon];
  return <Icon size={14} strokeWidth={2} aria-hidden="true" />;
}

export default function SkillCard({ group, index }) {
  const Icon = iconMap[group.icon];

  return (
    <article className={`skill-card skill-card-${index + 1} reveal`}>
      <div className="skill-card-heading">
        <span className="skill-icon">
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div className="skill-card-heading-copy">
          <h3>{group.title}</h3>
          <p>{group.description}</p>
        </div>
        <span className="skill-card-index">0{index + 1}</span>
      </div>
      <ul className="skill-list">
        {group.skills.map((skill) => (
          <li key={skill.name}>
            <span className="skill-chip-icon">
              <SkillIcon icon={skill.icon} />
            </span>
            {skill.name}
          </li>
        ))}
      </ul>
    </article>
  );
}
