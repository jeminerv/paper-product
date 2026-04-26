import { useGameEngine } from "./hooks/useGameEngine"
import PhaseIntro from "./components/PhaseIntro"
import GameBoard from "./components/GameBoard"
import FeedbackOverlay from "./components/FeedbackOverlay"
import { calculateScore } from "./utils/scoring"

// ── Tela de intro e tela final compartilham este estilo de container
const centerLayout = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px 24px",
  textAlign: "center"
}

const monoLabel = {
  fontFamily: "var(--font-mono)",
  fontSize: "11px",
  letterSpacing: "0.2em",
  color: "var(--text-muted)",
  marginBottom: "16px"
}

function StartButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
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
      {children}
    </button>
  )
}

export default function App() {
  const {
    gameState,
    currentPhase,
    currentRequest,
    currentRequestIndex,
    decisions,
    lastDecision,
    score,
    totalPhases,
    currentPhaseIndex,
    phaseRequests,
    isRetry,
    startGame,
    startPhase,
    makeDecision,
    handleTimeExpired,
    nextRequest,
    nextPhase
  } = useGameEngine()

  // ── TELA INICIAL ──────────────────────────────────────────────
  if (gameState === "intro") {
    return (
      <div style={centerLayout}>
        <div style={monoLabel}>SISTEMA DE CONTROLE DE ACESSO v1.0</div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "700",
          marginBottom: "20px",
          lineHeight: "1.2",
          letterSpacing: "0.05em"
        }}>
          ACCESS GATE
        </h1>
        <p style={{
          maxWidth: "440px",
          color: "var(--text-secondary)",
          lineHeight: "1.7",
          marginBottom: "12px",
          fontSize: "15px"
        }}>
          Voce e o responsavel por aprovar ou rejeitar solicitacoes de acesso ao sistema.
          Cada decisao tem consequencias. Leia as regras. Analise os dados. Decida com cuidado.
        </p>
        <p style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          color: "var(--text-muted)",
          marginBottom: "48px"
        }}>
          3 fases &nbsp;|&nbsp; dificuldade crescente &nbsp;|&nbsp; tempo limitado por decisao
        </p>
        <StartButton onClick={startGame}>INICIAR</StartButton>
      </div>
    )
  }

  // ── INTRO DE FASE ─────────────────────────────────────────────
  if (gameState === "phase_intro" && currentPhase) {
    return (
      <div style={{ height: "100vh" }}>
        <PhaseIntro
          phase={currentPhase}
          phaseIndex={currentPhaseIndex}
          totalPhases={totalPhases}
          onStart={startPhase}
          isRetry={isRetry}
        />
      </div>
    )
  }

  // ── JOGO ATIVO (playing + feedback) ──────────────────────────
  if ((gameState === "playing" || gameState === "feedback") && currentPhase) {
    return (
      <div style={{ height: "100vh" }}>
        <GameBoard
          phase={currentPhase}
          request={currentRequest}
          requestIndex={currentRequestIndex}
          totalRequests={phaseRequests.length}
          score={score}
          onDecide={makeDecision}
          onTimeExpired={handleTimeExpired}
          isDeciding={gameState === "feedback"}
        />
        {gameState === "feedback" && lastDecision && (
          <FeedbackOverlay
            decision={lastDecision}
            onContinue={nextRequest}
          />
        )}
      </div>
    )
  }

  // ── RESULTADO DA FASE ─────────────────────────────────────────
  if (gameState === "phase_result" && currentPhase) {
    const phaseScore = calculateScore(decisions)
    const passed = phaseScore.accuracy >= currentPhase.passingScore * 100

    return (
      <div style={centerLayout}>
        <div style={{
          ...monoLabel,
          color: passed ? "var(--accent-approve)" : "var(--accent-reject)"
        }}>
          {passed ? "FASE CONCLUIDA" : "RESULTADO INSUFICIENTE"}
        </div>

        <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: "700", marginBottom: "32px" }}>
          {phaseScore.accuracy}% de acerto
        </h2>

        <div style={{ display: "flex", gap: "48px", marginBottom: "32px", fontFamily: "var(--font-mono)" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "36px", color: "var(--accent-approve)", fontWeight: "bold" }}>
              {phaseScore.correct}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px", letterSpacing: "0.1em" }}>
              CORRETAS
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "36px", color: "var(--accent-reject)", fontWeight: "bold" }}>
              {phaseScore.wrong}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px", letterSpacing: "0.1em" }}>
              ERROS
            </div>
          </div>
        </div>

        <p style={{
          color: "var(--text-secondary)",
          marginBottom: "40px",
          maxWidth: "380px",
          lineHeight: "1.65",
          fontSize: "15px"
        }}>
          {passed
            ? "Voce atingiu o criterio minimo. Prepare-se para a proxima fase."
            : `Criterio minimo: ${Math.round(currentPhase.passingScore * 100)}% de acerto. Tente novamente.`
          }
        </p>

        <button
          onClick={() => nextPhase(decisions, currentPhase)}
          style={{
            padding: "14px 48px",
            background: passed ? "var(--accent-approve)" : "var(--accent-reject)",
            border: "none",
            color: passed ? "#000" : "#fff",
            fontFamily: "var(--font-mono)",
            fontSize: "14px",
            letterSpacing: "0.15em",
            borderRadius: "3px",
            cursor: "pointer"
          }}
        >
          {passed ? "PROXIMA FASE" : "TENTAR NOVAMENTE"}
        </button>
      </div>
    )
  }

  // ── JOGO COMPLETO ─────────────────────────────────────────────
  if (gameState === "game_complete") {
    return (
      <div style={centerLayout}>
        <div style={{ ...monoLabel, color: "var(--accent-approve)" }}>
          SISTEMA ENCERRADO
        </div>
        <h1 style={{
          fontSize: "clamp(22px, 3.5vw, 34px)",
          fontWeight: "700",
          marginBottom: "24px",
          lineHeight: "1.3"
        }}>
          Todas as fases concluidas.
        </h1>
        <p style={{
          maxWidth: "500px",
          color: "var(--text-secondary)",
          lineHeight: "1.75",
          marginBottom: "16px",
          fontSize: "15px"
        }}>
          Em sistemas reais, cada decisao errada tem custo. Usuarios bloqueados incorretamente
          criam atrito. Acessos liberados sem criterio criam vulnerabilidade. QA e produto
          existem para tomar as decisoes certas, no momento certo, com as informacoes disponiveis.
        </p>
        <p style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          color: "var(--text-muted)",
          marginBottom: "48px"
        }}>
          Esse e o trabalho.
        </p>
        <StartButton onClick={() => window.location.reload()}>
          REINICIAR
        </StartButton>
      </div>
    )
  }

  return null
}