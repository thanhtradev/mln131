import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PHASE3_LAW_FILE, PHASE3_SITUATIONS } from '../data/gameData.js'

const FONT = "'IBM Plex Mono', monospace"

function LawReference({ expanded, onToggle }) {
  const { content } = PHASE3_LAW_FILE
  return (
    <div style={{
      border: '1px solid #444',
      borderRadius: '4px',
      overflow: 'hidden',
      marginBottom: '12px',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          background: '#111',
          border: 'none',
          padding: '8px 12px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: FONT,
          fontSize: '0.75rem',
          color: '#ffd700',
          textAlign: 'left',
        }}
      >
        <span>📚</span>
        <span>LUẬT TÍN NGƯỠNG, TÔN GIÁO 2016</span>
        <span style={{ marginLeft: 'auto', opacity: 0.6 }}>{expanded ? '▲' : '▼'}</span>
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              background: '#0d0d0d',
              padding: '10px 14px',
              fontFamily: FONT,
              fontSize: '0.72rem',
              color: '#d4c5a9',
              lineHeight: 1.9,
              borderTop: '1px solid #333',
            }}>
              {content.articles.map((line, i) => (
                <div key={i} style={{
                  paddingLeft: line.startsWith('•') ? '12px' : 0,
                  color: line.startsWith('Điều') ? '#ffd700' : '#d4c5a9',
                }}>
                  {line || '\u00A0'}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Phase3({ state, dispatch, audio }) {
  const { attempts } = state
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [feedback, setFeedback] = useState(null)
  const [lawExpanded, setLawExpanded] = useState(false)
  const [wrongShake, setWrongShake] = useState(false)
  const [completed, setCompleted] = useState(false)

  const situation = PHASE3_SITUATIONS[currentIdx]
  const totalCorrect = Object.values(answers).filter(Boolean).length

  const handleJudge = (choice) => {
    if (feedback || completed) return
    const isCorrect = choice === situation.correct

    if (isCorrect) {
      audio.playCorrect()
      setFeedback({ correct: true, text: situation.feedbackCorrect })
      const next = { ...answers, [situation.id]: true }
      setAnswers(next)

      setTimeout(() => {
        setFeedback(null)
        if (currentIdx + 1 >= PHASE3_SITUATIONS.length) {
          setCompleted(true)
          dispatch({ type: 'PHASE3_CORRECT' })
        } else {
          setCurrentIdx(prev => prev + 1)
        }
      }, 1400)
    } else {
      audio.playWrong()
      setWrongShake(true)
      setFeedback({ correct: false, text: situation.feedbackWrong })
      setAnswers(prev => ({ ...prev, [situation.id]: false }))
      dispatch({ type: 'PHASE3_ATTEMPT' })
      setTimeout(() => {
        setWrongShake(false)
        setFeedback(null)
      }, 1200)
    }
  }

  const showHint = attempts.p3 >= 3

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left: context panel */}
      <div style={{
        flex: '0 0 42%',
        background: '#0a0a0a',
        borderRight: '1px solid #222',
        padding: '16px',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        <div style={{ fontFamily: FONT, fontSize: '0.65rem', color: '#666' }}>
          Bạn search Google để hiểu quyền lợi của Minh...
        </div>

        <LawReference expanded={lawExpanded} onToggle={() => setLawExpanded(v => !v)} />

        {/* Progress dots */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT, fontSize: '0.68rem', color: '#666' }}>TIẾN ĐỘ:</span>
          {PHASE3_SITUATIONS.map((s, i) => {
            const done = answers[s.id] !== undefined
            const wasCorrect = answers[s.id] === true
            return (
              <div key={s.id} style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: `2px solid ${!done ? '#444' : wasCorrect ? '#00cc44' : '#cc4444'}`,
                background: !done ? 'transparent' : wasCorrect ? '#00441a' : '#440000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT,
                fontSize: '0.65rem',
                color: !done ? '#666' : wasCorrect ? '#00cc44' : '#cc4444',
                transition: 'all 0.3s',
              }}>
                {!done ? i + 1 : wasCorrect ? '✓' : '✗'}
              </div>
            )
          })}
        </div>

        {showHint && (
          <div style={{
            background: '#1a1000',
            border: '1px solid #aa6600',
            padding: '10px',
            fontSize: '0.7rem',
            color: '#ffaa44',
            fontFamily: FONT,
            lineHeight: 1.6,
            borderRadius: '4px',
          }}>
            💡 Xem lại Điều 5 Luật 2016.
            Quyền dừng khi: gây tổn hại TÀI SẢN hoặc TRỤC LỢI.
          </div>
        )}

        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: '#001a08',
              border: '1px solid #00cc44',
              padding: '12px',
              fontFamily: FONT,
              fontSize: '0.75rem',
              color: '#00cc44',
              lineHeight: 1.7,
              borderRadius: '4px',
            }}
          >
            ✅ Phân tích hoàn tất.
            <br />Bạn đã hiểu ranh giới pháp lý.
          </motion.div>
        )}
      </div>

      {/* Right: judgment panel */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        gap: '20px',
      }}>
        {!completed ? (
          <>
            <div style={{
              fontFamily: FONT,
              fontSize: '0.7rem',
              color: '#666',
              letterSpacing: '0.1em',
            }}>
              TÌNH HUỐNG {currentIdx + 1} / {PHASE3_SITUATIONS.length}
            </div>

            {/* Situation card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -60, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: '#111',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  padding: '24px',
                  maxWidth: '400px',
                  width: '100%',
                  fontFamily: FONT,
                  fontSize: '0.9rem',
                  color: '#f0e0c0',
                  lineHeight: 1.8,
                  textAlign: 'center',
                  whiteSpace: 'pre-line',
                }}
              >
                {situation.text}
              </motion.div>
            </AnimatePresence>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    background: feedback.correct ? '#001a0a' : '#1a0000',
                    border: `1px solid ${feedback.correct ? '#00cc44' : '#cc4444'}`,
                    borderRadius: '6px',
                    padding: '12px 16px',
                    maxWidth: '400px',
                    width: '100%',
                    fontFamily: FONT,
                    fontSize: '0.78rem',
                    color: feedback.correct ? '#00cc44' : '#ff6666',
                    lineHeight: 1.7,
                    textAlign: 'center',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {feedback.text}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Judgment buttons */}
            <motion.div
              animate={wrongShake ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
              style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '400px' }}
            >
              <button
                onClick={() => handleJudge('hop_phap')}
                disabled={!!feedback}
                style={{
                  flex: 1,
                  background: '#0d1a0d',
                  border: '2px solid #ffaa00',
                  color: '#ffaa00',
                  padding: '16px',
                  cursor: feedback ? 'not-allowed' : 'pointer',
                  fontFamily: FONT,
                  fontSize: '0.85rem',
                  letterSpacing: '0.06em',
                  borderRadius: '6px',
                  transition: 'all 0.15s',
                  opacity: feedback ? 0.6 : 1,
                }}
                onMouseEnter={e => !feedback && (e.currentTarget.style.background = '#1a2a00')}
                onMouseLeave={e => !feedback && (e.currentTarget.style.background = '#0d1a0d')}
              >
                ⚖️ HỢP PHÁP
              </button>

              <button
                onClick={() => handleJudge('vi_pham')}
                disabled={!!feedback}
                style={{
                  flex: 1,
                  background: '#1a0d0d',
                  border: '2px solid #cc0000',
                  color: '#cc0000',
                  padding: '16px',
                  cursor: feedback ? 'not-allowed' : 'pointer',
                  fontFamily: FONT,
                  fontSize: '0.85rem',
                  letterSpacing: '0.06em',
                  borderRadius: '6px',
                  transition: 'all 0.15s',
                  opacity: feedback ? 0.6 : 1,
                }}
                onMouseEnter={e => !feedback && (e.currentTarget.style.background = '#2a0d0d')}
                onMouseLeave={e => !feedback && (e.currentTarget.style.background = '#1a0d0d')}
              >
                🚫 VI PHẠM PHÁP LUẬT
              </button>
            </motion.div>

            <div style={{
              fontFamily: FONT,
              fontSize: '0.65rem',
              color: '#555',
              textAlign: 'center',
            }}>
              Phán quyết cho từng tình huống theo Luật TN 2016
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              textAlign: 'center',
              fontFamily: FONT,
              color: '#00cc44',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
            <div style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '8px' }}>
              PHÁN QUYẾT HOÀN TẤT
            </div>
            <div style={{ fontSize: '0.75rem', color: '#666' }}>
              Bạn đã hiểu ranh giới pháp lý...
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
