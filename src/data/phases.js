export const PHASES = [
  {
    id: 1,
    title: "Fase 1: Permissoes Basicas",
    description:
      "Analise solicitacoes de acesso. A regra e simples: cada perfil tem acoes permitidas. Consulte o manual antes de decidir.",
    rulesTitle: "Regras de Permissao",
    rules: [
      "Usuarios comuns podem apenas VISUALIZAR dados.",
      "Analistas podem VISUALIZAR e EXPORTAR dados.",
      "Admins podem fazer qualquer acao.",
      "Nenhum perfil pode executar acoes fora do seu nivel."
    ],
    requestCount: 8,
    timePerRequest: 30,
    passingScore: 0.75
  },
  {
    id: 2,
    title: "Fase 2: Janela de Horario",
    description:
      "Novas regras entraram em vigor. Alem do perfil, agora o horario da solicitacao importa. Leia o manual com atencao.",
    rulesTitle: "Regras de Permissao + Horario",
    rules: [
      "Usuarios comuns: apenas VISUALIZAR, apenas em horario comercial (08h-18h).",
      "Analistas: VISUALIZAR e EXPORTAR, qualquer horario.",
      "Admins: qualquer acao, qualquer horario.",
      "Solicitacoes fora do horario permitido devem ser REJEITADAS.",
      "Acao correta no horario errado ainda e REJEICAO."
    ],
    requestCount: 10,
    timePerRequest: 25,
    passingScore: 0.75
  },
  {
    id: 3,
    title: "Fase 3: Excecoes e Armadilhas",
    description:
      "O sistema agora tem excecoes documentadas. Algumas solicitacoes parecem erradas mas sao validas. Outras parecem certas mas escondem um problema.",
    rulesTitle: "Regras com Excecoes",
    rules: [
      "Usuarios comuns: VISUALIZAR em horario comercial.",
      "Analistas: VISUALIZAR e EXPORTAR qualquer horario.",
      "Admins: qualquer acao.",
      "EXCECAO: Analistas com flag acesso_especial podem DELETAR registros.",
      "EXCECAO: Usuarios com conta_bloqueada devem ser rejeitados independente da acao.",
      "Contas bloqueadas tem prioridade sobre qualquer outra regra."
    ],
    requestCount: 12,
    timePerRequest: 20,
    passingScore: 0.8
  }
]