export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* HERO */}
      <section className="hero-glow">


        
        <div className="max-w-7xl mx-auto px-6 py-16">
          

          <div className="text-center">
            <div className="flex justify-center mb-8">
  <img
    src="/20260312_213113547_iOS.jpg"
    alt="Ewerton Vares dos Santos"
    className="
      w-40
      h-40
      md:w-48
      md:h-48
      rounded-full
      object-cover
      border-4
      border-sky-500
      shadow-[0_0_30px_rgba(14,165,233,0.35)]
      
    "

    
  />
  
</div>

            <span className="inline-block px-4 py-2 rounded-full border border-sky-500/30 text-sky-400">
              Disponível para oportunidades
            </span>
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-center">

  <div>
    <h3 className="text-2xl font-bold text-sky-400">5+</h3>
    <p className="text-slate-400">Projetos</p>
  </div>

  <div>
    <h3 className="text-2xl font-bold text-sky-400">3</h3>
    <p className="text-slate-400">Linguagens</p>
  </div>

  <div>
    <h3 className="text-2xl font-bold text-sky-400">2</h3>
    <p className="text-slate-400">Pós-graduações</p>
  </div>

</div>

            <h1 className="gradient-title text-6xl md:text-8xl font-black mt-8">
              Ewerton Vares dos Santos
            </h1>

            <p className="mt-6 text-2xl md:text-3xl text-slate-300 font-semibold">
              Desenvolvedor Back-end • Analista de Sistemas
            </p>

            <p className="max-w-4xl mx-auto mt-8 text-slate-400 text-lg leading-8">
              Graduado em Análise de Sistemas e atualmente cursando
              pós-graduações em Engenharia de Software e Ciência de Dados.
              Possuo experiência prática em APIs REST, integração de sistemas,
              bancos de dados e processamento de dados.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-10">
              <span className="tech-badge">Node.js</span>
              <span className="tech-badge">Java</span>
              <span className="tech-badge">Python</span>
              <span className="tech-badge">SQL</span>
              <span className="tech-badge">APIs REST</span>
            </div>

          </div>

        </div>
      </section>





      {/* RESUMO */}
     <section className="max-w-7xl mx-auto px-6 pb-20">
  <div className="card p-10">
    <h2 className="text-4xl font-bold text-sky-400 mb-6">
      Sobre Mim
    </h2>

    <p className="text-lg text-slate-300 leading-8">
      Sou desenvolvedor Back-end com formação em Análise de Sistemas e pós-graduações em Engenharia de Software e Ciência de Dados.

Possuo experiência no desenvolvimento de APIs REST, integração de sistemas, bancos de dados SQL e NoSQL, além de projetos voltados para processamento e análise de dados.

Busco oportunidades para aplicar meus conhecimentos em ambientes colaborativos, contribuindo para a criação de soluções escaláveis e de impacto real para o negócio.
    </p>
  </div>
</section>

      {/* FORMAÇÃO + HABILIDADES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Formação */}
          <div className="card p-10">

            <h2 className="text-4xl font-bold text-sky-400 mb-10">
              Formação Acadêmica
            </h2>

            <div className="space-y-8">

              <div className="border-l-4 border-sky-500 pl-5">
                <h3 className="font-bold text-xl">
                  Pós-graduação em Ciência de Dados
                </h3>

                <p className="text-slate-400">
                  Estácio
                </p>

                <p className="text-sky-400">
                  Conclusão prevista: 2026
                </p>
              </div>

              <div className="border-l-4 border-sky-500 pl-5">
                <h3 className="font-bold text-xl">
                  Pós-graduação em Engenharia de Software
                </h3>

                <p className="text-slate-400">
                  Descomplica
                </p>

                <p className="text-sky-400">
                  Conclusão prevista: 2026
                </p>
              </div>

              <div className="border-l-4 border-sky-500 pl-5">
                <h3 className="font-bold text-xl">
                  Bacharelado em Análise de Sistemas
                </h3>

                <p className="text-sky-400">
                  Concluído em 2025
                </p>
              </div>

            </div>

          </div>

          {/* Competências */}
          <div className="card p-10">

            <h2 className="text-4xl font-bold text-sky-400 mb-10">
              Competências Técnicas
            </h2>

            <div className="space-y-8">

              <div>
                <h3 className="font-bold text-xl mb-3">
                  Desenvolvimento Back-end
                </h3>

                <p className="text-slate-400 mb-4">
                  Desenvolvimento de APIs REST, autenticação,
                  integração com bancos de dados e arquitetura de aplicações.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">Express</span>
                  <span className="tech-badge">Java</span>
                  <span className="tech-badge">REST API</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-3">
                  Banco de Dados
                </h3>

                <p className="text-slate-400 mb-4">
                  Modelagem, consultas SQL, relacionamento de tabelas
                  e integração com aplicações.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">SQL</span>
                  <span className="tech-badge">MongoDB</span>
                  <span className="tech-badge">CRUD</span>
                  <span className="tech-badge">Modelagem</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-3">
                  Dados e ETL
                </h3>

                <p className="text-slate-400 mb-4">
                  Tratamento e processamento de dados para geração
                  de métricas e insights.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Python</span>
                  <span className="tech-badge">Pandas</span>
                  <span className="tech-badge">ETL</span>
                  <span className="tech-badge">Hadoop</span>
                  <span className="tech-badge">Spark</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-3">
                  Ferramentas
                </h3>

                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Git</span>
                  <span className="tech-badge">GitHub</span>
                  <span className="tech-badge">AWS</span>
                  <span className="tech-badge">CI/CD</span>
                  <span className="tech-badge">Scrum</span>
                  <span className="tech-badge">Kanban</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* PROJETOS */}
<section className="max-w-7xl mx-auto px-6 pb-20">
  <div className="grid md:grid-cols-4 gap-4 mb-12">

  <div className="card p-6 text-center">
    <h3 className="text-3xl font-bold text-sky-400">
      5+
    </h3>
    <p>Projetos Desenvolvidos</p>
  </div>

  <div className="card p-6 text-center">
    <h3 className="text-3xl font-bold text-sky-400">
      10+
    </h3>
    <p>Tecnologias Utilizadas</p>
  </div>

  <div className="card p-6 text-center">
    <h3 className="text-3xl font-bold text-sky-400">
      REST
    </h3>
    <p>Integrações de APIs</p>
  </div>

  <div className="card p-6 text-center">
    <h3 className="text-3xl font-bold text-sky-400">
      ETL
    </h3>
    <p>Processamento de Dados</p>
  </div>

</div>
  <div className="card p-10">
    <h2 className="text-4xl font-bold text-sky-400 mb-10">
      Projetos
    </h2>

    <div className="grid md:grid-cols-2 gap-6">

      {/* Meu Mercadinho */}
      <div className="border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition">
        <h3 className="text-2xl font-bold mb-3">
          🛒 App Meu Mercadinho
        </h3>

        <p className="text-slate-400 mb-5 leading-7">
          Participação no desenvolvimento de uma aplicação para gestão
          de mercadinho, envolvendo cadastro de produtos, integração
          entre front-end e back-end e consumo de APIs REST.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="tech-badge">React</span>
          <span className="tech-badge">Vite</span>
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Express</span>
          <span className="tech-badge">REST API</span>
        </div>
      </div>

      {/* Mentoria */}
      <div className="border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition">
        <h3 className="text-2xl font-bold mb-3">
          🎓 Plataforma de Mentoria
        </h3>

        <p className="text-slate-400 mb-5 leading-7">
          Participação no desenvolvimento de uma plataforma para gestão
          de mentorias, acompanhamento de usuários e organização de sessões,
          trabalhando em equipe utilizando Git e metodologias ágeis.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="tech-badge">React</span>
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Express</span>
          <span className="tech-badge">Git</span>
          <span className="tech-badge">Scrum</span>
        </div>
      </div>

      {/* API */}
      <div className="border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition">
        <h3 className="text-2xl font-bold mb-3">
          🔐 Task API
        </h3>

        <p className="text-slate-400 mb-5 leading-7">
          API REST para gerenciamento de tarefas, contemplando autenticação
          de usuários, controle de acesso, operações CRUD e integração com
          banco de dados.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Express</span>
          <span className="tech-badge">MongoDB</span>
          <span className="tech-badge">JWT</span>
          <span className="tech-badge">Swagger</span>
        </div>
      </div>

      {/* ETL */}
      <div className="border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition">
        <h3 className="text-2xl font-bold mb-3">
          📊 Pipeline ETL
        </h3>

        <p className="text-slate-400 mb-5 leading-7">
          Projeto voltado para extração, transformação e tratamento de dados
          utilizando Python, possibilitando geração de métricas e relatórios.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="tech-badge">Python</span>
          <span className="tech-badge">Pandas</span>
          <span className="tech-badge">SQL</span>
          <span className="tech-badge">ETL</span>
        </div>
      </div>

      {/* Dashboard */}
      <div className="border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition md:col-span-2">
        <h3 className="text-2xl font-bold mb-3">
          📈 Dashboard de Indicadores
        </h3>

        <p className="text-slate-400 mb-5 leading-7">
          Dashboard para visualização de métricas e indicadores através de
          gráficos interativos, facilitando a interpretação de dados e a
          tomada de decisão.
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="tech-badge">React</span>
          <span className="tech-badge">Chart.js</span>
          <span className="tech-badge">Python</span>
          <span className="tech-badge">SQL</span>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* CONTATO */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="card p-10 text-center">

          <h2 className="text-4xl font-bold text-sky-400 mb-8">
            Contato
          </h2>

          <div className="space-y-4 text-slate-300 text-lg">
            <p>📍 Rio de Janeiro - RJ</p>
            <p>
  📧{" "}
  <a
    href="mailto:ewerton.contato.msn@hotmail.com"
    className="text-sky-400 hover:text-sky-300 transition"
  >
    ewerton.contato.msn@hotmail.com
  </a>
</p>
            <a
  href="https://wa.me/5521967040419?text=Ol%C3%A1%20Ewerton,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    gap-2
    px-6
    py-3
    rounded-xl
    bg-green-600
    hover:bg-green-500
    transition
    font-semibold
    text-white
    mt-6
  "
>
  💬 Falar no WhatsApp
</a>

<a
  href="https://www.linkedin.com/in/ewerton-vares-15932573/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    gap-2
    px-6
    py-3
    rounded-xl
    bg-blue-600
    hover:bg-blue-500
    transition-all
    font-semibold
    shadow-lg
  "
>
  💼 LinkedIn
</a>


            <div className="mt-8">
  <a
    href="Curriculo_Ewerton_BackEnd.docx"
    download
    className="
      inline-flex
      items-center
      gap-3
      px-8
      py-4
      rounded-2xl
      bg-sky-500
      text-white
      font-bold
      transition-all
      duration-300
      hover:bg-sky-400
      hover:scale-105
      hover:shadow-[0_0_25px_rgba(14,165,233,0.5)]
    "
  >
    📄 Baixar Currículo
  </a>
</div>
          </div>

        </div>
      </section>

    </main>
  );
}