const values = [
  ['Clareza', 'Comunicação direta, escopo compreensível e decisões bem fundamentadas.'],
  ['Rigor técnico', 'Escolhas de arquitetura e implementação coerentes com o problema.'],
  ['Segurança', 'Cuidado com dados, acessos e os riscos de cada solução.'],
  ['Responsabilidade', 'Compromissos realistas e transparência sobre limites e próximos passos.'],
  ['Foco em resultados', 'Entregas orientadas ao que precisa melhorar, com critérios de acompanhamento.'],
];
export default function About() {
  return <section className="section" id="sobre" aria-labelledby="about-title"><div className="about-grid"><div><p className="eyebrow">SOBRE E PROPÓSITO</p><h2 id="about-title">Andre Luiz de Lima<span className="accent">.</span></h2><p className="about-lead">Tecnologia com contexto.<br />Trabalho com responsabilidade.</p></div><div className="about-copy"><p>Minha base é a Análise e Desenvolvimento de Sistemas, na Unimater, em Pato Branco, Paraná. Minha atuação reúne consultoria em TI, dados e desenvolvimento para apoiar desafios concretos de negócio.</p><p>Meu propósito é tornar a tecnologia mais útil e compreensível: entender a rotina, identificar prioridades e construir soluções que possam evoluir com o negócio.</p><a className="text-link" href="#tecnologias">Conheça minhas tecnologias e ferramentas</a></div></div><div className="values">{values.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>;
}
