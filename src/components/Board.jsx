import { useState, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Timer from './Timer.jsx'
import StampOverlay from './StampOverlay.jsx'
import Phase1 from './Phase1.jsx'
import Phase2 from './Phase2.jsx'
import Phase3 from './Phase3.jsx'
import Phase4 from './Phase4.jsx'

const PHASE_LABELS = {
  phase1: 'GIAI ĐOẠN 1/4 — HIỂU EM',
  phase2: 'GIAI ĐOẠN 2/4 — NHẬN DIỆN BẪY',
  phase3: 'GIAI ĐOẠN 3/4 — BIẾT LUẬT',
  phase4: 'GIAI ĐOẠN 4/4 — GIẢI CỨU MINH',
}

const STAMP_TO_NEXT_PHASE = {
  DA_HIEU: 'phase2',
  BAY_DA_LO: 'phase3',
  DA_HIEU_LUAT: 'phase4',
  CASE_CLOSED: 'ending',
}

export default function Board({ state, dispatch, audio, onEnding }) {
  const [muted, setMuted] = useState(false)

  const audioRef = useRef(audio)
  audioRef.current = audio
  const onEndingRef = useRef(onEnding)
  onEndingRef.current = onEnding

  const handleToggleMute = () => {
    const nowMuted = audio.toggleMute()
    setMuted(nowMuted)
  }

  const handleStampDone = useCallback(() => {
    const stamp = state.pendingStamp
    dispatch({ type: 'STAMP_SHOWN' })
    if (stamp === 'CASE_CLOSED') {
      audioRef.current.playCaseClose()
      setTimeout(() => {
        dispatch({ type: 'STOP_TIMER' })
        onEndingRef.current()
      }, 2500)
    } else {
      const nextPhase = STAMP_TO_NEXT_PHASE[stamp]
      if (nextPhase) {
        setTimeout(() => dispatch({ type: 'ADVANCE_PHASE', phase: nextPhase }), 300)
      }
    }
  }, [state.pendingStamp, dispatch])

  const phaseLabel = PHASE_LABELS[state.currentPhase] || ''

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#0d0d0d',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        background: '#0a0a0a',
        borderBottom: '1px solid #333',
        flexShrink: 0,
      }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
          color: '#ff3333',
          fontSize: '0.82rem',
          letterSpacing: '0.1em',
        }}>
          🔴 VỤ ÁN: ÁSGTT-2024 — ANH/CHỊ CỦA MINH
        </div>

        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          color: '#888',
          fontSize: '0.78rem',
          letterSpacing: '0.04em',
          textAlign: 'center',
        }}>
          {phaseLabel}
        </div>

        <Timer
          timeLeft={state.timeLeft}
          onToggleMute={handleToggleMute}
          isMuted={muted}
        />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentPhase}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%' }}
          >
            {state.currentPhase === 'phase1' && (
              <Phase1 state={state} dispatch={dispatch} audio={audio} />
            )}
            {state.currentPhase === 'phase2' && (
              <Phase2 state={state} dispatch={dispatch} audio={audio} />
            )}
            {state.currentPhase === 'phase3' && (
              <Phase3 state={state} dispatch={dispatch} audio={audio} />
            )}
            {state.currentPhase === 'phase4' && (
              <Phase4 state={state} dispatch={dispatch} audio={audio} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <StampOverlay stamp={state.pendingStamp} onDone={handleStampDone} />
    </div>
  )
}
