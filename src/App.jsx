import React from "react";

export default function App() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-emerald-500 selection:text-white relative overflow-hidden">
      
      {/* Elementos de Luz Ambiental (Glows sofisticados) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            
            {/* Foto de Perfil com Anel em Gradiente Vivo */}
            <div className="relative group mb-8">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-400 via-cyan-500 to-emerald-500 rounded-full blur-md opacity-80 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
              <img
                src="/20260312_213113547_iOS.jpg"
                alt="Ewerton Vares dos Santos"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-2 border-[#030712] shadow-2xl"
              />
            </div>

            {/* Badge Status */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.15)]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              Disponível para novas oportunidades
            </div>

            {/* Nome e Título */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Ewerton Vares dos Santos
            </h1>

            <p className="mt-4 text-xl sm:text-2xl text-emerald-400 font-semibold tracking-wide">
              Desenvolvedor Back-end • Analista de Sistemas
            </p>

            <p className="max-w-3xl mt-6 text-slate-400 text-base sm:text-lg leading-relaxed">
              Graduado em Análise e Desenvolvimento de Sistemas, com pós-graduação em 
              <span className="text-slate-200 font-semibold"> Engenharia de Software</span> e 
              cursando <span className="text-slate-200 font-semibold">Ciência de Dados</span>. Especialista na construção de arquiteturas de APIs robustas, microsserviços e inteligência de dados.
            </p>

            {/* Badges Principais */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              {["Node.js", "Java", "Python", "SQL", "APIs REST", "MongoDB", "ETL"].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Métricas / Stats */}
            <div className="grid grid-cols-3 gap-6 sm:gap-16 mt-14 pt-10 border-t border-slate-900/80 w-full max-w-2xl">
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-400">5+</h3>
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
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl shadow-2xl relative">
          <div className="absolute top-0 left-8 w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 mt-2">
            Sobre Mim
          </h2>
          <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
            Sou desenvolvedor Back-end com sólida formação em Análise de Sistemas, pós-graduação concluída em Engenharia de Software e pós-graduação em andamento em Ciência de Dados. Atuo focando no ecossistema de alta performance para APIs RESTful, tratamento assíncrono, modelagem de banco de dados e automação de pipelines de ETL, unindo desenvolvimento de software limpo com análise inteligente de dados.
          </p>
        </div>
      </section>

      {/* FORMAÇÃO & COMPETÊNCIAS */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Formação */}
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                Formação Acadêmica
              </h2>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-slate-800">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700" />
                  <h3 className="font-bold text-lg text-white">Pós-graduação em Engenharia de Software</h3>
                  <p className="text-slate-400 text-sm">Descomplica</p>
                  <span className="inline-block mt-1.5 text-xs text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                    Concluído
                  </span>
                </div>

                <div className="relative pl-6 border-l-2 border-emerald-500">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                  <h3 className="font-bold text-lg text-white">Pós-graduação em Ciência de Dados</h3>
                  <p className="text-slate-400 text-sm">Estácio</p>
                  <span className="inline-block mt-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                    Conclusão prevista: 2026
                  </span>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-800">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700" />
                  <h3 className="font-bold text-lg text-white">Bacharelado em Análise de Sistemas</h3>
                  <span className="inline-block mt-1.5 text-xs text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                    Concluído em 2025
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Competências */}
          <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl">
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4"></div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Competências Técnicas
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: "Desenvolvimento Back-end",
                  desc: "APIs RESTful, arquitetura de microsserviços e regras de negócio estruturadas.",
                  skills: ["Node.js", "Express", "Java", "REST API"],
                },
                {
                  title: "Bancos de Dados",
                  desc: "Modelagem relacional/não-relacional, otimização de consultas e persistência.",
                  skills: ["SQL", "MongoDB", "Mongoose", "PostgreSQL"],
                },
                {
                  title: "Engenharia de Dados & ETL",
                  desc: "Limpeza, manipulação e estruturação de grandes volumes de dados.",
                  skills: ["Python", "Pandas", "ETL", "Hadoop", "Spark"],
                },
                {
                  title: "Ferramentas & DevOps",
                  desc: "Ambiente de versionamento, deploy em nuvem e metodologias ágeis.",
                  skills: ["Git", "GitHub", "AWS", "CI/CD", "Scrum", "Kanban"],
                },
              ].map((group, idx) => (
                <div key={idx} className="border-b border-slate-900 pb-4 last:border-0 last:pb-0">
                  <h3 className="font-semibold text-white mb-1">{group.title}</h3>
                  <p className="text-slate-400 text-xs mb-3">{group.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className="px-2.5 py-1 text-xs rounded-md bg-slate-900 border border-slate-800 text-emerald-400 font-medium">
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
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="p-8 sm:p-10 rounded-2xl bg-slate-950/70 border border-slate-900 backdrop-blur-xl">
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-4"></div>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Projetos em Destaque
              </h2>
              <p className="text-slate-400 text-sm mt-1">Sistemas robustos desenvolvidos com foco em performance</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Projeto 1 */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  🛒 App Meu Mercadinho
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Ecossistema completo de gestão comercial e PDV, oferecendo controle de estoque, promoções automatizadas e relatórios operacionais em tempo real.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                {["React", "Vite", "Node.js", "Express", "MongoDB", "REST API"].map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Projeto 2 */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  🎓 Plataforma de Mentoria
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Solução para agendamento de sessões e acompanhamento de mentorados, construída em equipe utilizando metodologias ágeis e versionamento avançado.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                {["React", "Node.js", "Express", "Git", "Scrum"].map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Projeto 3 */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  🔐 Task Manager API
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  API RESTful altamente segura com autenticação JWT, criptografia, tratamento de exceções e documentação completa via Swagger.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                {["Node.js", "Express", "MongoDB", "JWT", "Swagger"].map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Projeto 4 */}
            <div className="group p-6 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  📊 Pipeline ETL & Dados
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Estrutura de extração, tratamento e transformação de dados brutos utilizando Python, focada na entrega de relatórios para inteligência de negócio.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                {["Python", "Pandas", "SQL", "ETL", "Data Science"].map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Projeto 5 (Full Width) */}
            <div className="md:col-span-2 group p-6 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition mb-3">
                  📈 Dashboard de Indicadores em Tempo Real
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Painel analítico integrado para monitoramento de faturamento, métricas operacionais e controle de fluxo, otimizando a tomada de decisões corporativas.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                {["React", "Chart.js", "Python", "SQL", "Tailwind CSS"].map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="max-w-4xl mx-auto px-6 pb-24 text-center">
        <div className="p-10 rounded-2xl bg-gradient-to-b from-slate-950 to-[#02040a] border border-slate-900 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-emerald-500 rounded-full"></div>
          <h2 className="text-3xl font-bold text-white mb-3 mt-2">Vamos construir algo incrível juntos?</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-8">
            Estou em busca de novos desafios e oportunidades para somar em equipes de tecnologia de alto nível.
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

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/5521967040419?text=Ol%C3%A1%20Ewerton,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-900/30 hover:scale-105"
            >
              💬 Falar no WhatsApp
            </a>

            <a
              href="https://www.linkedin.com/in/ewerton-vares-15932573/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-900/30 hover:scale-105"
            >
              💼 LinkedIn
            </a>

            <a
              href="Curriculo_Ewerton_BackEnd.docx"
              download
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:scale-105"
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