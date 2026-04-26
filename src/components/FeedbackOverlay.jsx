export default function FeedbackOverlay({ decision, onContinue }) {
  if (!decision) return null

  const isCorrect = decision.wasCorrect
  const isTimeout = decision.playerChoice === "timeout"

  const statusLabel = isTimeout
    ? "TEMPO ESGOTADO"
    : isCorrect
    ? "DECISAO CORRETA"
    : "DECISAO INCORRETA"

  const statusColor = isCorrect ? "var(--accent-approve)" : "var(--accent-reject)"

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0, 0, 0, 0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 100,
      padding: "20px"
    }}>
      <div style={{
        background: "var(--bg-card)",
        border: `1px solid ${statusColor}`,
        borderRadius: "4px",
        padding: "36px",
        maxWidth: "460px",
        width: "100%"
      }}>
        <div style={{
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.15em",
          color: statusColor,
          marginBottom: "16px"
        }}>
          {statusLabel}
        </div>

        <div style={{
          fontSize: "14px",
          color: "var(--text-secondary)",
          lineHeight: "1.7",
          marginBottom: "24px",
          padding: "16px",
          background: isCorrect ? "var(--correct-bg)" : "var(--wrong-bg)",
          borderRadius: "3px"
        }}>
          {decision.explanation}
        </div>

        {!isCorrect && (
          <div style={{
            fontSize: "12px",
            fontFamily: "var(--font-mono)",
            color: "var(--text-muted)",
            marginBottom: "24px"
          }}>
            Resposta correta:{" "}
            <span style={{ color: decision.correct === "approve" ? "var(--accent-approve)" : "var(--accent-reject)" }}>
              {decision.correct === "approve" ? "APROVAR" : "REJEITAR"}
            </span>
          </div>
        )}

        <button
          onClick={onContinue}
          style={{
            width: "100%",
            padding: "13px",
            background: "var(--accent-neutral)",
            color: "#fff",
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            letterSpacing: "0.1em",
            border: "none",
            borderRadius: "3px",
            cursor: "pointer"
          }}
        >
          CONTINUAR
        </button>
      </div>
    </div>
  )
}