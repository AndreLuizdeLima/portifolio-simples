const services = [
  [
    "Consultoria em TI",
    "Diagnóstico de processos e necessidades, avaliação de alternativas e definição de um plano de evolução tecnológica alinhado ao negócio.",
  ],
  [
    "BI e dashboards",
    "Indicadores e painéis que organizam informações e ajudam a acompanhar a operação e apoiar decisões com mais clareza.",
  ],
  [
    "Engenharia de dados",
    "Integração, transformação e organização de dados para criar uma base consistente para análises e aplicações.",
  ],
  [
    "Automação de processos",
    "Conexão de ferramentas e redução de tarefas repetitivas, com atenção à rastreabilidade e ao controle da operação.",
  ],
  [
    "Software sob encomenda",
    "Sistemas e integrações construídos a partir do seu contexto, com escopo definido e evolução por etapas.",
  ],
  [
    "Produtos customizáveis",
    "Soluções adaptáveis a diferentes rotinas de negócio, com avaliação das necessidades e dos limites de cada personalização.",
  ],
];
export default function Services() {
  return (
    <section className="section" id="servicos" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <h2 id="services-title">
            Do problema real
            <br />à solução que faz sentido.
          </h2>
        </div>
        <p className="section-description">
          A tecnologia começa com uma boa pergunta: o que precisa melhorar no
          seu negócio?
        </p>
      </div>
      <div className="service-grid">
        {services.map(([title, description]) => (
          <article className="service" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
