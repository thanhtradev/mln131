import { useState } from 'react'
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
import { PHASE3_SITUATIONS, PHASE3_LAW_FILE } from '../data/gameData.js'
import EvidenceCard from './EvidenceCard.jsx'
import FileViewer from './FileViewer.jsx'

function DraggableSituation({ sit, isDragging }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: sit.id })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : {}

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        opacity: isDragging ? 0.4 : 1,
        background: sit.color,
        border: '1px solid #c8a84b',
        borderRadius: '4px',
        padding: '10px 12px',
        cursor: 'grab',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.8rem',
        color: '#2a1a00',
        userSelect: 'none',
        boxShadow: '2px 3px 6px rgba(0,0,0,0.4)',
        maxWidth: '220px',
        lineHeight: 1.5,
      }}
      {...listeners}
      {...attributes}
    >
      📌 {sit.text}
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
        minHeight: '100px',
      }}
    >
      <div style={{
        color,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '0.75rem',
        letterSpacing: '0.05em',
        marginBottom: '10px',
        textAlign: 'center',
      }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
        {children}
      </div>
    </div>
  )
}

const PHASE3_CONNECTIONS = [
  { from: 'luat_2016', to: 'sit2' },
  { from: 'luat_2016', to: 'sit4' },
]

export default function Phase3({ state, dispatch, audio }) {
  const { activeFile, attempts } = state
  const [placements, setPlacements] = useState({})
  const [draggingId, setDraggingId] = useState(null)
  const [shake, setShake] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [lawOpened, setLawOpened] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const unplaced = PHASE3_SITUATIONS.filter(s => !placements[s.id])
  const inHopPhap = PHASE3_SITUATIONS.filter(s => placements[s.id] === 'hop_phap')
  const inViPham = PHASE3_SITUATIONS.filter(s => placements[s.id] === 'vi_pham')

  const allPlaced = Object.keys(placements).length === PHASE3_SITUATIONS.length

  const handleDragEnd = ({ active, over }) => {
    setDraggingId(null)
    if (!over) return
    const zone = over.id
    if (zone === 'hop_phap' || zone === 'vi_pham') {
      setPlacements(prev => ({ ...prev, [active.id]: zone }))
    }
  }

  const handleCheck = () => {
    const allCorrect = PHASE3_SITUATIONS.every(s => placements[s.id] === s.correct)
    if (allCorrect) {
      setFeedback('correct')
      audio.playCorrect()
      dispatch({ type: 'PHASE3_CORRECT', connections: PHASE3_CONNECTIONS })
    } else {
      setFeedback('wrong')
      setShake(true)
      audio.playWrong()
      dispatch({ type: 'PHASE3_ATTEMPT' })
      setTimeout(() => {
        setShake(false)
        setFeedback(null)
      }, 500)
    }
  }

  const handleLawClick = () => {
    audio.playPaperRustle()
    setLawOpened(true)
    dispatch({ type: 'SET_ACTIVE_FILE', id: 'luat_2016' })
  }

  const showHint = attempts.p3 >= 3
  const draggingSit = PHASE3_SITUATIONS.find(s => s.id === draggingId)

  const localActiveFile = lawOpened ? 'luat_2016' : activeFile

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left: Cork area with law card + drag zones */}
      <div style={{
        flex: '0 0 60%',
        background: '#8B6914',
        border: '8px solid #5c4008',
        boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
        overflow: 'auto',
        padding: '16px',
        position: 'relative',
      }}>
        {/* Law card */}
        <div style={{ position: 'absolute', top: '8%', left: '3%', zIndex: 10 }}>
          <EvidenceCard
            card={{ ...PHASE3_LAW_FILE, position: { top: 0, left: 0 } }}
            isLocked={false}
            isActive={localActiveFile === 'luat_2016'}
            isResolved={false}
            onClick={handleLawClick}
          />
        </div>

        {/* Drag and drop area */}
        <div style={{ marginTop: '160px', padding: '8px' }}>
          <DndContext
            sensors={sensors}
            collisionDetection={pointerWithin}
            onDragStart={({ active }) => setDraggingId(active.id)}
            onDragEnd={handleDragEnd}
          >
            {/* Unplaced */}
            {unplaced.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{
                  color: '#f5e6c8',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.7rem',
                  marginBottom: '8px',
                  opacity: 0.7,
                }}>
                  📋 TÌNH HUỐNG CẦN PHÂN LOẠI:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {unplaced.map(sit => (
                    <DraggableSituation key={sit.id} sit={sit} isDragging={draggingId === sit.id} />
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <DropZone id="hop_phap" label="⚖️ TRONG GIỚI HẠN PHÁP LUẬT" color="#ffaa00">
                {inHopPhap.map(sit => (
                  <div
                    key={sit.id}
                    style={{
                      background: sit.color,
                      border: `1px solid ${feedback === 'correct' ? '#00cc44' : '#c8a84b'}`,
                      borderRadius: '4px',
                      padding: '6px 10px',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '0.75rem',
                      color: '#2a1a00',
                      lineHeight: 1.4,
                    }}
                  >
                    📌 {sit.text}
                  </div>
                ))}
              </DropZone>

              <DropZone id="vi_pham" label="🚫 VI PHẠM PHÁP LUẬT" color="#cc0000">
                {inViPham.map(sit => (
                  <div
                    key={sit.id}
                    style={{
                      background: sit.color,
                      border: `1px solid ${feedback === 'correct' ? '#00cc44' : '#c8a84b'}`,
                      borderRadius: '4px',
                      padding: '6px 10px',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '0.75rem',
                      color: '#2a1a00',
                      lineHeight: 1.4,
                    }}
                  >
                    📌 {sit.text}
                  </div>
                ))}
              </DropZone>
            </div>

            {showHint && (
              <div style={{
                background: 'rgba(42,26,0,0.9)',
                border: '1px solid #aa6600',
                padding: '10px',
                marginTop: '12px',
                fontSize: '0.7rem',
                color: '#ffaa44',
                fontFamily: "'IBM Plex Mono', monospace",
                borderRadius: '4px',
              }}>
                💡 Xem lại Điều 5 Luật 2016. Quyền dừng khi: gây tổn hại TÀI SẢN hoặc TRỤC LỢI.
              </div>
            )}

            {allPlaced && feedback !== 'correct' && (
              <motion.button
                animate={shake ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
                onClick={handleCheck}
                style={{
                  marginTop: '12px',
                  background: '#cc0000',
                  border: 'none',
                  color: '#fff',
                  padding: '10px',
                  cursor: 'pointer',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  width: '100%',
                  borderRadius: '2px',
                }}
              >
                XÁC NHẬN PHÂN LOẠI
              </motion.button>
            )}

            <DragOverlay>
              {draggingSit && (
                <div style={{
                  background: draggingSit.color,
                  border: '1px solid #ffd700',
                  borderRadius: '4px',
                  padding: '10px 12px',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.8rem',
                  color: '#2a1a00',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
                  pointerEvents: 'none',
                }}>
                  📌 {draggingSit.text}
                </div>
              )}
            </DragOverlay>
          </DndContext>
        </div>
      </div>

      {/* Right: File viewer */}
      <div style={{
        flex: '0 0 40%',
        background: '#0a0a0a',
        borderLeft: '1px solid #333',
        overflow: 'hidden',
      }}>
        <FileViewer
          activeFileId={localActiveFile}
          onTypewriterPlay={audio.playTypewriter}
        />
      </div>
    </div>
  )
}
