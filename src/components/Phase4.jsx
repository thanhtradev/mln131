import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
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

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function SortableAction({ action, index }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: action.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{
        background: action.color,
        border: '1px solid rgba(0,0,0,0.2)',
        borderRadius: '4px',
        padding: '12px 16px',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        cursor: 'grab',
        boxShadow: '2px 3px 8px rgba(0,0,0,0.4)',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.85rem',
        color: '#1a0a00',
        userSelect: 'none',
      }}>
        <span style={{
          fontFamily: 'Arial, sans-serif',
          fontWeight: 'bold',
          fontSize: '1rem',
          opacity: 0.6,
          minWidth: '24px',
        }}>
          {['①', '②', '③', '④', '⑤'][index]}
        </span>
        <span style={{ lineHeight: 1.5 }}>{action.text}</span>
        <span style={{ marginLeft: 'auto', opacity: 0.4, fontSize: '1.2rem' }}>⠿</span>
      </div>
    </div>
  )
}

export default function Phase4({ state, dispatch, audio }) {
  const { attempts } = state
  const [items, setItems] = useState(() => shuffle(PHASE4_ACTIONS))
  const [draggingId, setDraggingId] = useState(null)
  const [shake, setShake] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => {
    dispatch({ type: 'PHASE4_UPDATE', order: items.map(i => i.id) })
  }, [items])

  const handleDragStart = ({ active }) => setDraggingId(active.id)

  const handleDragEnd = ({ active, over }) => {
    setDraggingId(null)
    if (!over || active.id === over.id) return
    setItems(prev => {
      const oldIndex = prev.findIndex(i => i.id === active.id)
      const newIndex = prev.findIndex(i => i.id === over.id)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  const handleSubmit = () => {
    const order = items.map(i => i.id)
    const correctOrder = PHASE4_ACTIONS.map(a => a.id).sort((a, b) => {
      const aPos = PHASE4_ACTIONS.find(x => x.id === a).correctPos
      const bPos = PHASE4_ACTIONS.find(x => x.id === b).correctPos
      return aPos - bPos
    })

    const pos1Correct = order[0] === 'action1'
    const pos5Correct = order[4] === 'action5'

    const middleScore = [1, 2, 3].reduce((score, idx) => {
      const actual = order[idx]
      const expectedPos = PHASE4_ACTIONS.find(a => a.id === actual).correctPos
      return score + (Math.abs(expectedPos - (idx + 1)) <= 1 ? 1 : 0)
    }, 0)

    if (pos1Correct && pos5Correct) {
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

  return (
    <div style={{
      height: '100%',
      overflow: 'auto',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    }}>
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace",
        color: '#888',
        fontSize: '0.8rem',
        lineHeight: 1.8,
        background: '#111',
        border: '1px solid #333',
        padding: '12px',
        borderRadius: '4px',
      }}>
        📋 Kéo để sắp xếp đúng thứ tự ưu tiên.
        <br />
        <span style={{ color: '#ffd700' }}>Nguyên tắc MLN: Tư tưởng → Nhận thức → Pháp lý</span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {items.map((action, index) => (
              <SortableAction key={action.id} action={action} index={index} />
            ))}
          </div>
        </SortableContext>

        <DragOverlay>
          {draggingAction && (
            <div style={{
              background: draggingAction.color,
              border: '1px solid rgba(0,0,0,0.2)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.85rem',
              color: '#1a0a00',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
              pointerEvents: 'none',
            }}>
              {draggingAction.text}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {showHint && (
        <div style={{
          background: '#2a1a00',
          border: '1px solid #aa6600',
          padding: '10px',
          fontSize: '0.75rem',
          color: '#ffaa44',
          fontFamily: "'IBM Plex Mono', monospace",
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
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '0.9rem',
          letterSpacing: '0.1em',
          borderRadius: '2px',
        }}
      >
        NỘP PHƯƠNG ÁN
      </motion.button>
    </div>
  )
}
