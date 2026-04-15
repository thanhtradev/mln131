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
import { PHASE4_ACTIONS } from '../data/gameData.js'

const FONT = "'IBM Plex Mono', monospace"
const ORDINALS = ['①', '②', '③', '④', '⑤']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function DramaticIntro({ onDone, audio }) {
  const [visibleLines, setVisibleLines] = useState([])

  const SEQUENCE = [
    { delay: 500, text: '12:00 SA.', color: '#888', size: '0.9rem' },
    { delay: 2000, text: 'Bạn đứng trước cửa phòng Minh.', color: '#d4c5a9', size: '1rem' },
    { delay: 3500, text: 'Gõ cửa.', color: '#d4c5a9', size: '1rem', onShow: () => audio.playKnock() },
    { delay: 5000, text: 'Đây là lúc quyết định.', color: '#ff3333', size: '1.1rem' },
  ]

  useEffect(() => {
    const timers = SEQUENCE.map((item, i) =>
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
          style={{
            fontFamily: FONT,
            fontSize: line.size,
            color: line.color,
            letterSpacing: '0.06em',
          }}
        >
          {line.text}
        </motion.div>
      ))}
    </motion.div>
  )
}

function SortableAction({ action, index }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: action.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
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
      <div style={{ fontSize: '0.65rem', color: '#666', marginBottom: '8px', letterSpacing: '0.1em' }}>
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

export default function Phase4({ state, dispatch, audio }) {
  const { attempts } = state
  const [showIntro, setShowIntro] = useState(true)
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
    <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
      <AnimatePresence>
        {showIntro && (
          <DramaticIntro onDone={() => setShowIntro(false)} audio={audio} />
        )}
      </AnimatePresence>

      {!showIntro && (
        <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
          {/* Left: sortable list */}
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

          {/* Right: preview panel */}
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
              fontSize: '0.65rem',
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
      )}
    </div>
  )
}
