import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DndContext,
  DragOverlay,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { PHASE4_ACTIONS, PHASE4_DIALOGUE_ROUNDS } from '../data/gameData.js'

const FONT = "'IBM Plex Mono', monospace"
const ORDINALS = ['①', '②', '③', '④', '⑤']

const TYPE_COLOR = {
  best: '#00cc44',
  good: '#88cc44',
  okay: '#ffaa00',
  bad: '#cc4444',
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ---------- Dramatic intro (unchanged) ----------

function DramaticIntro({ onDone, audio }) {
  const [visibleLines, setVisibleLines] = useState([])

  const SEQUENCE = [
    { delay: 500, text: '5:00 SA.', color: '#888', size: '0.9rem' },
    { delay: 1800, text: 'Minh dậy sớm ôn bài.', color: '#d4c5a9', size: '1rem' },
    { delay: 3200, text: '[tiếng gõ cửa — 3 tiếng]', color: '#888', size: '0.9rem', onShow: () => audio.playKnock() },
    { delay: 5000, text: 'Đây là lúc quyết định.', color: '#ff3333', size: '1.1rem' },
  ]

  useEffect(() => {
    const timers = SEQUENCE.map(item =>
      setTimeout(() => {
        item.onShow?.()
        setVisibleLines(prev => [...prev, item])
      }, item.delay)
    )
    const doneTimer = setTimeout(onDone, 8000)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(doneTimer)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'absolute',
        inset: 0,
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
        zIndex: 50,
      }}
    >
      {visibleLines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: FONT, fontSize: line.size, color: line.color, letterSpacing: '0.06em' }}
        >
          {line.text}
        </motion.div>
      ))}
    </motion.div>
  )
}

// ---------- Dialogue tree ----------

function DialogueTree({ trustScore, onComplete, dispatch, audio }) {
  const [currentRoundId, setCurrentRoundId] = useState('r1')
  const [showResponse, setShowResponse] = useState(null)
  const [history, setHistory] = useState([]) // { roundId, choiceId, trustDelta }

  const round = PHASE4_DIALOGUE_ROUNDS.find(r => r.id === currentRoundId)

  const getChoices = () => {
    if (!round) return []
    if (round.trustGated) {
      return trustScore >= 40 ? round.choicesHigh : round.choicesLow
    }
    return round.choices
  }

  const handleChoice = (choice) => {
    audio.playPaperRustle()

    if (choice.trustDelta) {
      dispatch({ type: 'UPDATE_TRUST', delta: choice.trustDelta })
    }

    setShowResponse(choice)

    setTimeout(() => {
      setShowResponse(null)
      setHistory(prev => [...prev, { roundId: currentRoundId, choiceId: choice.id, trustDelta: choice.trustDelta }])

      const isRetry = choice.nextRound === currentRoundId
      const isLastRound = currentRoundId === 'r4' || round?.trustGated

      if (isRetry) return // bad choice — stay on same round

      if (isLastRound) {
        setTimeout(onComplete, 400)
      } else {
        setCurrentRoundId(choice.nextRound)
      }
    }, 1800)
  }

  if (!round) return null

  const choices = getChoices()

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      padding: '28px 24px',
      gap: '20px',
      background: '#140800',
      overflow: 'auto',
    }}>
      {/* Round indicator */}
      <div style={{
        fontFamily: FONT,
        fontSize: '0.62rem',
        color: '#664422',
        letterSpacing: '0.12em',
      }}>
        CUỘC TRÒ CHUYỆN — LƯỢT {PHASE4_DIALOGUE_ROUNDS.findIndex(r => r.id === currentRoundId) + 1}/4
      </div>

      {/* Situation box */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentRoundId + (showResponse ? '_response' : '')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          style={{
            background: '#1a0e04',
            border: '1px solid #4a3010',
            borderRadius: '8px',
            padding: '18px 20px',
            fontFamily: FONT,
            fontSize: '0.88rem',
            color: '#f0d8a8',
            lineHeight: 1.9,
            whiteSpace: 'pre-line',
            maxWidth: '520px',
            alignSelf: 'flex-start',
          }}
        >
          {showResponse ? showResponse.response : round.situation}
        </motion.div>
      </AnimatePresence>

      {/* Explanation after bad choice */}
      <AnimatePresence>
        {showResponse?.explanation && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            style={{
              background: '#1a0808',
              border: '1px solid #663322',
              borderRadius: '6px',
              padding: '10px 14px',
              fontFamily: FONT,
              fontSize: '0.72rem',
              color: '#ffaa88',
              lineHeight: 1.7,
              maxWidth: '480px',
            }}
          >
            {showResponse.explanation}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Choices */}
      {!showResponse && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '520px' }}>
          <div style={{
            fontFamily: FONT,
            fontSize: '0.62rem',
            color: '#664422',
            marginBottom: '4px',
          }}>
            BẠN SẼ NÓI:
          </div>
          {choices.map(choice => (
            <motion.button
              key={choice.id}
              whileHover={{ scale: 1.01 }}
              onClick={() => handleChoice(choice)}
              style={{
                background: '#1a0e04',
                border: `1px solid ${TYPE_COLOR[choice.type] || '#4a3010'}`,
                borderRadius: '6px',
                padding: '12px 16px',
                cursor: 'pointer',
                fontFamily: FONT,
                fontSize: '0.78rem',
                color: '#d4b88a',
                textAlign: 'left',
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#221204' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#1a0e04' }}
            >
              {choice.type === 'best' && (
                <span style={{ color: '#00cc44', fontSize: '0.9rem', flexShrink: 0 }}>★</span>
              )}
              {choice.text}
            </motion.button>
          ))}
        </div>
      )}

      {/* History summary */}
      {history.length > 0 && !showResponse && (
        <div style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginTop: 'auto',
        }}>
          {history.map((h, i) => {
            const allRounds = PHASE4_DIALOGUE_ROUNDS.flatMap(r =>
              r.trustGated ? [...(r.choicesHigh || []), ...(r.choicesLow || [])] : (r.choices || [])
            )
            const c = allRounds.find(ch => ch.id === h.choiceId)
            return c ? (
              <div key={i} style={{
                fontFamily: FONT,
                fontSize: '0.58rem',
                color: TYPE_COLOR[c.type] || '#666',
                border: `1px solid ${TYPE_COLOR[c.type] || '#444'}`,
                padding: '2px 6px',
                borderRadius: '2px',
                opacity: 0.7,
              }}>
                {i + 1}. {c.type?.toUpperCase()}
              </div>
            ) : null
          })}
        </div>
      )}
    </div>
  )
}

// ---------- Sort puzzle (existing) ----------

function SortableAction({ action, index }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: action.id })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}
      {...attributes}
      {...listeners}
    >
      <div style={{
        background: action.color,
        border: '1px solid rgba(0,0,0,0.15)',
        borderRadius: '4px',
        padding: '11px 14px',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        cursor: 'grab',
        boxShadow: '1px 2px 6px rgba(0,0,0,0.35)',
        fontFamily: FONT,
        fontSize: '0.82rem',
        color: '#1a0a00',
        userSelect: 'none',
      }}>
        <span style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold', opacity: 0.5, minWidth: '20px', fontSize: '0.95rem' }}>
          {ORDINALS[index]}
        </span>
        <span style={{ lineHeight: 1.5, flex: 1 }}>{action.text}</span>
        <span style={{ opacity: 0.3, fontSize: '1rem' }}>⠿</span>
      </div>
    </div>
  )
}

function PreviewPanel({ firstItem }) {
  if (!firstItem) return null
  const { previewFeedback } = firstItem
  const isGood = previewFeedback.type === 'good'

  return (
    <motion.div
      key={firstItem.id}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background: '#0a0a0a',
        border: `2px solid ${previewFeedback.border}`,
        borderRadius: '8px',
        padding: '16px',
        fontFamily: FONT,
        fontSize: '0.78rem',
        color: isGood ? '#88dd99' : '#d4c5a9',
        lineHeight: 1.8,
        whiteSpace: 'pre-line',
      }}
    >
      <div style={{ fontSize: '0.62rem', color: '#666', marginBottom: '8px', letterSpacing: '0.1em' }}>
        PREVIEW — NẾU ĐẶT ĐÂY TRƯỚC TIÊN:
      </div>
      <div style={{ color: previewFeedback.border, fontWeight: 'bold', marginBottom: '6px', fontSize: '0.72rem' }}>
        "{firstItem.text}"
      </div>
      <div style={{ borderTop: `1px solid ${previewFeedback.border}44`, paddingTop: '8px', marginTop: '4px' }}>
        {previewFeedback.text}
      </div>
    </motion.div>
  )
}

function SortPuzzle({ state, dispatch, audio }) {
  const { attempts } = state
  const [items, setItems] = useState(() => shuffle(PHASE4_ACTIONS))
  const [draggingId, setDraggingId] = useState(null)
  const [shake, setShake] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => {
    dispatch({ type: 'PHASE4_UPDATE', order: items.map(i => i.id) })
  }, [items])

  const handleDragEnd = ({ active, over }) => {
    setDraggingId(null)
    if (!over || active.id === over.id) return
    setItems(prev => {
      const oldIdx = prev.findIndex(i => i.id === active.id)
      const newIdx = prev.findIndex(i => i.id === over.id)
      return arrayMove(prev, oldIdx, newIdx)
    })
  }

  const handleSubmit = () => {
    const order = items.map(i => i.id)
    const pos1Ok = order[0] === 'action1'
    const pos5Ok = order[4] === 'action5'

    if (pos1Ok && pos5Ok) {
      audio.playCorrect()
      dispatch({ type: 'PHASE4_CORRECT' })
    } else {
      setShake(true)
      audio.playWrong()
      dispatch({ type: 'PHASE4_ATTEMPT' })
      setTimeout(() => setShake(false), 500)
    }
  }

  const showHint = attempts.p4 >= 3
  const draggingAction = items.find(i => i.id === draggingId)
  const firstItem = items[0] || null

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      <div style={{
        flex: '0 0 58%',
        overflow: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}>
        <div style={{
          fontFamily: FONT,
          fontSize: '0.75rem',
          color: '#888',
          lineHeight: 1.7,
          background: '#0d0d0d',
          border: '1px solid #2a2a2a',
          padding: '10px 14px',
          borderRadius: '4px',
        }}>
          📋 Kéo để sắp xếp đúng thứ tự ưu tiên.<br />
          <span style={{ color: '#ffd700' }}>Nguyên tắc MLN: Tư tưởng → Nhận thức → Pháp lý</span>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={({ active }) => setDraggingId(active.id)}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {items.map((action, index) => (
                <SortableAction key={action.id} action={action} index={index} />
              ))}
            </div>
          </SortableContext>

          <DragOverlay>
            {draggingAction && (
              <div style={{
                background: draggingAction.color,
                borderRadius: '4px',
                padding: '11px 14px',
                fontFamily: FONT,
                fontSize: '0.82rem',
                color: '#1a0a00',
                boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
                pointerEvents: 'none',
              }}>
                {draggingAction.text}
              </div>
            )}
          </DragOverlay>
        </DndContext>

        {showHint && (
          <div style={{
            background: '#1a1000',
            border: '1px solid #aa6600',
            padding: '10px',
            fontSize: '0.72rem',
            color: '#ffaa44',
            fontFamily: FONT,
            lineHeight: 1.6,
            borderRadius: '4px',
          }}>
            💡 TƯ TƯỞNG trước (lắng nghe → phân tích → truyền thống)
            SAU MỚI đến pháp lý (tài chính → báo cáo).
          </div>
        )}

        <motion.button
          animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
          onClick={handleSubmit}
          style={{
            background: '#cc0000',
            border: 'none',
            color: '#fff',
            padding: '12px',
            cursor: 'pointer',
            fontFamily: FONT,
            fontSize: '0.88rem',
            letterSpacing: '0.1em',
            borderRadius: '2px',
          }}
        >
          THỰC HIỆN KẾ HOẠCH
        </motion.button>
      </div>

      <div style={{
        flex: 1,
        background: '#080808',
        borderLeft: '1px solid #222',
        padding: '20px',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        <div style={{
          fontFamily: FONT,
          fontSize: '0.62rem',
          color: '#555',
          letterSpacing: '0.1em',
          marginBottom: '4px',
        }}>
          ① ĐẶT BƯỚC ĐẦU TIÊN LÀ...
        </div>
        <AnimatePresence mode="wait">
          <PreviewPanel key={firstItem?.id} firstItem={firstItem} />
        </AnimatePresence>
      </div>
    </div>
  )
}

// ---------- Main Phase4 ----------

export default function Phase4({ state, dispatch, audio }) {
  const [stage, setStage] = useState('intro') // 'intro' | 'dialogue' | 'puzzle'

  return (
    <div style={{
      position: 'relative',
      height: '100%',
      overflow: 'hidden',
      background: stage === 'puzzle' ? '#0d0d0d' : '#140800',
      transition: 'background 0.8s',
    }}>
      <AnimatePresence>
        {stage === 'intro' && (
          <DramaticIntro
            onDone={() => setStage('dialogue')}
            audio={audio}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {stage === 'dialogue' && (
          <motion.div
            key="dialogue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%' }}
          >
            <DialogueTree
              trustScore={state.trustScore}
              onComplete={() => setStage('puzzle')}
              dispatch={dispatch}
              audio={audio}
            />
          </motion.div>
        )}

        {stage === 'puzzle' && (
          <motion.div
            key="puzzle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ height: '100%' }}
          >
            <SortPuzzle state={state} dispatch={dispatch} audio={audio} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
