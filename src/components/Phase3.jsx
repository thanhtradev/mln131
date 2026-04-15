import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DndContext,
  DragOverlay,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import {
  PHASE3_LAW_FILE,
  PHASE3_BLHS_FILE,
  PHASE3_SEARCH_FILE,
  PHASE3_LAW_TAGS,
  PHASE3_LAW_SITUATIONS,
  PHASE3_SITUATIONS,
} from '../data/gameData.js'

const FONT = "'IBM Plex Mono', monospace"

const EVIDENCE_CARDS = [PHASE3_LAW_FILE, PHASE3_BLHS_FILE, PHASE3_SEARCH_FILE]

// -------- Evidence card tray --------

function EvidenceTray({ openedCards, activeFile, onCardClick }) {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {EVIDENCE_CARDS.map(card => {
        const locked = card.unlockedBy && !openedCards.includes(card.unlockedBy)
        const isActive = activeFile === card.id
        return (
          <div
            key={card.id}
            onClick={() => !locked && onCardClick(card)}
            style={{
              background: isActive ? '#1a2a1a' : locked ? '#0d0d0d' : '#111',
              border: `1px solid ${isActive ? '#ffd700' : locked ? '#2a2a2a' : '#444'}`,
              borderRadius: '4px',
              padding: '5px 10px',
              cursor: locked ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontFamily: FONT,
              fontSize: '0.65rem',
              color: locked ? '#444' : isActive ? '#ffd700' : '#d4c5a9',
              opacity: locked ? 0.5 : 1,
              transition: 'all 0.15s',
              userSelect: 'none',
            }}
          >
            <span>{card.icon}</span>
            <span>{card.label}</span>
            {locked && <span style={{ color: '#444' }}>🔒</span>}
          </div>
        )
      })}
    </div>
  )
}

// -------- Evidence file modal --------

function EvidenceModal({ file, onClose }) {
  if (!file) return null

  const renderContent = () => {
    if (file.type === 'law') {
      return (
        <div>
          <div style={{ color: '#ffd700', marginBottom: '10px', borderBottom: '1px dashed #444', paddingBottom: '6px', textAlign: 'center' }}>
            ── {file.content.title} ──
          </div>
          {file.content.articles.map((line, i) => (
            <div key={i} style={{
              color: line.startsWith('Điều') ? '#ffd700' : '#d4c5a9',
              lineHeight: 1.9,
              paddingLeft: line.startsWith('•') ? '14px' : 0,
              fontSize: '0.78rem',
            }}>
              {line || '\u00A0'}
            </div>
          ))}
        </div>
      )
    }
    if (file.type === 'browser') {
      return (
        <div>
          <div style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '16px',
            padding: '4px 12px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{ color: '#888', fontSize: '0.6rem' }}>🔒</span>
            <span style={{ color: '#888', fontSize: '0.68rem' }}>{file.content.url}</span>
          </div>
          <div style={{ color: '#666', fontSize: '0.65rem', marginBottom: '10px' }}>{file.content.summary}</div>
          {file.content.results.map((r, i) => (
            <div key={i} style={{ marginBottom: '12px', borderBottom: '1px solid #1a1a1a', paddingBottom: '10px' }}>
              <div style={{ color: '#6699ff', fontSize: '0.78rem', marginBottom: '3px', lineHeight: 1.4 }}>{r.title}</div>
              <div style={{ color: '#d4c5a9', fontSize: '0.68rem', lineHeight: 1.6, opacity: 0.8 }}>{r.snippet}</div>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={e => e.stopPropagation()}
        style={{
          background: '#0d0d0d',
          border: '1px solid #444',
          borderRadius: '8px',
          padding: '20px',
          maxWidth: '480px',
          width: '100%',
          maxHeight: '70vh',
          overflow: 'auto',
          fontFamily: FONT,
          fontSize: '0.82rem',
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          borderBottom: '1px dashed #333',
          paddingBottom: '8px',
        }}>
          <div>
            <div style={{ color: '#ff3333', fontSize: '0.6rem', letterSpacing: '0.2em' }}>── CLASSIFIED ──</div>
            <div style={{ color: '#888', fontSize: '0.68rem' }}>MÃ HỒ SƠ: {file.code}</div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #444',
              color: '#888',
              cursor: 'pointer',
              fontFamily: FONT,
              fontSize: '0.7rem',
              padding: '2px 8px',
            }}
          >
            ✕ ĐÓNG
          </button>
        </div>
        {renderContent()}
      </motion.div>
    </motion.div>
  )
}

// -------- Step 1: Law drag --------

function DraggableLawTag({ tag, isBeingDragged }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: tag.id })
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : {}

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        opacity: isBeingDragged ? 0.3 : 1,
        background: tag.color,
        border: `2px solid ${tag.border}`,
        borderRadius: '6px',
        padding: '10px 14px',
        cursor: 'grab',
        userSelect: 'none',
        fontFamily: FONT,
      }}
      {...attributes}
      {...listeners}
    >
      <div style={{ color: tag.border, fontSize: '0.78rem', fontWeight: 'bold' }}>{tag.label}</div>
      <div style={{ color: tag.border, fontSize: '0.65rem', opacity: 0.7, marginTop: '2px' }}>{tag.desc}</div>
    </div>
  )
}

function LawDropZone({ situation, droppedTag, isWrong, showHint }) {
  const { setNodeRef, isOver } = useDroppable({ id: situation.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        border: `2px dashed ${isWrong ? '#cc0000' : droppedTag ? droppedTag.border : isOver ? '#ffd700' : '#444'}`,
        borderRadius: '8px',
        padding: '12px',
        background: isWrong ? '#1a000011' : droppedTag ? `${droppedTag.border}11` : isOver ? '#ffd70011' : '#0d0d0d',
        transition: 'all 0.2s',
        minHeight: '90px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div style={{
        fontFamily: FONT,
        fontSize: '0.72rem',
        color: '#d4c5a9',
        lineHeight: 1.6,
        whiteSpace: 'pre-line',
      }}>
        {situation.text}
      </div>

      {droppedTag ? (
        <div style={{
          background: droppedTag.color,
          border: `1px solid ${droppedTag.border}`,
          borderRadius: '4px',
          padding: '5px 10px',
          fontFamily: FONT,
          fontSize: '0.68rem',
          color: droppedTag.border,
        }}>
          ✓ {droppedTag.label}
        </div>
      ) : (
        <div style={{
          fontFamily: FONT,
          fontSize: '0.62rem',
          color: isOver ? '#ffd700' : '#555',
          fontStyle: 'italic',
        }}>
          {isOver ? '↓ Thả điều luật vào đây' : '← Kéo điều luật phù hợp vào đây'}
        </div>
      )}

      {isWrong && showHint && (
        <div style={{
          fontFamily: FONT,
          fontSize: '0.62rem',
          color: '#ffaa44',
          lineHeight: 1.5,
          whiteSpace: 'pre-line',
        }}>
          💡 {situation.hint}
        </div>
      )}
    </div>
  )
}

function LawDragStep({ onComplete, onAttempt, audio, attempts }) {
  const [availableTags, setAvailableTags] = useState([...PHASE3_LAW_TAGS])
  const [droppedTags, setDroppedTags] = useState({}) // situationId → tag
  const [wrongDrops, setWrongDrops] = useState({}) // situationId → bool
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))
  const showHints = attempts >= 2

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null)
    if (!over) return

    const tagId = active.id
    const situationId = over.id
    const situation = PHASE3_LAW_SITUATIONS.find(s => s.id === situationId)

    if (!situation || droppedTags[situationId]) return

    if (situation.correctTag === tagId) {
      audio.playCorrect()
      const tag = PHASE3_LAW_TAGS.find(t => t.id === tagId)
      const nextDropped = { ...droppedTags, [situationId]: tag }
      setDroppedTags(nextDropped)
      setAvailableTags(prev => prev.filter(t => t.id !== tagId))

      if (Object.keys(nextDropped).length === PHASE3_LAW_SITUATIONS.length) {
        setTimeout(onComplete, 700)
      }
    } else {
      audio.playWrong()
      onAttempt?.()
      setWrongDrops(prev => ({ ...prev, [situationId]: true }))
      setTimeout(() => setWrongDrops(prev => ({ ...prev, [situationId]: false })), 900)
    }
  }

  const activeTag = PHASE3_LAW_TAGS.find(t => t.id === activeId)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={({ active }) => setActiveId(active.id)}
      onDragEnd={handleDragEnd}
    >
      <div style={{ display: 'flex', height: '100%', gap: '16px' }}>
        {/* Left: available law tags */}
        <div style={{
          flex: '0 0 42%',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          padding: '4px',
        }}>
          <div style={{ fontFamily: FONT, fontSize: '0.65rem', color: '#666', marginBottom: '2px' }}>
            KÉO ĐIỀU LUẬT:
          </div>
          {availableTags.map(tag => (
            <DraggableLawTag
              key={tag.id}
              tag={tag}
              isBeingDragged={activeId === tag.id}
            />
          ))}
          {availableTags.length === 0 && (
            <div style={{
              textAlign: 'center',
              color: '#00cc44',
              fontFamily: FONT,
              fontSize: '0.72rem',
              padding: '20px 0',
            }}>
              ✅ Tất cả đã áp dụng đúng!
            </div>
          )}
        </div>

        {/* Right: drop zones */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          padding: '4px',
        }}>
          <div style={{ fontFamily: FONT, fontSize: '0.65rem', color: '#666', marginBottom: '2px' }}>
            VÀO TÌNH HUỐNG PHÙ HỢP:
          </div>
          {PHASE3_LAW_SITUATIONS.map(sit => (
            <LawDropZone
              key={sit.id}
              situation={sit}
              droppedTag={droppedTags[sit.id] || null}
              isWrong={wrongDrops[sit.id] || false}
              showHint={showHints}
            />
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeTag && (
          <div style={{
            background: activeTag.color,
            border: `2px solid ${activeTag.border}`,
            borderRadius: '6px',
            padding: '10px 14px',
            fontFamily: FONT,
            boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
            pointerEvents: 'none',
          }}>
            <div style={{ color: activeTag.border, fontSize: '0.78rem', fontWeight: 'bold' }}>{activeTag.label}</div>
            <div style={{ color: activeTag.border, fontSize: '0.65rem', opacity: 0.7 }}>{activeTag.desc}</div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}

// -------- Step 2: Sequential judgment --------

function LawReference({ expanded, onToggle }) {
  const { content } = PHASE3_LAW_FILE
  return (
    <div style={{ border: '1px solid #444', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          background: '#111',
          border: 'none',
          padding: '7px 10px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: FONT,
          fontSize: '0.7rem',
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
              padding: '8px 12px',
              fontFamily: FONT,
              fontSize: '0.68rem',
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

function JudgmentStep({ attempts, onComplete, onAttempt, audio }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [feedback, setFeedback] = useState(null)
  const [lawExpanded, setLawExpanded] = useState(false)
  const [wrongShake, setWrongShake] = useState(false)
  const [completed, setCompleted] = useState(false)

  const situation = PHASE3_SITUATIONS[currentIdx]
  const showHint = attempts >= 3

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
          onComplete()
        } else {
          setCurrentIdx(prev => prev + 1)
        }
      }, 1400)
    } else {
      audio.playWrong()
      onAttempt?.()
      setWrongShake(true)
      setFeedback({ correct: false, text: situation.feedbackWrong })
      setAnswers(prev => ({ ...prev, [situation.id]: false }))
      setTimeout(() => {
        setWrongShake(false)
        setFeedback(null)
      }, 1200)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left */}
      <div style={{
        flex: '0 0 42%',
        background: '#0a0a0a',
        borderRight: '1px solid #222',
        padding: '14px',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}>
        <div style={{ fontFamily: FONT, fontSize: '0.62rem', color: '#666' }}>
          Bước 2: Phán quyết từng tình huống
        </div>

        <LawReference expanded={lawExpanded} onToggle={() => setLawExpanded(v => !v)} />

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: FONT, fontSize: '0.65rem', color: '#666' }}>TIẾN ĐỘ:</span>
          {PHASE3_SITUATIONS.map((s, i) => {
            const done = answers[s.id] !== undefined
            const wasCorrect = answers[s.id] === true
            return (
              <div key={s.id} style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: `2px solid ${!done ? '#444' : wasCorrect ? '#00cc44' : '#cc4444'}`,
                background: !done ? 'transparent' : wasCorrect ? '#00441a' : '#440000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT,
                fontSize: '0.6rem',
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
            padding: '8px',
            fontSize: '0.65rem',
            color: '#ffaa44',
            fontFamily: FONT,
            lineHeight: 1.6,
            borderRadius: '4px',
          }}>
            💡 Quyền tự do tín ngưỡng bảo vệ NIỀM TIN cá nhân.
            Không bảo vệ hành vi gây tổn hại tài sản hoặc trục lợi.
          </div>
        )}

        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: '#001a08',
              border: '1px solid #00cc44',
              padding: '10px',
              fontFamily: FONT,
              fontSize: '0.72rem',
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

      {/* Right */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        gap: '18px',
      }}>
        {!completed ? (
          <>
            <div style={{ fontFamily: FONT, fontSize: '0.65rem', color: '#666', letterSpacing: '0.1em' }}>
              TÌNH HUỐNG {currentIdx + 1} / {PHASE3_SITUATIONS.length}
            </div>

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
                  padding: '22px',
                  maxWidth: '380px',
                  width: '100%',
                  fontFamily: FONT,
                  fontSize: '0.88rem',
                  color: '#f0e0c0',
                  lineHeight: 1.8,
                  textAlign: 'center',
                  whiteSpace: 'pre-line',
                }}
              >
                {situation.text}
              </motion.div>
            </AnimatePresence>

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
                    padding: '10px 14px',
                    maxWidth: '380px',
                    width: '100%',
                    fontFamily: FONT,
                    fontSize: '0.75rem',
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

            <motion.div
              animate={wrongShake ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
              style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '380px' }}
            >
              <button
                onClick={() => handleJudge('hop_phap')}
                disabled={!!feedback}
                style={{
                  flex: 1,
                  background: '#0d1a0d',
                  border: '2px solid #ffaa00',
                  color: '#ffaa00',
                  padding: '14px',
                  cursor: feedback ? 'not-allowed' : 'pointer',
                  fontFamily: FONT,
                  fontSize: '0.82rem',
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
                  padding: '14px',
                  cursor: feedback ? 'not-allowed' : 'pointer',
                  fontFamily: FONT,
                  fontSize: '0.82rem',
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
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', fontFamily: FONT, color: '#00cc44' }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '14px' }}>✅</div>
            <div style={{ fontSize: '1rem', letterSpacing: '0.1em', marginBottom: '6px' }}>PHÁN QUYẾT HOÀN TẤT</div>
            <div style={{ fontSize: '0.72rem', color: '#666' }}>Bạn đã hiểu ranh giới pháp lý...</div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

// -------- Main Phase3 component --------

export default function Phase3({ state, dispatch, audio }) {
  const { attempts, openedCards, activeFile } = state
  const [step, setStep] = useState(1)
  const [modalFile, setModalFile] = useState(null)

  const handleCardClick = (card) => {
    audio.playPaperRustle()
    dispatch({ type: 'OPEN_CARD', id: card.id })
    setModalFile(card)
  }

  const handleStep1Complete = () => {
    setStep(2)
  }

  const handleStep2Complete = () => {
    dispatch({ type: 'PHASE3_CORRECT' })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Evidence tray header */}
      <div style={{
        background: '#0a0a0a',
        borderBottom: '1px solid #222',
        padding: '8px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexShrink: 0,
      }}>
        <div style={{ fontFamily: FONT, fontSize: '0.62rem', color: '#666', whiteSpace: 'nowrap' }}>
          BẰNG CHỨNG:
        </div>
        <EvidenceTray
          openedCards={openedCards}
          activeFile={activeFile}
          onCardClick={handleCardClick}
        />
        <div style={{
          marginLeft: 'auto',
          fontFamily: FONT,
          fontSize: '0.62rem',
          color: step === 1 ? '#ffd700' : '#00cc44',
          whiteSpace: 'nowrap',
        }}>
          BƯỚC {step}/2 {step === 2 ? '✓ Luật OK' : '— Kéo điều luật'}
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%', padding: '16px', overflow: 'auto' }}
            >
              <div style={{
                fontFamily: FONT,
                fontSize: '0.68rem',
                color: '#888',
                marginBottom: '12px',
                background: '#0d0d0d',
                border: '1px solid #2a2a2a',
                padding: '8px 12px',
                borderRadius: '4px',
                lineHeight: 1.6,
              }}>
                📋 Kéo điều luật phù hợp vào từng tình huống.
                <span style={{ color: '#ffd700' }}> Mở bằng chứng ở trên để tham khảo.</span>
              </div>
              <div style={{ height: 'calc(100% - 60px)' }}>
                <LawDragStep
                  onComplete={handleStep1Complete}
                  onAttempt={() => dispatch({ type: 'PHASE3_ATTEMPT' })}
                  audio={audio}
                  attempts={attempts.p3}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%' }}
            >
              <JudgmentStep
                attempts={attempts.p3}
                onComplete={handleStep2Complete}
                onAttempt={() => dispatch({ type: 'PHASE3_ATTEMPT' })}
                audio={audio}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Evidence file modal */}
      <AnimatePresence>
        {modalFile && (
          <EvidenceModal file={modalFile} onClose={() => setModalFile(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
