export default function Header() {
  return (
<header className="header">
                    <a
            className="wordmark"
            href="#"
            aria-label="Andre Luiz de Lima, início"
            >andre<span>.</span></a
        >
        <nav aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#tecnologias">Tecnologias</a>
            <a href="#contato"
                >Contato <span aria-hidden="true">↗</span></a
            >
        </nav>
    </header>
  );
}
