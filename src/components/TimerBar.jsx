export default function TimerBar({ timeLeft, totalTime }) {
  const percent = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0
  const isUrgent = percent < 30
  const isCritical = percent < 15

  const color = isCritical
    ? "var(--accent-reject)"
    : isUrgent
    ? "var(--accent-warn)"
    : "var(--accent-approve)"

  return (
    <div style={{
      padding: "8px 20px",
      background: "var(--bg-panel)",
      borderBottom: "1px solid var(--border)",
      flexShrink: 0
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "4px",
        fontSize: "12px",
        fontFamily: "var(--font-mono)"
      }}>
        <span style={{ color: "var(--text-muted)" }}>TEMPO</span>
        <span style={{ color, fontWeight: isCritical ? "bold" : "normal" }}>
          {timeLeft}s
        </span>
      </div>
      <div style={{
        height: "4px",
        background: "var(--border)",
        borderRadius: "2px",
        overflow: "hidden"
      }}>
        <div style={{
          width: `${percent}%`,
          height: "100%",
          background: color,
          borderRadius: "2px",
          transition: "width 1s linear, background 0.3s ease"
        }} />
      </div>
    </div>
  )
}