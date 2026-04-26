import { useEffect, useCallback } from "react"
import { useTimer } from "../hooks/useTimer"
import RulebookPanel from "./RulebookPanel"
import RequestCard from "./RequestCard"
import DecisionButtons from "./DecisionButtons"
import TimerBar from "./TimerBar"
import ScoreBar from "./ScoreBar"

export default function GameBoard({
  phase,
  request,
  requestIndex,
  totalRequests,
  score,
  onDecide,
  onTimeExpired,
  isDeciding
}) {
  const handleExpire = useCallback(() => {
    onTimeExpired(request)
  }, [request, onTimeExpired])

  const { timeLeft, start, reset } = useTimer(phase.timePerRequest, handleExpire)

  useEffect(() => {
    reset(phase.timePerRequest)
    const timer = setTimeout(() => {
      start()
    }, 50)
    return () => clearTimeout(timer)
  }, [request?.id, phase.timePerRequest])

  const handleDecide = useCallback((choice) => {
    onDecide(choice, request)
  }, [request, onDecide])

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ScoreBar
        score={score}
        totalRequests={totalRequests}
        currentIndex={requestIndex}
      />
      <TimerBar timeLeft={timeLeft} totalTime={phase.timePerRequest} />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <RulebookPanel phase={phase} />
        <main style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 24px",
          overflowY: "auto"
        }}>
          <RequestCard
            request={request}
            index={requestIndex}
            total={totalRequests}
          />
          <DecisionButtons
            onDecide={handleDecide}
            disabled={isDeciding}
          />
        </main>
      </div>
    </div>
  )
}