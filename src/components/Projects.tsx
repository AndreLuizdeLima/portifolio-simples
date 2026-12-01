export default function Projects() {
  return (
    <section className="section" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <h2 id="projects-title">
            Ideias que podem
            <br />
            ganhar forma.
          </h2>
        </div>
        <p className="section-description">
          Um produto em construção e exemplos de projetos que podemos explorar
          juntos.
        </p>
      </div>
      <article className="product">
        <div>
          <span className="status">Em desenvolvimento</span>
          <h3>
            Fluxo ERP<span className="accent">.</span>
          </h3>
          <p>
            O Fluxo ERP reúne os processos essenciais da gestão financeira:
            contas a pagar e a receber, movimentações financeiras e controle
            por centro de custo, em uma experiência integrada.
          </p>
          <p className="muted">
            Organize pagamentos e recebimentos, acompanhe entradas e saídas e
            distribua receitas e despesas por centro de custo. Mais clareza
            sobre os compromissos e os recursos do negócio para apoiar as
            decisões do dia a dia.
          </p>
          <a className="text-link" href="#contato">
            Conversar sobre o Fluxo ERP
          </a>
        </div>
        <div className="product-mark">
          <img
            src="/images/fluxo-logo-texto-descricao.png"
            alt="Fluxo — Mais controle para o que importa"
            width="1550"
            height="510"
            loading="lazy"
          />
        </div>
      </article>
      <p className="ideas-label">Outras soluções que podemos desenvolver para seu negócio</p>
      <div className="ideas-grid">
        <article>
          <h3>Painel de indicadores</h3>
          <p>
            Reunir dados de diferentes fontes para acompanhar metas e entender
            desvios da operação.
          </p>
        </article>
        <article>
          <h3>Integração de dados e resultados</h3>
          <p>
            Conectar sistemas, consolidar resultados e automatizar a troca de
            informações para reduzir tarefas manuais e controles dispersos.
          </p>
        </article>
        <article>
          <h3>Gestão de leads</h3>
          <p>
            Organizar contatos e oportunidades, acompanhar as etapas do funil
            comercial e facilitar o acompanhamento de cada negociação.
          </p>
        </article>
        <article>
          <h3>Sistema para sua operação</h3>
          <p>
            Construir uma aplicação para organizar demandas, acompanhar
            atividades e reduzir controles dispersos.
          </p>
        </article>
      </div>
    </section>
  );
}
