import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PHASE1_CARDS, PHASE1_CONNECTIONS, PHASE1_CROSS_REF } from '../data/gameData.js'
import EvidenceCard from './EvidenceCard.jsx'
import FileViewer from './FileViewer.jsx'
import ConnectionLine from './ConnectionLine.jsx'

const FONT = "'IBM Plex Mono', monospace"
const PIN_CORRECT = '1416'

const ANSWERS = [
  { id: 'A', label: '🏭 Kinh tế-xã hội', desc: 'em bị áp bức, thiếu tiền' },
  { id: 'B', label: '💭 Tâm lý', desc: 'lo âu, bất lực trước áp lực thi' },
  { id: 'C', label: '🔍 Nhận thức', desc: 'khoa học chưa giải thích hết' },
  { id: 'D', label: '⚔️ Chính trị', desc: 'bị kẻ xấu lợi dụng có chủ đích' },
]
const CORRECT_ANSWER = 'B'

const WRONG_FEEDBACKS = {
  A: 'Minh không thiếu tiền — em vẫn có 847k. Nhật ký nói về điều gì?',
  C: 'Nhận thức là yếu tố phụ. Điều gì xảy ra TRƯỚC khi Minh tìm hiểu tâm linh?',
  D: 'Tính chính trị là hậu quả, không phải nguyên nhân. Đọc lại TL-004.',
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function PinPanel({ onUnlock, onCancel, audio }) {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [attempts, setAttempts] = useState(0)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const handleInput = (idx, val) => {
    if (!/^\d*$/.test(val)) return
    const next = [...digits]
    next[idx] = val.slice(-1)
    setDigits(next)
    if (val && idx < 3) {
      document.getElementById(`pin-${idx + 1}`)?.focus()
    }
  }

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      document.getElementById(`pin-${idx - 1}`)?.focus()
    }
    if (e.key === 'Enter') handleSubmit()
  }

  const handleSubmit = () => {
    const pin = digits.join('')
    if (pin.length < 4) return
    if (pin === PIN_CORRECT) {
      audio.playCorrect()
      onUnlock()
    } else {
      audio.playWrong()
      const next = attempts + 1
      setAttempts(next)
      setShake(true)
      setError(
        next >= 3
          ? 'Gợi ý: Ngày kê đơn thuốc + ngày gặp Thầy Thanh lần đầu.'
          : `Không khớp. (${next}/3 lần)`
      )
      setDigits(['', '', '', ''])
      setTimeout(() => {
        setShake(false)
        document.getElementById('pin-0')?.focus()
      }, 500)
    }
  }

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '18px',
      padding: '24px',
      fontFamily: FONT,
      background: '#0a0a0a',
    }}>
      <div style={{ color: '#cc0000', fontSize: '0.6rem', letterSpacing: '0.2em' }}>── CLASSIFIED ──</div>
      <div style={{ fontSize: '2rem' }}>🔒</div>
      <div style={{ color: '#ffd700', fontSize: '0.85rem', textAlign: 'center' }}>NHẬT KÝ BỊ KHÓA</div>
      <div style={{ color: '#666', fontSize: '0.7rem', textAlign: 'center', lineHeight: 1.7 }}>
        Nhập mật khẩu 4 số<br />để mở khóa nhật ký
      </div>

      <motion.div
        animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
        style={{ display: 'flex', gap: '10px' }}
      >
        {digits.map((d, i) => (
          <input
            key={i}
            id={`pin-${i}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={e => handleInput(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            style={{
              width: '44px',
              height: '52px',
              textAlign: 'center',
              fontFamily: FONT,
              fontSize: '1.4rem',
              background: '#111',
              border: `1px solid ${d ? '#ffd700' : '#444'}`,
              color: '#ffd700',
              borderRadius: '4px',
              outline: 'none',
            }}
          />
        ))}
      </motion.div>

      {error && (
        <div style={{
          color: attempts >= 3 ? '#ffaa44' : '#ff8888',
          fontSize: '0.7rem',
          textAlign: 'center',
          lineHeight: 1.6,
          background: attempts >= 3 ? '#1a1000' : '#1a0000',
          border: `1px solid ${attempts >= 3 ? '#aa6600' : '#660000'}`,
          padding: '8px 14px',
          borderRadius: '4px',
          maxWidth: '220px',
        }}>
          {attempts >= 3 ? '💡 ' : ''}{error}
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={handleSubmit}
          disabled={digits.join('').length < 4}
          style={{
            fontFamily: FONT,
            fontSize: '0.78rem',
            background: digits.join('').length === 4 ? '#cc0000' : '#2a2a2a',
            border: 'none',
            color: '#fff',
            padding: '8px 20px',
            cursor: digits.join('').length === 4 ? 'pointer' : 'not-allowed',
            letterSpacing: '0.08em',
            transition: 'background 0.2s',
          }}
        >
          MỞ KHÓA
        </button>
        <button
          onClick={onCancel}
          style={{
            fontFamily: FONT,
            fontSize: '0.78rem',
            background: 'transparent',
            border: '1px solid #444',
            color: '#888',
            padding: '8px 16px',
            cursor: 'pointer',
          }}
        >
          HỦY
        </button>
      </div>
    </div>
  )
}

function CrossRefPuzzle({ onDone, audio }) {
  const [shuffledRight] = useState(() => shuffle(PHASE1_CROSS_REF.right))
  const [selectedLeft, setSelectedLeft] = useState(null)
  const [matched, setMatched] = useState({}) // { leftId: rightId }
  const [wrongFlash, setWrongFlash] = useState(null)

  const isLeftMatched = (id) => id in matched
  const isRightMatched = (id) => Object.values(matched).includes(id)

  const handleLeftClick = (id) => {
    if (isLeftMatched(id)) return
    setSelectedLeft(prev => prev === id ? null : id)
  }

  const handleRightClick = (rightId) => {
    if (!selectedLeft || isRightMatched(rightId)) return
    const correct = PHASE1_CROSS_REF.pairs.find(
      ([l, r]) => l === selectedLeft && r === rightId
    )
    if (correct) {
      audio.playCorrect()
      const next = { ...matched, [selectedLeft]: rightId }
      setMatched(next)
      setSelectedLeft(null)
      if (Object.keys(next).length === PHASE1_CROSS_REF.pairs.length) {
        setTimeout(onDone, 700)
      }
    } else {
      audio.playWrong()
      setWrongFlash(rightId)
      setSelectedLeft(null)
      setTimeout(() => setWrongFlash(null), 700)
    }
  }

  const done = Object.keys(matched).length === PHASE1_CROSS_REF.pairs.length

  return (
    <div style={{ fontFamily: FONT }}>
      <div style={{ color: '#ffd700', fontSize: '0.7rem', marginBottom: '4px' }}>
        📋 Nối đúng manh mối — Điều gì dẫn Minh đến nhóm tâm linh?
      </div>
      <div style={{ fontSize: '0.6rem', color: '#666', marginBottom: '8px' }}>
        Nhấp trái → nhấp phải để nối ({Object.keys(matched).length}/{PHASE1_CROSS_REF.pairs.length} cặp)
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {PHASE1_CROSS_REF.left.map(item => {
            const isM = isLeftMatched(item.id)
            const isSel = selectedLeft === item.id
            return (
              <div
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                style={{
                  background: isM ? '#001a08' : isSel ? '#1a1a00' : '#111',
                  border: `1px solid ${isM ? '#00cc44' : isSel ? '#ffd700' : '#444'}`,
                  borderRadius: '3px',
                  padding: '5px 7px',
                  cursor: isM ? 'default' : 'pointer',
                  fontSize: '0.63rem',
                  color: isM ? '#00cc44' : isSel ? '#ffd700' : '#d4c5a9',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  transition: 'all 0.15s',
                  userSelect: 'none',
                }}
              >
                {isM && '✓ '}{item.text}
              </div>
            )
          })}
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {shuffledRight.map(item => {
            const isM = isRightMatched(item.id)
            const isW = wrongFlash === item.id
            return (
              <div
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                style={{
                  background: isM ? '#001a08' : isW ? '#1a0000' : '#111',
                  border: `1px solid ${isM ? '#00cc44' : isW ? '#cc0000' : selectedLeft && !isM ? '#5a5a00' : '#444'}`,
                  borderRadius: '3px',
                  padding: '5px 7px',
                  cursor: isM ? 'default' : selectedLeft ? 'pointer' : 'default',
                  fontSize: '0.63rem',
                  color: isM ? '#00cc44' : '#d4c5a9',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  transition: 'all 0.15s',
                  userSelect: 'none',
                }}
              >
                {isM && '✓ '}{item.text}
              </div>
            )
          })}
        </div>
      </div>

      {done && (
        <div style={{
          marginTop: '8px',
          textAlign: 'center',
          color: '#00cc44',
          fontSize: '0.68rem',
          fontFamily: FONT,
        }}>
          ✅ Kết nối hoàn chỉnh — đang chuyển câu hỏi chốt...
        </div>
      )}
    </div>
  )
}

export default function Phase1({ state, dispatch, audio }) {
  const { openedCards, activeFile, attempts, connections } = state

  // PIN puzzle
  const [diaryUnlocked, setDiaryUnlocked] = useState(false)
  const [showPin, setShowPin] = useState(false)

  // Cross-ref puzzle
  const [crossRefDone, setCrossRefDone] = useState(false)

  // Radio question
  const [selected, setSelected] = useState(null)
  const [shake, setShake] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [wrongFeedback, setWrongFeedback] = useState(null)

  // Insight box after correct
  const [showInsight, setShowInsight] = useState(false)

  const isLocked = (card) => {
    if (!card.unlockedBy) return false
    if (Array.isArray(card.unlockedBy)) {
      return !card.unlockedBy.every(id => openedCards.includes(id))
    }
    return !openedCards.includes(card.unlockedBy)
  }

  const handleCardClick = (card) => {
    if (isLocked(card)) return
    if (card.id === 'nhat_ky' && !diaryUnlocked) {
      setShowPin(true)
      dispatch({ type: 'SET_ACTIVE_FILE', id: null })
      return
    }
    audio.playPaperRustle()
    dispatch({ type: 'OPEN_CARD', id: card.id })
  }

  const handleDiaryUnlock = () => {
    setDiaryUnlocked(true)
    setShowPin(false)
    audio.playPaperRustle()
    dispatch({ type: 'OPEN_CARD', id: 'nhat_ky' })
  }

  const showPuzzle = openedCards.length >= 3

  const handleSubmitRadio = () => {
    if (!selected || submitted) return
    if (selected === CORRECT_ANSWER) {
      setSubmitted(true)
      setShowInsight(true)
      audio.playCorrect()
      setTimeout(() => {
        dispatch({ type: 'PHASE1_CORRECT', connections: PHASE1_CONNECTIONS })
      }, 2500)
    } else {
      dispatch({ type: 'PHASE1_ANSWER', answer: selected })
      setShake(true)
      setWrongFeedback(WRONG_FEEDBACKS[selected] ?? 'Đọc lại các bằng chứng.')
      audio.playWrong()
      setTimeout(() => {
        setShake(false)
        setWrongFeedback(null)
      }, 2200)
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

        <div style={{
          position: 'absolute',
          bottom: showPuzzle && !submitted ? '228px' : '8px',
          left: '8px',
          right: '8px',
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: '0.63rem',
          color: 'rgba(245,230,200,0.5)',
          transition: 'bottom 0.4s',
          pointerEvents: 'none',
        }}>
          {!diaryUnlocked
            ? '🔒 Nhật ký bị khóa — tìm manh mối ở các vật thể khác'
            : 'Click vào các vật thể trong phòng Minh để hiểu chuyện gì đã xảy ra'}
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
                padding: '12px 14px',
                zIndex: 60,
                maxHeight: '225px',
                overflow: 'auto',
              }}
            >
              <AnimatePresence mode="wait">
                {!crossRefDone ? (
                  <motion.div
                    key="crossref"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CrossRefPuzzle onDone={() => setCrossRefDone(true)} audio={audio} />
                  </motion.div>
                ) : showInsight ? (
                  <motion.div
                    key="insight"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: '#001a08',
                      border: '1px solid #00cc44',
                      borderRadius: '6px',
                      padding: '14px 16px',
                      fontFamily: FONT,
                      fontSize: '0.8rem',
                      color: '#00cc44',
                      lineHeight: 2,
                      textAlign: 'center',
                    }}
                  >
                    <div>💡 "Học thức không miễn dịch với nỗi sợ.</div>
                    <div>Khi bất lực, não tìm kiểm soát nhanh nhất — dù là ảo."</div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="radio"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div style={{ color: '#ffd700', fontSize: '0.7rem', marginBottom: '4px', fontFamily: FONT }}>
                      📋 Điền vào báo cáo:
                    </div>
                    <div style={{ color: '#d4c5a9', fontSize: '0.78rem', marginBottom: '8px', fontFamily: FONT }}>
                      Nguồn gốc CHÍNH khiến Minh sa vào là gì?
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', marginBottom: '7px' }}>
                      {ANSWERS.map(ans => (
                        <button
                          key={ans.id}
                          onClick={() => setSelected(ans.id)}
                          style={{
                            background: selected === ans.id ? '#1a2a1a' : '#111',
                            border: `1px solid ${selected === ans.id ? '#00cc44' : '#444'}`,
                            color: selected === ans.id ? '#00cc44' : '#d4c5a9',
                            padding: '7px 9px',
                            cursor: 'pointer',
                            fontFamily: FONT,
                            fontSize: '0.68rem',
                            textAlign: 'left',
                            borderRadius: '2px',
                            transition: 'all 0.15s',
                            lineHeight: 1.4,
                          }}
                        >
                          <div style={{ fontWeight: 'bold' }}>{ans.label}</div>
                          <div style={{ opacity: 0.6, fontSize: '0.62rem' }}>{ans.desc}</div>
                        </button>
                      ))}
                    </div>

                    {wrongFeedback && (
                      <div style={{
                        background: '#1a0000',
                        border: '1px solid #660000',
                        padding: '5px 8px',
                        marginBottom: '5px',
                        fontSize: '0.65rem',
                        color: '#ff9999',
                        fontFamily: FONT,
                        lineHeight: 1.5,
                        borderRadius: '3px',
                      }}>
                        {wrongFeedback}
                      </div>
                    )}

                    {showHint && (
                      <div style={{
                        background: '#1a1000',
                        border: '1px solid #aa6600',
                        padding: '6px 8px',
                        marginBottom: '6px',
                        fontSize: '0.65rem',
                        color: '#ffaa44',
                        fontFamily: FONT,
                        lineHeight: 1.5,
                        borderRadius: '3px',
                      }}>
                        💡 Đọc lại Nhật ký (NK-001) và Ghi chú Tâm lý (TL-004).
                        Minh đang trong trạng thái nào TRƯỚC khi gặp Thầy Thanh?
                      </div>
                    )}

                    <motion.button
                      animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
                      onClick={handleSubmitRadio}
                      disabled={!selected}
                      style={{
                        background: selected ? '#cc0000' : '#2a2a2a',
                        border: 'none',
                        color: selected ? '#fff' : '#666',
                        padding: '7px',
                        cursor: selected ? 'pointer' : 'not-allowed',
                        fontFamily: FONT,
                        fontSize: '0.78rem',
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right panel: FileViewer or PIN overlay */}
      <div style={{
        flex: '0 0 40%',
        background: '#0a0a0a',
        borderLeft: '1px solid #333',
        overflow: 'hidden',
      }}>
        {showPin ? (
          <PinPanel
            onUnlock={handleDiaryUnlock}
            onCancel={() => setShowPin(false)}
            audio={audio}
          />
        ) : (
          <FileViewer activeFileId={activeFile} onTypewriterPlay={audio.playTypewriter} />
        )}
      </div>
    </div>
  )
}
