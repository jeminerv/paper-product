export default function PhaseIntro({ phase, phaseIndex, totalPhases, onStart, isRetry }) {
  return (
    <div style={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      textAlign: "center"
    }}>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        letterSpacing: "0.2em",
        color: isRetry ? "var(--accent-warn)" : "var(--text-muted)",
        marginBottom: "14px"
      }}>
        {isRetry ? "NOVA TENTATIVA" : `FASE ${phaseIndex + 1} DE ${totalPhases}`}
      </div>

      <h1 style={{
        fontSize: "clamp(20px, 3vw, 28px)",
        fontWeight: "700",
        color: "var(--text-primary)",
        marginBottom: "16px",
        lineHeight: "1.3"
      }}>
        {phase.title}
      </h1>

      <p style={{
        maxWidth: "460px",
        color: "var(--text-secondary)",
        fontSize: "15px",
        lineHeight: "1.65",
        marginBottom: "24px"
      }}>
        {phase.description}
      </p>

      {isRetry && (
        <p style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          color: "var(--accent-warn)",
          marginBottom: "24px",
          maxWidth: "400px",
          lineHeight: "1.6"
        }}>
          Pontuacao insuficiente para avançar. Leia as regras com atencao antes de continuar.
        </p>
      )}

      <p style={{
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        color: "var(--text-muted)",
        marginBottom: "40px",
        lineHeight: "1.8"
      }}>
        {phase.requestCount} solicitacoes &nbsp;|&nbsp; {phase.timePerRequest}s por decisao &nbsp;|&nbsp; Minimo: {Math.round(phase.passingScore * 100)}% de acerto
      </p>

      <button
        onClick={onStart}
        style={{
          padding: "14px 52px",
          background: "transparent",
          border: "2px solid var(--text-primary)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-mono)",
          fontSize: "14px",
          letterSpacing: "0.15em",
          borderRadius: "3px",
          cursor: "pointer",
          transition: "background 0.15s ease, color 0.15s ease"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "var(--text-primary)"
          e.currentTarget.style.color = "var(--bg-primary)"
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "transparent"
          e.currentTarget.style.color = "var(--text-primary)"
        }}
      >
        {isRetry ? "TENTAR NOVAMENTE" : "INICIAR FASE"}
      </button>
    </div>
  )
}