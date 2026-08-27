export default function AcademicCard() {
  return (
    <div className="bg-slate-800 rounded-2xl p-8">
      <h3 className="text-3xl font-bold text-sky-400 mb-6">
        Formação Acadêmica
      </h3>

      <div className="space-y-6">
        <div>
          <h4 className="text-xl font-semibold text-white">
            Pós-graduação em Ciência de Dados
          </h4>

          <p className="text-slate-400">
            Estácio • Conclusão prevista para 2026
          </p>

          <p className="text-slate-300 mt-2">
            Estudos voltados para análise de dados,
            machine learning, estatística aplicada e
            processamento de grandes volumes de informação.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold text-white">
            Pós-graduação em Engenharia de Software
          </h4>

          <p className="text-slate-400">
            Descomplica • Conclusão prevista para 2026
          </p>

          <p className="text-slate-300 mt-2">
            Foco em arquitetura de software,
            metodologias ágeis, qualidade de código
            e desenvolvimento de sistemas escaláveis.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold text-white">
            Bacharelado em Análise de Sistemas
          </h4>

          <p className="text-slate-400">
            Concluído em 2025
          </p>

          <p className="text-slate-300 mt-2">
            Formação voltada para desenvolvimento de software,
            banco de dados, engenharia de requisitos,
            programação e gestão de projetos.
          </p>
        </div>
      </div>
    </div>
  );
}