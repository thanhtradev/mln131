import { useReducer, useEffect, useRef } from 'react'

const INITIAL_STATE = {
  currentPhase: 'intro',
  openedCards: [],
  phase1Answer: null,
  phase2Result: {},
  phase3Result: {},
  phase4Order: [],
  attempts: { p1: 0, p2: 0, p3: 0, p4: 0 },
  stamps: [],
  timeLeft: 900,
  timerRunning: false,
  activeFile: null,
  connections: [],
  pendingStamp: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'START_GAME':
      return { ...state, currentPhase: 'phase1', timerRunning: true }

    case 'OPEN_CARD':
      if (state.openedCards.includes(action.id)) {
        return { ...state, activeFile: action.id }
      }
      return {
        ...state,
        openedCards: [...state.openedCards, action.id],
        activeFile: action.id,
      }

    case 'SET_ACTIVE_FILE':
      return { ...state, activeFile: action.id }

    case 'PHASE1_ANSWER':
      return {
        ...state,
        phase1Answer: action.answer,
        attempts: { ...state.attempts, p1: state.attempts.p1 + 1 },
      }

    case 'PHASE1_CORRECT':
      return {
        ...state,
        connections: [...state.connections, ...action.connections],
        pendingStamp: 'RESOLVED',
      }

    case 'PHASE2_UPDATE':
      return { ...state, phase2Result: action.result }

    case 'PHASE2_ATTEMPT':
      return {
        ...state,
        attempts: { ...state.attempts, p2: state.attempts.p2 + 1 },
      }

    case 'PHASE2_CORRECT':
      return { ...state, pendingStamp: 'ANALYZED' }

    case 'PHASE3_UPDATE':
      return { ...state, phase3Result: action.result }

    case 'PHASE3_ATTEMPT':
      return {
        ...state,
        attempts: { ...state.attempts, p3: state.attempts.p3 + 1 },
      }

    case 'PHASE3_CORRECT':
      return {
        ...state,
        connections: [...state.connections, ...action.connections],
        pendingStamp: 'VERIFIED',
      }

    case 'PHASE4_UPDATE':
      return { ...state, phase4Order: action.order }

    case 'PHASE4_ATTEMPT':
      return {
        ...state,
        attempts: { ...state.attempts, p4: state.attempts.p4 + 1 },
      }

    case 'PHASE4_CORRECT':
      return { ...state, pendingStamp: 'CASE_CLOSED' }

    case 'STAMP_SHOWN':
      return {
        ...state,
        stamps: [...state.stamps, state.pendingStamp],
        pendingStamp: null,
      }

    case 'ADVANCE_PHASE':
      return {
        ...state,
        currentPhase: action.phase,
        activeFile: null,
        openedCards: [],
      }

    case 'TICK':
      if (!state.timerRunning || state.timeLeft <= 0) return state
      return { ...state, timeLeft: state.timeLeft - 1 }

    case 'STOP_TIMER':
      return { ...state, timerRunning: false }

    case 'RESET':
      return { ...INITIAL_STATE }

    default:
      return state
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)
  const timerRef = useRef(null)

  useEffect(() => {
    if (state.timerRunning && state.timeLeft > 0) {
      timerRef.current = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    } else {
      clearInterval(timerRef.current)
    }
    return () => clearInterval(timerRef.current)
  }, [state.timerRunning, state.timeLeft])

  return { state, dispatch }
}
