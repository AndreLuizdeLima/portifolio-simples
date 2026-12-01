export default function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-title">
      <div className="intro">
        <p className="eyebrow">CONSULTORIA E TECNOLOGIA</p>
        <h1 id="intro-title">
          Clareza para decidir.
          <br />
          <span className="muted">Tecnologia para</span>
          <br />
          fazer acontecer.
        </h1>
        <p className="intro-description">
          Sou Andre Luiz de Lima. Conecto visão de negócio, dados e
          desenvolvimento de software para transformar desafios em soluções
          úteis.
        </p>
        <div className="hero-actions">
          <a className="button" href="#contato">
            Vamos conversar sobre sua ideia
          </a>
        </div>
      </div>
      <div className="hero-aside" aria-label="Abordagem de trabalho">
        <span className="large-monogram" aria-hidden="true">
          A.
        </span>
        <p>
          Entender o negócio.
          <br />
          Organizar o caminho.
          <br />
          Construir com propósito.
        </p>
        <span className="aside-caption">
          Andre Luiz de Lima
          <br />
          Pato Branco · Paraná
        </span>
      </div>
    </section>
  );
}
