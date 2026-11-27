export default function SectionTitle({ eyebrow, title, description, number }) {
  return (
    <div className="section-title reveal">
      <div className="section-title-copy">
        <p className="eyebrow">
          <span>{number}</span> / {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
