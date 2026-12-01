export default function Header() {
  return (
    <header className="header" id="inicio">
      <a
        className="brand"
        href="#inicio"
        aria-label="Andre Luiz de Lima, início"
      >
        <span className="wordmark">A.</span>
        <span className="brand-name">
          Andre Luiz de Lima<small>Consultoria e Tecnologia</small>
        </span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#servicos">Serviços</a>
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a className="nav-contact" href="#contato">
          Vamos conversar
        </a>
      </nav>
    </header>
  );
}
