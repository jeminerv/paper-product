export default function RulebookPanel({ phase }) {
  return (
    <div style={{
      width: "260px",
      minWidth: "260px",
      background: "var(--bg-panel)",
      borderRight: "1px solid var(--border)",
      padding: "20px",
      overflowY: "auto",
      fontFamily: "var(--font-mono)",
      fontSize: "13px"
    }}>
      <div style={{
        fontSize: "10px",
        letterSpacing: "0.15em",
        color: "var(--text-muted)",
        marginBottom: "12px",
        textTransform: "uppercase"
      }}>
        Manual de Regras
      </div>
      <div style={{
        fontWeight: "bold",
        color: "var(--text-primary)",
        marginBottom: "16px",
        lineHeight: "1.4",
        fontSize: "13px"
      }}>
        {phase.rulesTitle}
      </div>
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
        {phase.rules.map((rule, i) => (
          <li key={i} style={{ display: "flex", gap: "10px", color: "var(--text-secondary)", lineHeight: "1.55" }}>
            <span style={{ color: "var(--accent-warn)", flexShrink: 0 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}