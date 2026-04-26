import { useState, useCallback } from "react"
import { PHASES } from "../data/phases"
import { REQUESTS } from "../data/requests"
import { calculateScore, didPassPhase } from "../utils/scoring"

export function useGameEngine() {
  const [gameState, setGameState] = useState("intro")
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0)
  const [currentRequestIndex, setCurrentRequestIndex] = useState(0)
  const [decisions, setDecisions] = useState([])
  const [lastDecision, setLastDecision] = useState(null)
  const [isRetry, setIsRetry] = useState(false)

  const currentPhase = PHASES[currentPhaseIndex]
  const phaseKey = `phase${currentPhase?.id}`
  const phaseRequests = REQUESTS[phaseKey] || []
  const currentRequest = phaseRequests[currentRequestIndex]
  const isLastRequest = currentRequestIndex >= phaseRequests.length - 1
  const totalPhases = PHASES.length

  const startGame = useCallback(() => {
    setCurrentPhaseIndex(0)
    setCurrentRequestIndex(0)
    setDecisions([])
    setLastDecision(null)
    setIsRetry(false)
    setGameState("phase_intro")
  }, [])

  const startPhase = useCallback(() => {
    setCurrentRequestIndex(0)
    setDecisions([])
    setLastDecision(null)
    setGameState("playing")
  }, [])

  const makeDecision = useCallback((playerChoice, currentReq) => {
    if (!currentReq) return

    const correct = currentReq.correct
    const wasCorrect = playerChoice === correct

    const decision = {
      requestId: currentReq.id,
      playerChoice,
      correct,
      wasCorrect,
      explanation: currentReq.explanation
    }

    setLastDecision(decision)
    setDecisions(prev => [...prev, decision])
    setGameState("feedback")
  }, [])

  const handleTimeExpired = useCallback((currentReq) => {
    if (!currentReq) return

    const decision = {
      requestId: currentReq.id,
      playerChoice: "timeout",
      correct: currentReq.correct,
      wasCorrect: false,
      explanation:
        "Tempo esgotado. A solicitacao foi ignorada, o que gera inconsistencia no sistema."
    }

    setLastDecision(decision)
    setDecisions(prev => [...prev, decision])
    setGameState("feedback")
  }, [])

  const nextRequest = useCallback(() => {
    if (isLastRequest) {
      setGameState("phase_result")
    } else {
      setCurrentRequestIndex(prev => prev + 1)
      setGameState("playing")
    }
  }, [isLastRequest])

  const nextPhase = useCallback((currentDecisions, phase) => {
    const passed = didPassPhase(currentDecisions, phase.passingScore)

    if (!passed) {
      setIsRetry(true)
      setCurrentRequestIndex(0)
      setDecisions([])
      setLastDecision(null)
      setGameState("phase_intro")
      return
    }

    const nextIndex = currentPhaseIndex + 1
    if (nextIndex >= PHASES.length) {
      setGameState("game_complete")
    } else {
      setIsRetry(false)
      setCurrentPhaseIndex(nextIndex)
      setCurrentRequestIndex(0)
      setDecisions([])
      setLastDecision(null)
      setGameState("phase_intro")
    }
  }, [currentPhaseIndex])

  const score = calculateScore(decisions)

  return {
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
  }
}