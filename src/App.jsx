import { AnimatePresence, motion } from 'framer-motion'
import { useGameState } from './hooks/useGameState.js'
import { useAudio } from './hooks/useAudio.js'
import Intro from './components/Intro.jsx'
import Board from './components/Board.jsx'
import Ending from './components/Ending.jsx'

export default function App() {
  const { state, dispatch } = useGameState()
  const audio = useAudio()

  const handleStart = () => {
    audio.initAmbient()
    dispatch({ type: 'START_GAME' })
  }

  const handleEnding = () => {
    dispatch({ type: 'ADVANCE_PHASE', phase: 'ending' })
  }

  const handleReset = () => {
    dispatch({ type: 'RESET' })
  }

  return (
    <div style={{ height: '100vh', width: '100vw', overflow: 'hidden', background: '#0d0d0d' }}>
      <AnimatePresence mode="wait">
        {state.currentPhase === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Intro onStart={handleStart} />
          </motion.div>
        )}

        {state.currentPhase !== 'intro' && state.currentPhase !== 'ending' && (
          <motion.div
            key="board"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Board
              state={state}
              dispatch={dispatch}
              audio={audio}
              onEnding={handleEnding}
            />
          </motion.div>
        )}

        {state.currentPhase === 'ending' && (
          <motion.div
            key="ending"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Ending timeLeft={state.timeLeft} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
