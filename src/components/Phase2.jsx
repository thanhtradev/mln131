import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DndContext,
  DragOverlay,
  pointerWithin,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core'
import { useDraggable, useDroppable } from '@dnd-kit/core'
import { PHASE2_MESSAGES } from '../data/gameData.js'

function DraggableMessage({ msg, isDragging }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: msg.id })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : {}

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        opacity: isDragging ? 0.4 : 1,
        background: '#1a1a2e',
        border: '1px solid #444',
        borderRadius: '8px',
        padding: '10px 14px',
        cursor: 'grab',
        display: 'flex',
        gap: '10px',
        alignItems: 'flex-start',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.8rem',
        color: '#d4c5a9',
        userSelect: 'none',
      }}
      {...listeners}
      {...attributes}
    >
      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{msg.sender}</span>
      <span style={{ lineHeight: 1.5 }}>{msg.text}</span>
    </div>
  )
}

function DropZone({ id, label, color, children }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        border: `2px dashed ${isOver ? color : '#444'}`,
        borderRadius: '8px',
        padding: '12px',
        background: isOver ? `${color}11` : '#0d0d0d',
        transition: 'all 0.2s',
        minHeight: '120px',
      }}
    >
      <div style={{
        color,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.75rem',
        letterSpacing: '0.1em',
        marginBottom: '10px',
        textAlign: 'center',
      }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {children}
      </div>
    </div>
  )
}

export default function Phase2({ state, dispatch, audio }) {
  const { attempts } = state
  const [placements, setPlacements] = useState({})
  const [draggingId, setDraggingId] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [shake, setShake] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const unplaced = PHASE2_MESSAGES.filter(m => !placements[m.id])
  const inTinNguong = PHASE2_MESSAGES.filter(m => placements[m.id] === 'tin_nguong')
  const inMeTin = PHASE2_MESSAGES.filter(m => placements[m.id] === 'me_tin')

  const allPlaced = Object.keys(placements).length === PHASE2_MESSAGES.length

  const handleDragStart = ({ active }) => setDraggingId(active.id)

  const handleDragEnd = ({ active, over }) => {
    setDraggingId(null)
    if (!over) return
    const zone = over.id
    if (zone === 'tin_nguong' || zone === 'me_tin') {
      setPlacements(prev => ({ ...prev, [active.id]: zone }))
      dispatch({ type: 'PHASE2_UPDATE', result: { ...placements, [active.id]: zone } })
    }
  }

  const handleCheck = () => {
    let correct = 0
    PHASE2_MESSAGES.forEach(msg => {
      if (placements[msg.id] === msg.correct) correct++
    })

    if (correct >= 5) {
      setFeedback({ type: 'correct', correct })
      audio.playCorrect()
      dispatch({ type: 'PHASE2_CORRECT' })
    } else {
      setFeedback({ type: 'wrong', correct })
      setShake(true)
      audio.playWrong()
      dispatch({ type: 'PHASE2_ATTEMPT' })
      setTimeout(() => setShake(false), 500)
    }
  }

  const showHint = attempts.p2 >= 3
  const draggingMsg = PHASE2_MESSAGES.find(m => m.id === draggingId)

  return (
    <div style={{ height: '100%', overflow: 'auto', padding: '16px' }}>
      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div style={{ display: 'flex', gap: '16px', height: '100%' }}>
          {/* Unplaced messages */}
          <div style={{ flex: '0 0 42%' }}>
            <div style={{
              color: '#888',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.75rem',
              marginBottom: '10px',
              letterSpacing: '0.1em',
            }}>
              📨 TIN NHẮN ({unplaced.length} còn lại)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {unplaced.map(msg => (
                <DraggableMessage key={msg.id} msg={msg} isDragging={draggingId === msg.id} />
              ))}
            </div>
          </div>

          {/* Drop zones */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <DropZone id="tin_nguong" label="📁 TÍN NGƯỠNG HỢP PHÁP" color="#00cc44">
              {inTinNguong.map(msg => (
                <div
                  key={msg.id}
                  style={{
                    background: feedback?.type === 'correct' && msg.correct === 'tin_nguong' ? '#001a00' :
                                feedback?.type === 'wrong' && placements[msg.id] !== msg.correct ? '#1a0000' : '#112211',
                    border: `1px solid ${feedback && placements[msg.id] === msg.correct ? '#00cc44' : feedback ? '#cc0000' : '#226622'}`,
                    borderRadius: '6px',
                    padding: '6px 10px',
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.75rem',
                    color: '#d4c5a9',
                    cursor: 'default',
                  }}
                >
                  {msg.sender} {msg.text}
                </div>
              ))}
            </DropZone>

            <DropZone id="me_tin" label="📁 MÊ TÍN DỊ ĐOAN" color="#cc0000">
              {inMeTin.map(msg => (
                <div
                  key={msg.id}
                  style={{
                    background: feedback?.type === 'correct' && msg.correct === 'me_tin' ? '#1a0000' :
                                feedback?.type === 'wrong' && placements[msg.id] !== msg.correct ? '#1a0000' : '#221111',
                    border: `1px solid ${feedback && placements[msg.id] === msg.correct ? '#00cc44' : feedback ? '#cc0000' : '#662222'}`,
                    borderRadius: '6px',
                    padding: '6px 10px',
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.75rem',
                    color: '#d4c5a9',
                    cursor: 'default',
                  }}
                >
                  {msg.sender} {msg.text}
                </div>
              ))}
            </DropZone>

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
                💡 Tín ngưỡng = lòng biết ơn, hướng thiện, KHÔNG đòi tiền.
                Mê tín = đe dọa, trục lợi, ép nộp tiền.
              </div>
            )}

            {allPlaced && feedback?.type !== 'correct' && (
              <motion.button
                animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
                onClick={handleCheck}
                style={{
                  background: '#cc0000',
                  border: 'none',
                  color: '#fff',
                  padding: '10px',
                  cursor: 'pointer',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  borderRadius: '2px',
                }}
              >
                KIỂM TRA PHÂN LOẠI
              </motion.button>
            )}
          </div>
        </div>

        <DragOverlay>
          {draggingMsg && (
            <div style={{
              background: '#1a1a2e',
              border: '1px solid #ffd700',
              borderRadius: '8px',
              padding: '10px 14px',
              display: 'flex',
              gap: '10px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.8rem',
              color: '#d4c5a9',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
              opacity: 0.9,
              pointerEvents: 'none',
            }}>
              <span>{draggingMsg.sender}</span>
              <span>{draggingMsg.text}</span>
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
