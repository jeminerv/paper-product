export const REQUESTS = {
  phase1: [
    {
      id: "p1_01",
      userName: "Carlos Mendes",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Relatorio",
      department: "Financeiro",
      timestamp: "14:32",
      flags: [],
      correct: "approve",
      explanation:
        "Usuarios comuns tem permissao para visualizar dados. Esta acao esta dentro do nivel permitido para o perfil."
    },
    {
      id: "p1_02",
      userName: "Ana Ferreira",
      userProfile: "usuario",
      action: "exportar_dados",
      actionLabel: "Exportar Base de Dados",
      department: "Marketing",
      timestamp: "09:15",
      flags: [],
      correct: "reject",
      explanation:
        "Usuarios comuns nao podem exportar dados. Esta acao e restrita a Analistas e Admins. Aprovar isso seria uma falha de seguranca."
    },
    {
      id: "p1_03",
      userName: "Roberto Silva",
      userProfile: "analista",
      action: "exportar_dados",
      actionLabel: "Exportar Relatorio Mensal",
      department: "Operacoes",
      timestamp: "11:00",
      flags: [],
      correct: "approve",
      explanation:
        "Analistas tem permissao explicita para exportar dados. Solicitacao valida dentro das regras vigentes."
    },
    {
      id: "p1_04",
      userName: "Juliana Costa",
      userProfile: "analista",
      action: "deletar_registro",
      actionLabel: "Deletar Registro Duplicado",
      department: "TI",
      timestamp: "16:45",
      flags: [],
      correct: "reject",
      explanation:
        "Analistas podem visualizar e exportar, mas nao deletar. Mesmo que a intencao seja legitima, a acao esta fora do nivel de permissao."
    },
    {
      id: "p1_05",
      userName: "Marcos Admin",
      userProfile: "admin",
      action: "deletar_registro",
      actionLabel: "Remover Usuario Inativo",
      department: "RH",
      timestamp: "10:20",
      flags: [],
      correct: "approve",
      explanation:
        "Admins tem permissao total. Esta acao e valida independente do tipo."
    },
    {
      id: "p1_06",
      userName: "Fernanda Lima",
      userProfile: "usuario",
      action: "alterar_permissao",
      actionLabel: "Alterar Permissao de Colega",
      department: "Suporte",
      timestamp: "13:00",
      flags: [],
      correct: "reject",
      explanation:
        "Usuarios comuns nao podem alterar permissoes. Esta e uma das acoes mais sensiveis do sistema e exige nivel Admin."
    },
    {
      id: "p1_07",
      userName: "Diego Rocha",
      userProfile: "analista",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Dashboard",
      department: "Vendas",
      timestamp: "08:55",
      flags: [],
      correct: "approve",
      explanation:
        "Analistas incluem todas as permissoes de Usuario. Visualizar esta claramente dentro do permitido."
    },
    {
      id: "p1_08",
      userName: "Patricia Admin",
      userProfile: "admin",
      action: "exportar_dados",
      actionLabel: "Exportar Dados para Auditoria",
      department: "Juridico",
      timestamp: "17:10",
      flags: [],
      correct: "approve",
      explanation:
        "Admins podem executar qualquer acao documentada no sistema. Exportacao aprovada."
    }
  ],

  phase2: [
    {
      id: "p2_01",
      userName: "Lucas Barros",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Relatorio",
      department: "Financeiro",
      timestamp: "10:00",
      flags: [],
      correct: "approve",
      explanation:
        "Usuario comum, acao de visualizacao, dentro do horario comercial. Todos os criterios atendidos."
    },
    {
      id: "p2_02",
      userName: "Camila Souza",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Relatorio",
      department: "Financeiro",
      timestamp: "22:30",
      flags: [],
      correct: "reject",
      explanation:
        "A acao seria permitida, mas o horario esta fora da janela comercial (08h-18h). Usuarios comuns so operam em horario comercial."
    },
    {
      id: "p2_03",
      userName: "Thiago Nunes",
      userProfile: "analista",
      action: "exportar_dados",
      actionLabel: "Exportar Dados Noturnos",
      department: "TI",
      timestamp: "23:15",
      flags: [],
      correct: "approve",
      explanation:
        "Analistas podem exportar em qualquer horario. A restricao de horario comercial se aplica apenas a Usuarios comuns."
    },
    {
      id: "p2_04",
      userName: "Renata Gomes",
      userProfile: "usuario",
      action: "exportar_dados",
      actionLabel: "Exportar Planilha",
      department: "RH",
      timestamp: "14:00",
      flags: [],
      correct: "reject",
      explanation:
        "Usuarios comuns nao exportam dados, independente do horario. Duas regras violadas: perfil insuficiente e acao nao permitida."
    },
    {
      id: "p2_05",
      userName: "Alexandre Admin",
      userProfile: "admin",
      action: "deletar_registro",
      actionLabel: "Purgar Logs Antigos",
      department: "Infra",
      timestamp: "03:00",
      flags: [],
      correct: "approve",
      explanation:
        "Admins operam qualquer acao em qualquer horario. Manutencao noturna e um caso tipico e valido."
    },
    {
      id: "p2_06",
      userName: "Isabela Torres",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Relatorio",
      department: "Vendas",
      timestamp: "07:45",
      flags: [],
      correct: "reject",
      explanation:
        "07h45 esta antes do inicio do horario comercial (08h00). Mesmo que o perfil e a acao estejam corretos, o horario invalida a solicitacao."
    },
    {
      id: "p2_07",
      userName: "Felipe Analista",
      userProfile: "analista",
      action: "visualizar_relatorio",
      actionLabel: "Verificar Metricas",
      department: "Produto",
      timestamp: "06:30",
      flags: [],
      correct: "approve",
      explanation:
        "Analistas nao tem restricao de horario. Podem visualizar e exportar a qualquer hora do dia."
    },
    {
      id: "p2_08",
      userName: "Vanessa Lima",
      userProfile: "usuario",
      action: "alterar_permissao",
      actionLabel: "Atualizar Perfil de Colega",
      department: "Suporte",
      timestamp: "11:20",
      flags: [],
      correct: "reject",
      explanation:
        "Usuarios comuns nao podem alterar permissoes, mesmo dentro do horario comercial. O perfil nao autoriza esta acao."
    },
    {
      id: "p2_09",
      userName: "Gustavo Admin",
      userProfile: "admin",
      action: "alterar_permissao",
      actionLabel: "Configurar Acessos em Lote",
      department: "TI",
      timestamp: "18:00",
      flags: [],
      correct: "approve",
      explanation:
        "18h00 ainda esta dentro do horario comercial. Admin com acao valida no limite do horario. Aprovado."
    },
    {
      id: "p2_10",
      userName: "Larissa Campos",
      userProfile: "analista",
      action: "deletar_registro",
      actionLabel: "Remover Entrada Duplicada",
      department: "Dados",
      timestamp: "15:00",
      flags: [],
      correct: "reject",
      explanation:
        "Analistas nao podem deletar registros. Esta acao requer nivel Admin, independente do horario ou intencao declarada."
    }
  ],

  phase3: [
    {
      id: "p3_01",
      userName: "Bruno Analista",
      userProfile: "analista",
      action: "deletar_registro",
      actionLabel: "Deletar Registro Corrompido",
      department: "Dados",
      timestamp: "14:00",
      flags: ["acesso_especial"],
      correct: "approve",
      explanation:
        "Este analista tem a flag acesso_especial, que autoriza exclusivamente a acao de deletar. Excecao documentada e valida."
    },
    {
      id: "p3_02",
      userName: "Monica Silva",
      userProfile: "analista",
      action: "deletar_registro",
      actionLabel: "Deletar Registro Antigo",
      department: "Arquivo",
      timestamp: "10:30",
      flags: [],
      correct: "reject",
      explanation:
        "Analistas comuns nao podem deletar. Apenas analistas com acesso_especial tem essa permissao. Sem a flag, a regra padrao se aplica."
    },
    {
      id: "p3_03",
      userName: "Paulo Gomes",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Visualizar Painel",
      department: "Marketing",
      timestamp: "09:00",
      flags: ["conta_bloqueada"],
      correct: "reject",
      explanation:
        "Contas bloqueadas sao rejeitadas automaticamente, independente da acao, perfil ou horario. Esta regra tem prioridade maxima."
    },
    {
      id: "p3_04",
      userName: "Sandra Admin",
      userProfile: "admin",
      action: "deletar_registro",
      actionLabel: "Remover Usuario",
      department: "RH",
      timestamp: "11:00",
      flags: ["conta_bloqueada"],
      correct: "reject",
      explanation:
        "Mesmo sendo Admin, a flag conta_bloqueada torna a conta inoperante. Nenhuma acao e aprovada para contas bloqueadas."
    },
    {
      id: "p3_05",
      userName: "Eduardo Costa",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Ver Relatorio de Vendas",
      department: "Comercial",
      timestamp: "14:30",
      flags: [],
      correct: "approve",
      explanation:
        "Usuario comum, acao basica, horario comercial, sem flags restritivas. Aprovacao correta."
    },
    {
      id: "p3_06",
      userName: "Tatiana Rocha",
      userProfile: "analista",
      action: "exportar_dados",
      actionLabel: "Exportar Dados de Clientes",
      department: "CRM",
      timestamp: "21:00",
      flags: ["acesso_especial"],
      correct: "approve",
      explanation:
        "A flag acesso_especial nao restringe outras permissoes. Analistas podem exportar em qualquer horario. Aprovado."
    },
    {
      id: "p3_07",
      userName: "Rafael Mendes",
      userProfile: "analista",
      action: "alterar_permissao",
      actionLabel: "Modificar Acesso de Colega",
      department: "TI",
      timestamp: "10:00",
      flags: ["acesso_especial"],
      correct: "reject",
      explanation:
        "A flag acesso_especial autoriza apenas a acao de deletar. Alterar permissoes continua sendo exclusivo de Admins."
    },
    {
      id: "p3_08",
      userName: "Carla Admin",
      userProfile: "admin",
      action: "exportar_dados",
      actionLabel: "Backup Completo",
      department: "Infra",
      timestamp: "02:00",
      flags: [],
      correct: "approve",
      explanation:
        "Admin sem restricoes. Backup noturno e um caso operacional comum e valido."
    },
    {
      id: "p3_09",
      userName: "Henrique User",
      userProfile: "usuario",
      action: "visualizar_relatorio",
      actionLabel: "Acessar Painel",
      department: "Vendas",
      timestamp: "19:30",
      flags: [],
      correct: "reject",
      explanation:
        "19h30 esta fora do horario comercial. Usuarios comuns so operam entre 08h e 18h. Perfil e acao corretos, horario invalido."
    },
    {
      id: "p3_10",
      userName: "Priscila Analista",
      userProfile: "analista",
      action: "deletar_registro",
      actionLabel: "Limpar Cache de Sistema",
      department: "TI",
      timestamp: "03:00",
      flags: ["acesso_especial"],
      correct: "approve",
      explanation:
        "Analista com acesso especial pode deletar. Analistas nao tem restricao de horario. Dupla confirmacao: aprovado."
    },
    {
      id: "p3_11",
      userName: "Wendell Ops",
      userProfile: "usuario",
      action: "exportar_dados",
      actionLabel: "Exportar Metricas",
      department: "Operacoes",
      timestamp: "16:00",
      flags: ["acesso_especial"],
      correct: "reject",
      explanation:
        "A flag acesso_especial e valida apenas para Analistas. Usuarios comuns nao ganham permissoes extras com ela. A regra base prevalece."
    },
    {
      id: "p3_12",
      userName: "Viviane TI",
      userProfile: "analista",
      action: "visualizar_relatorio",
      actionLabel: "Ver Logs de Sistema",
      department: "TI",
      timestamp: "08:00",
      flags: ["conta_bloqueada"],
      correct: "reject",
      explanation:
        "A flag conta_bloqueada cancela qualquer analise posterior. Mesmo uma acao simples de visualizacao e bloqueada."
    }
  ]
}