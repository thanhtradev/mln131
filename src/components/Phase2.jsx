import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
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
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : {}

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
      <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{msg.sender}</span>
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
        minHeight: '110px',
      }}
    >
      <div style={{
        color,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.72rem',
        letterSpacing: '0.08em',
        marginBottom: '10px',
        textAlign: 'center',
      }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>{children}</div>
    </div>
  )
}

function MiniTimer({ seconds }) {
  const isLow = seconds <= 20
  const isWarning = seconds <= 10

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: '0.78rem',
      color: isWarning ? '#ff3333' : isLow ? '#ffaa00' : '#ff6600',
      animation: isWarning ? 'blink 0.6s infinite' : 'none',
      border: `1px solid ${isWarning ? '#ff3333' : '#ff660066'}`,
      padding: '2px 10px',
      borderRadius: '3px',
      background: isWarning ? '#1a0000' : 'transparent',
    }}>
      ⚠️ Thầy Thanh đang gọi vào... {String(Math.floor(seconds / 60)).padStart(1, '0')}:{String(seconds % 60).padStart(2, '0')}
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  )
}

export default function Phase2({ state, dispatch, audio }) {
  const { attempts } = state
  const [placements, setPlacements] = useState({})
  const [draggingId, setDraggingId] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [shake, setShake] = useState(false)
  const [miniTimer, setMiniTimer] = useState(90)
  const [timerExpired, setTimerExpired] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  // 90s mini countdown
  useEffect(() => {
    if (feedback?.type === 'correct') return
    if (miniTimer <= 0) {
      setTimerExpired(true)
      return
    }
    const t = setInterval(() => setMiniTimer(prev => prev - 1), 1000)
    return () => clearInterval(t)
  }, [miniTimer, feedback])

  const unplaced = PHASE2_MESSAGES.filter(m => !placements[m.id])
  const inTinNguong = PHASE2_MESSAGES.filter(m => placements[m.id] === 'tin_nguong')
  const inMeTin = PHASE2_MESSAGES.filter(m => placements[m.id] === 'me_tin')
  const allPlaced = Object.keys(placements).length === PHASE2_MESSAGES.length

  const handleDragEnd = ({ active, over }) => {
    setDraggingId(null)
    if (!over) return
    const zone = over.id
    if (zone === 'tin_nguong' || zone === 'me_tin') {
      const next = { ...placements, [active.id]: zone }
      setPlacements(next)
      dispatch({ type: 'PHASE2_UPDATE', result: next })
    }
  }

  const handleCheck = () => {
    const correct = PHASE2_MESSAGES.filter(m => placements[m.id] === m.correct).length
    if (correct >= 5) {
      setFeedback({ type: 'correct', correct })
      audio.playCorrect()
      dispatch({ type: 'PHASE2_CORRECT' })
    } else {
      setFeedback({ type: 'wrong', correct })
      setShake(true)
      audio.playWrong()
      dispatch({ type: 'PHASE2_ATTEMPT' })
      setTimeout(() => { setShake(false); setFeedback(null) }, 700)
    }
  }

  const showHint = attempts.p2 >= 3
  const draggingMsg = PHASE2_MESSAGES.find(m => m.id === draggingId)

  const placedItemStyle = (msg) => {
    const isCorrect = feedback && placements[msg.id] === msg.correct
    return {
      background: isCorrect ? '#001a0a' : '#111',
      border: `1px solid ${isCorrect ? '#00cc44' : feedback?.type === 'wrong' ? '#cc4444' : '#333'}`,
      borderRadius: '6px',
      padding: '6px 10px',
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: '0.72rem',
      color: '#d4c5a9',
      lineHeight: 1.4,
      display: 'flex',
      gap: '6px',
    }
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Mini timer bar */}
      <div style={{
        padding: '6px 16px',
        background: '#0a0a0a',
        borderBottom: '1px solid #222',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: '#666' }}>
          Scroll điện thoại Minh — phân loại nhanh trước khi Thầy Thanh gọi đến...
        </div>
        {!feedback && <MiniTimer seconds={miniTimer} />}
        {timerExpired && !feedback && (
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.72rem',
            color: '#ff3333',
            border: '1px solid #ff3333',
            padding: '2px 10px',
            animation: 'blink 0.8s infinite',
          }}>
            📞 THẦY THANH ĐANG GỌI...
          </div>
        )}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px' }}>
        <DndContext
          sensors={sensors}
          collisionDetection={pointerWithin}
          onDragStart={({ active }) => setDraggingId(active.id)}
          onDragEnd={handleDragEnd}
        >
          <div style={{ display: 'flex', gap: '14px', minHeight: '100%' }}>
            {/* Unplaced */}
            <div style={{ flex: '0 0 42%' }}>
              <div style={{
                color: '#666',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.7rem',
                marginBottom: '10px',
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
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <DropZone id="tin_nguong" label="📁 TÍN NGƯỠNG HỢP PHÁP" color="#00cc44">
                {inTinNguong.map(msg => (
                  <div key={msg.id} style={placedItemStyle(msg)}>
                    <span>{msg.sender}</span>
                    <span>{msg.text}</span>
                  </div>
                ))}
              </DropZone>

              <DropZone id="me_tin" label="🪤 BẪY — MÊ TÍN DỊ ĐOAN" color="#cc0000">
                {inMeTin.map(msg => (
                  <div key={msg.id} style={placedItemStyle(msg)}>
                    <span>{msg.sender}</span>
                    <span>{msg.text}</span>
                  </div>
                ))}
              </DropZone>

              {showHint && (
                <div style={{
                  background: '#1a1000',
                  border: '1px solid #aa6600',
                  padding: '10px',
                  fontSize: '0.72rem',
                  color: '#ffaa44',
                  fontFamily: "'IBM Plex Mono', monospace",
                  borderRadius: '4px',
                  lineHeight: 1.6,
                }}>
                  💡 Tín ngưỡng = lòng biết ơn, hướng thiện, KHÔNG đòi tiền.
                  Mê tín = đe dọa, ép buộc, trục lợi kinh tế.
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
                    fontSize: '0.82rem',
                    letterSpacing: '0.1em',
                    borderRadius: '2px',
                  }}
                >
                  KIỂM TRA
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
                pointerEvents: 'none',
              }}>
                <span>{draggingMsg.sender}</span>
                <span>{draggingMsg.text}</span>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  )
}
