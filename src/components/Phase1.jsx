import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PHASE1_CARDS, PHASE1_CONNECTIONS } from '../data/gameData.js'
import EvidenceCard from './EvidenceCard.jsx'
import FileViewer from './FileViewer.jsx'
import ConnectionLine from './ConnectionLine.jsx'

const ANSWERS = [
  { id: 'A', label: '🏭 Kinh tế-xã hội', desc: 'em bị áp bức, thiếu tiền' },
  { id: 'B', label: '💭 Tâm lý', desc: 'lo âu, bất lực trước áp lực thi' },
  { id: 'C', label: '🔍 Nhận thức', desc: 'khoa học chưa giải thích hết' },
  { id: 'D', label: '⚔️ Chính trị', desc: 'bị kẻ xấu lợi dụng có chủ đích' },
]
const CORRECT = 'B'

export default function Phase1({ state, dispatch, audio }) {
  const { openedCards, activeFile, attempts, connections } = state
  const [selected, setSelected] = useState(null)
  const [shake, setShake] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isLocked = (card) => {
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
    if (!selected || submitted) return
    if (selected === CORRECT) {
      setSubmitted(true)
      audio.playCorrect()
      dispatch({ type: 'PHASE1_CORRECT', connections: PHASE1_CONNECTIONS })
    } else {
      dispatch({ type: 'PHASE1_ANSWER', answer: selected })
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
            isLocked={isLocked(card)}
            isActive={activeFile === card.id}
            isResolved={openedCards.includes(card.id)}
            onClick={() => handleCardClick(card)}
          />
        ))}

        {/* Subtitle */}
        <div style={{
          position: 'absolute',
          bottom: showPuzzle && !submitted ? '220px' : '8px',
          left: '8px',
          right: '8px',
          textAlign: 'center',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '0.65rem',
          color: 'rgba(245,230,200,0.6)',
          transition: 'bottom 0.4s',
          pointerEvents: 'none',
        }}>
          Click vào các vật thể trong phòng Minh để hiểu chuyện gì đã xảy ra
        </div>

        {/* Puzzle panel */}
        <AnimatePresence>
          {showPuzzle && !submitted && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.35 }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(8,8,8,0.97)',
                borderTop: '1px solid #444',
                padding: '14px 16px',
                zIndex: 60,
              }}
            >
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: '#ffd700',
                fontSize: '0.72rem',
                marginBottom: '6px',
              }}>
                📋 Điền vào báo cáo:
              </div>
              <div style={{
                color: '#d4c5a9',
                fontSize: '0.8rem',
                marginBottom: '10px',
                fontFamily: "'IBM Plex Mono', monospace",
              }}>
                Nguồn gốc CHÍNH khiến Minh sa vào là gì?
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' }}>
                {ANSWERS.map(ans => (
                  <button
                    key={ans.id}
                    onClick={() => setSelected(ans.id)}
                    style={{
                      background: selected === ans.id ? '#1a2a1a' : '#111',
                      border: `1px solid ${selected === ans.id ? '#00cc44' : '#444'}`,
                      color: selected === ans.id ? '#00cc44' : '#d4c5a9',
                      padding: '8px 10px',
                      cursor: 'pointer',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '0.72rem',
                      textAlign: 'left',
                      borderRadius: '2px',
                      transition: 'all 0.15s',
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ fontWeight: 'bold' }}>{ans.label}</div>
                    <div style={{ opacity: 0.6, fontSize: '0.65rem' }}>{ans.desc}</div>
                  </button>
                ))}
              </div>

              {showHint && (
                <div style={{
                  background: '#1a1000',
                  border: '1px solid #aa6600',
                  padding: '8px',
                  marginBottom: '8px',
                  fontSize: '0.7rem',
                  color: '#ffaa44',
                  fontFamily: "'IBM Plex Mono', monospace",
                  lineHeight: 1.5,
                }}>
                  💡 Đọc lại Nhật ký (NK-001) và Ghi chú Tâm lý (TL-004).
                  Minh đang trong trạng thái nào TRƯỚC khi gặp Thầy Thanh?
                </div>
              )}

              <motion.button
                animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
                onClick={handleSubmit}
                disabled={!selected}
                style={{
                  background: selected ? '#cc0000' : '#2a2a2a',
                  border: 'none',
                  color: selected ? '#fff' : '#666',
                  padding: '8px',
                  cursor: selected ? 'pointer' : 'not-allowed',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  width: '100%',
                  transition: 'background 0.2s',
                }}
              >
                NỘP BÁO CÁO
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* File viewer */}
      <div style={{
        flex: '0 0 40%',
        background: '#0a0a0a',
        borderLeft: '1px solid #333',
        overflow: 'hidden',
      }}>
        <FileViewer activeFileId={activeFile} onTypewriterPlay={audio.playTypewriter} />
      </div>
    </div>
  )
}
