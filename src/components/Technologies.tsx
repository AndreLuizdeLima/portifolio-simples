import { technologyGroups } from "../data/technologies";

export default function Technologies() {
  return (
    <section
      className="section technologies"
      id="tecnologias"
      aria-labelledby="technologies-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">BASE TÉCNICA</p>
          <h2 id="technologies-title">
            Tecnologias & ferramentas<span className="accent">.</span>
          </h2>
        </div>
        <span className="section-index" aria-hidden="true">
          / 01
        </span>
      </div>
      {technologyGroups.map(({ title, icon, badges }) => (
        <div className="tech-row" key={title}>
          <h3>
            <span aria-hidden="true">{icon}</span> {title}
          </h3>
          <ul className="tags">
            {badges.map(({ name, src }) => (
              <li key={name}>
                <img src={src} alt={name} height="28" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
