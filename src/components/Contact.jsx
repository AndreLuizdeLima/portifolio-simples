export default function Contact() {
  return (
<section
                        className="contact"
            id="contato"
            aria-labelledby="contact-title"
        >
            <div>
                <p className="eyebrow">VAMOS MANTER CONTATO</p>
                <h2 id="contact-title">
                    A conversa começa<br />com um olá<span
                        className="accent"
                        >.</span
                    >
                </h2>
                <a className="email" href="mailto:andreluizjp2015@gmail.com"
                    >andreluizjp2015@gmail.com
                    <span aria-hidden="true">↗</span></a
                >
            </div>
            <div
                className="social-links"
                aria-label="Redes sociais e contato"
            >
                <a
                    href="https://www.linkedin.com/in/andre-luiz-de-lima-60877a220"
                    target="_blank"
                    rel="noopener noreferrer"
                    >LinkedIn <span aria-hidden="true">↗</span></a
                >
                <a
                    href="https://wa.me/5546999131085"
                    target="_blank"
                    rel="noopener noreferrer"
                    >WhatsApp <span aria-hidden="true">↗</span></a
                >
                <a
                    href="https://www.instagram.com/andreluizpbbr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Instagram <span aria-hidden="true">↗</span></a
                >
            </div>
        </section>
  );
}
