export default function DecisionButtons({ onDecide, disabled }) {
  return (
    <div style={{ display: "flex", gap: "16px", marginTop: "28px", width: "100%", maxWidth: "520px" }}>
      <button
        onClick={() => onDecide("approve")}
        disabled={disabled}
        style={{
          flex: 1,
          padding: "14px 20px",
          background: "transparent",
          border: "2px solid var(--accent-approve)",
          color: "var(--accent-approve)",
          fontFamily: "var(--font-mono)",
          fontSize: "14px",
          letterSpacing: "0.1em",
          borderRadius: "3px",
          transition: "background 0.15s ease, color 0.15s ease",
          opacity: disabled ? 0.4 : 1,
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        onMouseEnter={e => {
          if (!disabled) {
            e.currentTarget.style.background = "var(--accent-approve)"
            e.currentTarget.style.color = "#000"
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "transparent"
          e.currentTarget.style.color = "var(--accent-approve)"
        }}
      >
        APROVAR
      </button>

      <button
        onClick={() => onDecide("reject")}
        disabled={disabled}
        style={{
          flex: 1,
          padding: "14px 20px",
          background: "transparent",
          border: "2px solid var(--accent-reject)",
          color: "var(--accent-reject)",
          fontFamily: "var(--font-mono)",
          fontSize: "14px",
          letterSpacing: "0.1em",
          borderRadius: "3px",
          transition: "background 0.15s ease, color 0.15s ease",
          opacity: disabled ? 0.4 : 1,
          cursor: disabled ? "not-allowed" : "pointer"
        }}
        onMouseEnter={e => {
          if (!disabled) {
            e.currentTarget.style.background = "var(--accent-reject)"
            e.currentTarget.style.color = "#fff"
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "transparent"
          e.currentTarget.style.color = "var(--accent-reject)"
        }}
      >
        REJEITAR
      </button>
    </div>
  )
}