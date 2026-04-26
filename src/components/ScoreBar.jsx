export default function ScoreBar({ score, totalRequests, currentIndex }) {
  const progress = totalRequests > 0 ? (currentIndex / totalRequests) * 100 : 0

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 20px",
      background: "var(--bg-panel)",
      borderBottom: "1px solid var(--border)",
      fontFamily: "var(--font-mono)",
      fontSize: "13px",
      flexShrink: 0
    }}>
      <div style={{ display: "flex", gap: "20px" }}>
        <span style={{ color: "var(--accent-approve)" }}>
          Corretas: {score.correct}
        </span>
        <span style={{ color: "var(--accent-reject)" }}>
          Erros: {score.wrong}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "140px",
          height: "6px",
          background: "var(--border)",
          borderRadius: "3px",
          overflow: "hidden"
        }}>
          <div style={{
            width: `${progress}%`,
            height: "100%",
            background: "var(--accent-neutral)",
            borderRadius: "3px",
            transition: "width 0.3s ease"
          }} />
        </div>
        <span style={{ color: "var(--text-secondary)", minWidth: "60px", textAlign: "right" }}>
          {currentIndex} / {totalRequests}
        </span>
      </div>
    </div>
  )
}