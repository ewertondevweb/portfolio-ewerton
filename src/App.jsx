import React from "react";

// 👇 Cole aqui os links reais dos seus projetos em produção
const URL_MERCADO_BATATA = "https://SEU-SITE-MERCADO-DO-BATATA.com.br";
const URL_BLOG_RECEITAS = "https://SEU-SITE-BLOG-RECEITAS.com.br";
const URL_GITHUB = "https://github.com/ewertondevweb";

export default function App() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-emerald-500 selection:text-white relative overflow-x-hidden">
      {/* Elementos de Luz Ambiental */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* NAVBAR FIXA */}
      <header className="sticky top-0 z-50 border-b border-slate-900/80 bg-[#030712]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#inicio"
            className="text-base sm:text-lg font-extrabold tracking-tight text-white hover:text-emerald-400 transition"
          >
            ewerton<span className="text-emerald-400">.dev</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
            <a href="#sobre" className="hover:text-emerald-400 transition">Sobre</a>
            <a href="#formacao" className="hover:text-emerald-400 transition">Formação</a>
            <a href="#projetos" className="hover:text-emerald-400 transition">Projetos</a>
            <a href="#contato" className="hover:text-emerald-400 transition">Contato</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={URL_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-slate-900 border border-slate-800 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-400 transition"
            >
              GitHub ↗
            </a>
            <a
              href="#contato"
              className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
            >
              Contato
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="inicio" className="relative pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            {/* Foto de Perfil */}
            <div className="relative group mb-8">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-400 via-cyan-500 to-emerald-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-500" />
              <img
                src="/20260312_213113547_iOS.jpg"
                alt="Ewerton Vares dos Santos"
                className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-2 border-[#030712] shadow-2xl"
              />
            </div>

            {/* Badge Status */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Disponível para novas oportunidades
            </div>

            {/* Nome e Título */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Ewerton Vares dos Santos
            </h1>

            <p className="mt-4 text-lg sm:text-2xl text-emerald-400 font-semibold tracking-wide">
              Desenvolvedor Full Stack & Back-end • Analista de Sistemas
            </p>

            <p className="max-w-3xl mt-5 text-slate-400 text-base sm:text-lg leading-relaxed">
              Graduado em Análise e Desenvolvimento de Sistemas, com pós-graduação concluída em{" "}
              <span className="text-slate-200 font-semibold">Engenharia de Software</span> e
              cursando <span className="text-slate-200 font-semibold">Ciência de Dados</span>.
              Construo aplicações completas em produção, APIs REST robustas e soluções orientadas a dados.
            </p>

            {/* CTAs Principais */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a
                href="#projetos"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-emerald-500/20"
              >
                🚀 Ver Projetos
              </a>
              <a
                href="Curriculo_Ewerton_BackEnd.docx"
                download
                className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-200 hover:text-emerald-400 font-semibold text-sm transition"
              >
                📄 Baixar Currículo
              </a>
            </div>

            {/* Badges Principais */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {["Node.js", "React", "Java", "Python", "SQL", "MongoDB", "APIs REST", "VPS Linux"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* Métricas / Stats */}
            <div className="grid grid-cols-3 gap-6 sm:gap-16 mt-14 pt-10 border-t border-slate-900/80 w-full max-w-2xl">
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-400">6+</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Projetos de Impacto</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-400">3</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Linguagens Core</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-400">2</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Pós-Graduações</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE MIM */}
      <section id="sobre" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-24">
        <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl shadow-2xl relative">
          <div className="absolute top-0 left-8 w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 mt-2">Sobre Mim</h2>
          <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
            Sou desenvolvedor com foco em Back-end e entrega Full Stack ponta a ponta, formado em
            Análise e Desenvolvimento de Sistemas, pós-graduado em Engenharia de Software e
            cursando pós-graduação em Ciência de Dados. Atuo na criação de APIs RESTful de alta
            performance, modelagem de bancos de dados relacionais e NoSQL, deploy em servidores
            Linux e pipelines de ETL — unindo código limpo com resultados reais em produção.
          </p>
        </div>
      </section>

      {/* FORMAÇÃO & COMPETÊNCIAS */}
      <section id="formacao" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-24">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formação */}
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                Formação Acadêmica
              </h2>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-slate-800">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyan-400" />
                  <h3 className="font-bold text-lg text-white">
                    Pós-graduação em Engenharia de Software
                  </h3>
                  <p className="text-slate-400 text-sm">Descomplica</p>
                  <span className="inline-block mt-1.5 text-xs text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                    Concluído
                  </span>
                </div>

                <div className="relative pl-6 border-l-2 border-emerald-500">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                  <h3 className="font-bold text-lg text-white">
                    Pós-graduação em Ciência de Dados
                  </h3>
                  <p className="text-slate-400 text-sm">Estácio</p>
                  <span className="inline-block mt-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                    Em andamento • Previsão 2026
                  </span>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-800">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyan-400" />
                  <h3 className="font-bold text-lg text-white">
                    Análise e Desenvolvimento de Sistemas
                  </h3>
                  <span className="inline-block mt-1.5 text-xs text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                    Concluído em 2025
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Competências */}
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl">
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Competências Técnicas
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: "Back-end & Front-end",
                  desc: "APIs RESTful, autenticação JWT, interfaces modernas em React e PWAs.",
                  skills: ["Node.js", "Express", "React", "Vite", "Java", "REST API"],
                },
                {
                  title: "Bancos de Dados",
                  desc: "Modelagem relacional/NoSQL, otimização de consultas e persistência.",
                  skills: ["MongoDB Atlas", "Mongoose", "SQL", "PostgreSQL"],
                },
                {
                  title: "Engenharia de Dados & ETL",
                  desc: "Limpeza, manipulação e estruturação de dados para análise.",
                  skills: ["Python", "Pandas", "ETL", "Chart.js", "Spark"],
                },
                {
                  title: "Infraestrutura & DevOps",
                  desc: "Deploy em produção, servidores Linux, versionamento e métodos ágeis.",
                  skills: ["VPS Linux", "Nginx", "Git", "GitHub", "AWS", "Scrum"],
                },
              ].map((group, idx) => (
                <div key={idx} className="border-b border-slate-900 pb-4 last:border-0 last:pb-0">
                  <h3 className="font-semibold text-white mb-1">{group.title}</h3>
                  <p className="text-slate-400 text-xs mb-3">{group.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-md bg-slate-900 border border-slate-800 text-emerald-400 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-24">
        <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl">
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4" />
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Projetos em Destaque</h2>
              <p className="text-slate-400 text-sm mt-1">
                Aplicações reais em produção e arquiteturas desenvolvidas com foco em performance
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* PROJETO PRINCIPAL EM DESTAQUE: APP MERCADO DO BATATA */}
            <div className="md:col-span-2 group p-7 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900/70 to-slate-900/50 border border-emerald-500/30 hover:border-emerald-400/70 transition duration-300 shadow-lg shadow-emerald-950/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-extrabold text-white group-hover:text-emerald-400 transition">
                    🥔 App Mercado do Batata
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Em Produção
                  </span>
                </div>

                <a
                  href={URL_MERCADO_BATATA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition shadow-md shadow-emerald-500/20 shrink-0"
                >
                  🌐 Visitar Site ↗
                </a>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                E-commerce completo em formato de <strong className="text-white">PWA instalável</strong> desenvolvido
                para um mercado de bairro, integrando vitrine mobile-first, carrinho inteligente com
                cupons e promoções relâmpago, controle dinâmico de estoque e horário de funcionamento,
                validador de código de retirada no balcão e painel administrativo com gráficos em
                tempo real (faturamento, categorias, horários de pico e alertas de validade).
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {[
                  "React",
                  "Vite (PWA)",
                  "Node.js",
                  "Express",
                  "MongoDB Atlas",
                  "Chart.js",
                  "JWT",
                  "VPS Linux",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-900/90 text-emerald-300 border border-emerald-500/20 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* PROJETO 2: BLOG DE RECEITAS DO BATATA */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition">
                    🍳 Blog de Receitas do Batata
                  </h3>
                  <a
                    href={URL_BLOG_RECEITAS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 transition shrink-0"
                  >
                    Visitar ↗
                  </a>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Plataforma comunitária de receitas do bairro com destaque diário (&ldquo;Batata do Dia&rdquo;),
                  envio de receitas com fotos, páginas de detalhes e interação entre moradores via chat.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {["React", "Node.js", "Express", "MongoDB", "Upload de Imagens"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* PROJETO 3: TASK MANAGER API */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  🔐 Task Manager API
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  API RESTful segura com autenticação JWT, criptografia de senhas, tratamento
                  centralizado de exceções e documentação interativa completa via Swagger.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {["Node.js", "Express", "MongoDB", "JWT", "Swagger"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* PROJETO 4: PIPELINE ETL & DADOS */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  📊 Pipeline ETL & Dados
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Estrutura de extração, limpeza e transformação de dados brutos com Python e
                  Pandas, focada na entrega de relatórios estruturados para inteligência de negócio.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {["Python", "Pandas", "SQL", "ETL", "Data Science"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* PROJETO 5: PLATAFORMA DE MENTORIA */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  🎓 Plataforma de Mentoria
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Solução para agendamento de sessões e acompanhamento de mentorados, construída em
                  equipe utilizando metodologias ágeis (Scrum) e fluxo colaborativo no Git.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {["React", "Node.js", "Express", "Git", "Scrum"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="max-w-4xl mx-auto px-6 pb-24 text-center scroll-mt-24">
        <div className="p-10 rounded-2xl bg-gradient-to-b from-slate-950 to-[#02040a] border border-slate-900 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-emerald-500 rounded-full" />
          <h2 className="text-3xl font-bold text-white mb-3 mt-2">
            Vamos construir algo incrível juntos?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-8">
            Estou em busca de novos desafios e oportunidades para somar em equipes de tecnologia de
            alto nível.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="mailto:ewerton.contato.msn@hotmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-200 hover:text-emerald-400 transition text-sm font-semibold"
            >
              ✉️ ewerton.contato.msn@hotmail.com
            </a>

            <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-slate-400 text-sm font-medium">
              📍 Rio de Janeiro - RJ
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href="https://wa.me/5521967040419?text=Ol%C3%A1%20Ewerton,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-900/30 hover:scale-105"
            >
              💬 WhatsApp
            </a>

            <a
              href="https://www.linkedin.com/in/ewerton-vares-15932573/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-900/30 hover:scale-105"
            >
              💼 LinkedIn
            </a>

            <a
              href={URL_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-all hover:scale-105"
            >
              💻 GitHub
            </a>

            <a
              href="Curriculo_Ewerton_BackEnd.docx"
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:scale-105"
            >
              📄 Baixar Currículo
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900/80 py-6 text-center text-slate-500 text-xs">
        <p>© {new Date().getFullYear()} Ewerton Vares dos Santos. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}