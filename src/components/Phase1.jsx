import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PHASE1_CARDS, PHASE1_CONNECTIONS } from '../data/gameData.js'
import EvidenceCard from './EvidenceCard.jsx'
import FileViewer from './FileViewer.jsx'
import ConnectionLine from './ConnectionLine.jsx'

const ANSWERS = [
  { id: 'A', label: '🏭 Nguồn gốc kinh tế-xã hội' },
  { id: 'B', label: '💭 Nguồn gốc tâm lý' },
  { id: 'C', label: '🔍 Nguồn gốc nhận thức' },
  { id: 'D', label: '⚔️ Tính chính trị tôn giáo' },
]
const CORRECT_ANSWER = 'B'

export default function Phase1({ state, dispatch, audio }) {
  const { openedCards, activeFile, attempts, connections } = state
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [shake, setShake] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isCardLocked = (card) => {
    if (!card.unlockedBy) return false
    if (Array.isArray(card.unlockedBy)) {
      return !card.unlockedBy.every(id => openedCards.includes(id))
    }
    return !openedCards.includes(card.unlockedBy)
  }

  const handleCardClick = (card) => {
    audio.playPaperRustle()
    dispatch({ type: 'OPEN_CARD', id: card.id })
  }

  const showPuzzle = openedCards.length >= 3

  const handleSubmit = () => {
    if (!selectedAnswer || submitted) return
    if (selectedAnswer === CORRECT_ANSWER) {
      setSubmitted(true)
      audio.playCorrect()
      dispatch({ type: 'PHASE1_CORRECT', connections: PHASE1_CONNECTIONS })
    } else {
      dispatch({ type: 'PHASE1_ANSWER', answer: selectedAnswer })
      setShake(true)
      audio.playWrong()
      setTimeout(() => setShake(false), 500)
    }
  }

  const showHint = attempts.p1 >= 3

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Cork board */}
      <div style={{
        flex: '0 0 60%',
        position: 'relative',
        background: '#8B6914',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
        border: '8px solid #5c4008',
        boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
        overflow: 'hidden',
      }}>
        <ConnectionLine connections={connections} />

        {PHASE1_CARDS.map(card => (
          <EvidenceCard
            key={card.id}
            card={card}
            isLocked={isCardLocked(card)}
            isActive={activeFile === card.id}
            isResolved={openedCards.includes(card.id)}
            onClick={() => handleCardClick(card)}
          />
        ))}

        {/* Puzzle panel */}
        <AnimatePresence>
          {showPuzzle && !submitted && (
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(10,10,10,0.95)',
                border: '1px solid #444',
                borderBottom: 'none',
                padding: '16px',
                zIndex: 60,
              }}
            >
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: '#ffd700',
                fontSize: '0.75rem',
                marginBottom: '8px',
              }}>
                📋 BÁO CÁO ĐIỀU TRA — Điền kết luận:
              </div>
              <div style={{
                color: '#d4c5a9',
                fontSize: '0.8rem',
                marginBottom: '12px',
                fontFamily: "'IBM Plex Mono', monospace",
              }}>
                Nguồn gốc CHÍNH khiến Minh dễ bị lôi kéo là gì?
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                {ANSWERS.map(ans => (
                  <button
                    key={ans.id}
                    onClick={() => setSelectedAnswer(ans.id)}
                    style={{
                      background: selectedAnswer === ans.id ? '#333' : '#1a1a1a',
                      border: `1px solid ${selectedAnswer === ans.id ? '#ffd700' : '#444'}`,
                      color: selectedAnswer === ans.id ? '#ffd700' : '#d4c5a9',
                      padding: '8px',
                      cursor: 'pointer',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '0.75rem',
                      textAlign: 'left',
                      borderRadius: '2px',
                      transition: 'all 0.15s',
                    }}
                  >
                    {ans.label}
                  </button>
                ))}
              </div>

              {showHint && (
                <div style={{
                  background: '#2a1a00',
                  border: '1px solid #aa6600',
                  padding: '8px',
                  marginBottom: '10px',
                  fontSize: '0.75rem',
                  color: '#ffaa44',
                  fontFamily: "'IBM Plex Mono', monospace",
                }}>
                  💡 Đọc lại Hồ sơ Tâm lý (TL-004).
                  Minh đang trong trạng thái nào trước khi gặp Thầy Thanh?
                </div>
              )}

              <motion.button
                animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                style={{
                  background: selectedAnswer ? '#cc0000' : '#333',
                  border: 'none',
                  color: '#fff',
                  padding: '8px 24px',
                  cursor: selectedAnswer ? 'pointer' : 'not-allowed',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  width: '100%',
                }}
              >
                NỘP BÁO CÁO
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* File viewer panel */}
      <div style={{
        flex: '0 0 40%',
        background: '#0a0a0a',
        borderLeft: '1px solid #333',
        overflow: 'hidden',
      }}>
        <FileViewer
          activeFileId={activeFile}
          onTypewriterPlay={audio.playTypewriter}
        />
      </div>
    </div>
  )
}
