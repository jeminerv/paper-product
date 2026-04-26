function isWithinBusinessHours(timestamp) {
  const [hours, minutes] = timestamp.split(":").map(Number)
  const totalMinutes = hours * 60 + minutes
  return totalMinutes >= 480 && totalMinutes <= 1080
}

const BASE_PERMISSIONS = {
  usuario: ["visualizar_relatorio"],
  analista: ["visualizar_relatorio", "exportar_dados"],
  admin: ["visualizar_relatorio", "exportar_dados", "deletar_registro", "alterar_permissao"]
}

export function validateRequest(request, phaseId) {
  const { userProfile, action, timestamp, flags = [] } = request

  if (flags.includes("conta_bloqueada")) {
    return {
      correct: "reject",
      reason: "Conta com flag conta_bloqueada. Nenhuma acao permitida."
    }
  }

  if (phaseId >= 2 && userProfile === "usuario") {
    if (!isWithinBusinessHours(timestamp)) {
      return {
        correct: "reject",
        reason: "Usuario comum fora do horario comercial (08h-18h)."
      }
    }
  }

  if (
    phaseId >= 3 &&
    userProfile === "analista" &&
    action === "deletar_registro" &&
    flags.includes("acesso_especial")
  ) {
    return { correct: "approve", reason: "Analista com acesso especial autorizado a deletar." }
  }

  const allowed = BASE_PERMISSIONS[userProfile] || []
  if (allowed.includes(action)) {
    return { correct: "approve", reason: "Acao dentro das permissoes do perfil." }
  }

  return { correct: "reject", reason: "Acao nao autorizada para este perfil." }
}