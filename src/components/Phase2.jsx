import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DndContext,
  DragOverlay,
  pointerWithin,
  useSensor,
  useSensors,
  PointerSensor,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import { PHASE2_MESSAGES } from '../data/gameData.js'

const FONT = "'IBM Plex Mono', monospace"

const CALL_CHOICES = [
  {
    id: 'A',
    text: 'Cúp máy ngay',
    response: 'Thầy nhắn tin: "Con né Thầy à? Lộc tháng này chưa gia hạn đó con 😢"\n→ Phát hiện tin nhắn đe dọa.',
    trustDelta: 0,
    color: '#444',
  },
  {
    id: 'B',
    text: '"Anh đây, không phải Minh"',
    response: 'Thầy im lặng 3 giây... rồi cúp máy.\n→ Thầy biết bị lộ.',
    trustDelta: 10,
    color: '#00cc44',
    isBest: true,
  },
  {
    id: 'C',
    text: '"Thầy lừa đảo à?"',
    response: 'Thầy: "Con hiểu nhầm Thầy rồi, Thầy thương Minh lắm..."\n→ Minh tin Thầy hơn vì thấy "Thầy bị oan".',
    trustDelta: -5,
    color: '#ff6600',
  },
  {
    id: 'D',
    text: 'Không nghe máy',
    response: 'Bỏ lỡ thông tin. Cuộc điều tra mất đi một manh mối.',
    trustDelta: 0,
    color: '#888',
  },
]

const PHONG_BI = {
  account: 'TK: ****3421 — NGUYỄN VĂN MINH',
  transactions: [
    { date: '15/10', note: 'Lộc bảo hộ thi cử', amount: '-500,000đ' },
    { date: '18/10', note: 'Bùa may mắn cao cấp', amount: '-1,200,000đ' },
    { date: '22/10', note: 'Lộc đặc biệt Thầy niệm', amount: '-1,500,000đ' },
  ],
  total: '-3,200,000đ',
  balance: 'Số dư còn lại: 847,500đ',
}

// ---------- Stage 1 components ----------

function PhongBiViewer() {
  return (
    <div style={{ padding: '16px', fontFamily: FONT, fontSize: '0.82rem' }}>
      <div style={{ color: '#888', fontSize: '0.65rem', marginBottom: '8px', borderBottom: '1px dashed #333', paddingBottom: '6px' }}>
        <div style={{ color: '#ff3333', letterSpacing: '0.2em' }}>── CLASSIFIED ──</div>
        <div>MÃ HỒ SƠ: PB-009</div>
      </div>
      <div style={{ color: '#ffd700', marginBottom: '10px' }}>
        LỊCH SỬ GIAO DỊCH — {PHONG_BI.account}
      </div>
      <div style={{ borderTop: '1px solid #444', borderBottom: '1px solid #444', padding: '8px 0', marginBottom: '8px' }}>
        {PHONG_BI.transactions.map((t, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '50px 1fr 90px', gap: '6px', marginBottom: '5px', alignItems: 'center' }}>
            <span style={{ color: '#888', fontSize: '0.75rem' }}>{t.date}</span>
            <span style={{ color: '#d4c5a9', fontSize: '0.78rem' }}>{t.note}</span>
            <span style={{ color: '#ff4444', fontWeight: 'bold', textAlign: 'right', fontSize: '0.78rem' }}>{t.amount}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'right' }}>
        <span style={{ color: '#888', fontSize: '0.78rem' }}>TỔNG THIỆT HẠI: </span>
        <span style={{ color: '#ff2222', fontWeight: 'bold', fontSize: '1rem' }}>{PHONG_BI.total}</span>
      </div>
      <div style={{ marginTop: '5px', textAlign: 'right', fontSize: '0.72rem', color: '#888' }}>
        {PHONG_BI.balance}
      </div>
      <div style={{ color: '#888', fontSize: '0.65rem', marginTop: '12px', borderTop: '1px dashed #333', paddingTop: '6px', textAlign: 'center' }}>
        ── HẾT HỒ SƠ ──
      </div>
    </div>
  )
}

function CallOverlay({ onChoice }) {
  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      gap: '20px',
      background: '#0a0a0a',
      fontFamily: FONT,
    }}>
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ fontSize: '3rem' }}
      >
        📞
      </motion.div>
      <div style={{ color: '#ffd700', fontSize: '0.9rem', letterSpacing: '0.08em' }}>
        THẦY THANH ĐANG GỌI...
      </div>
      <div style={{ color: '#666', fontSize: '0.68rem' }}>Bạn sẽ phản ứng thế nào?</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '280px' }}>
        {CALL_CHOICES.map(c => (
          <button
            key={c.id}
            onClick={() => onChoice(c)}
            style={{
              background: '#111',
              border: `1px solid ${c.color}`,
              color: '#d4c5a9',
              padding: '10px 14px',
              cursor: 'pointer',
              fontFamily: FONT,
              fontSize: '0.75rem',
              textAlign: 'left',
              borderRadius: '4px',
              lineHeight: 1.5,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1a1a1a' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#111' }}
          >
            {c.isBest && <span style={{ color: '#00cc44', fontSize: '0.8rem' }}>★</span>}
            {c.text}
          </button>
        ))}
      </div>
    </div>
  )
}

function CallResult({ choice, onContinue }) {
  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      gap: '16px',
      background: '#0a0a0a',
      fontFamily: FONT,
    }}>
      <div style={{ fontSize: '2rem' }}>
        {choice.trustDelta > 0 ? '✅' : choice.trustDelta < 0 ? '⚠️' : '📱'}
      </div>
      <div style={{
        background: '#111',
        border: `1px solid ${choice.color}`,
        borderRadius: '6px',
        padding: '14px 16px',
        maxWidth: '280px',
        fontSize: '0.75rem',
        color: '#d4c5a9',
        lineHeight: 1.8,
        whiteSpace: 'pre-line',
        textAlign: 'center',
      }}>
        {choice.response}
      </div>
      <div style={{ color: '#555', fontSize: '0.65rem', textAlign: 'center' }}>
        Đang chuyển sang phân loại tin nhắn...
      </div>
    </div>
  )
}

function Stage1Board({ onCallClick, onPhongBiClick, activeRight }) {
  const cards = [
    { id: 'phone_ringing', icon: '📱', label: 'ĐIỆN THOẠI\nĐANG RUNG', pos: { top: '30%', left: '20%' }, rotation: -5, isRinging: true },
    { id: 'phong_bi', icon: '💵', label: 'PHONG BÌ\nTIỀN', pos: { top: '55%', left: '60%' }, rotation: 3 },
  ]

  return (
    <div style={{
      position: 'relative',
      height: '100%',
      background: '#8B6914',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
      border: '8px solid #5c4008',
      boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
      overflow: 'hidden',
    }}>
      <style>{`@keyframes phone-ring{0%,100%{transform:rotate(-5deg)}20%{transform:rotate(-17deg)}50%{transform:rotate(7deg)}80%{transform:rotate(-13deg)}`}</style>

      {cards.map(card => (
        <div
          key={card.id}
          onClick={() => card.id === 'phone_ringing' ? onCallClick() : onPhongBiClick()}
          style={{
            position: 'absolute',
            top: card.pos.top,
            left: card.pos.left,
            cursor: 'pointer',
            animation: card.isRinging ? 'phone-ring 0.5s ease-in-out infinite' : 'none',
            transformOrigin: 'center bottom',
            border: activeRight === card.id ? '2px solid #ffd700' : 'none',
            borderRadius: '4px',
          }}
        >
          <div style={{
            background: '#f5e6c8',
            borderRadius: '4px',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '2px 3px 8px rgba(0,0,0,0.4)',
            minWidth: '80px',
          }}>
            <div style={{ fontSize: '1.6rem' }}>{card.icon}</div>
            <div style={{
              fontFamily: FONT,
              fontSize: '0.6rem',
              color: '#3a2a0a',
              textAlign: 'center',
              lineHeight: 1.3,
              whiteSpace: 'pre-line',
              fontWeight: 'bold',
            }}>
              {card.label}
            </div>
          </div>
          {/* Pin */}
          <div style={{
            position: 'absolute',
            top: '-8px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#cc0000',
            boxShadow: '0 2px 4px rgba(0,0,0,0.4)',
          }} />
        </div>
      ))}

      <div style={{
        position: 'absolute',
        bottom: '12px',
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: FONT,
        fontSize: '0.62rem',
        color: 'rgba(245,230,200,0.55)',
        pointerEvents: 'none',
      }}>
        Điện thoại Minh đang rung — ai đang gọi vậy?
      </div>
    </div>
  )
}

// ---------- Stage 2 components (drag-drop) ----------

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
        fontFamily: FONT,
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
        fontFamily: FONT,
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
      fontFamily: FONT,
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

// ---------- Main component ----------

export default function Phase2({ state, dispatch, audio }) {
  const { attempts } = state

  // Stage management
  const [stage, setStage] = useState(1)
  const [activeRight, setActiveRight] = useState(null) // 'call' | 'phong_bi' | null
  const [callChoice, setCallChoice] = useState(null)
  const [callResultShown, setCallResultShown] = useState(false)

  // Stage 2 drag-drop
  const [placements, setPlacements] = useState({})
  const [draggingId, setDraggingId] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [shake, setShake] = useState(false)
  const [miniTimer, setMiniTimer] = useState(90)
  const [timerExpired, setTimerExpired] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  // Mini timer (only for stage 2)
  useEffect(() => {
    if (stage !== 2) return
    if (feedback?.type === 'correct') return
    if (miniTimer <= 0) {
      setTimerExpired(true)
      return
    }
    const t = setInterval(() => setMiniTimer(prev => prev - 1), 1000)
    return () => clearInterval(t)
  }, [stage, miniTimer, feedback])

  const handleCallChoice = (choice) => {
    setCallChoice(choice)
    if (choice.trustDelta !== 0) {
      dispatch({ type: 'UPDATE_TRUST', delta: choice.trustDelta })
    }
    audio.playPaperRustle()
    setActiveRight('call_result')
    setTimeout(() => {
      setCallResultShown(true)
      setStage(2)
      setActiveRight(null)
    }, 2000)
  }

  // Stage 2 drag-drop logic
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

  const placedItemStyle = (msg) => ({
    background: feedback?.type === 'correct' && placements[msg.id] === msg.correct ? '#001a0a' : '#111',
    border: `1px solid ${feedback?.type === 'correct' && placements[msg.id] === msg.correct ? '#00cc44' : feedback?.type === 'wrong' ? '#cc4444' : '#333'}`,
    borderRadius: '6px',
    padding: '6px 10px',
    fontFamily: FONT,
    fontSize: '0.72rem',
    color: '#d4c5a9',
    lineHeight: 1.4,
    display: 'flex',
    gap: '6px',
  })

  // ---------- Stage 1 render ----------
  if (stage === 1) {
    return (
      <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
        {/* Cork board */}
        <div style={{ flex: '0 0 60%', overflow: 'hidden' }}>
          <Stage1Board
            onCallClick={() => setActiveRight('call')}
            onPhongBiClick={() => setActiveRight('phong_bi')}
            activeRight={activeRight}
          />
        </div>

        {/* Right panel */}
        <div style={{
          flex: '0 0 40%',
          background: '#0a0a0a',
          borderLeft: '1px solid #333',
          overflow: 'hidden',
        }}>
          <AnimatePresence mode="wait">
            {activeRight === 'call' && !callChoice && (
              <motion.div
                key="call"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ height: '100%' }}
              >
                <CallOverlay onChoice={handleCallChoice} />
              </motion.div>
            )}
            {(activeRight === 'call_result' || callChoice) && !callResultShown && callChoice && (
              <motion.div
                key="call_result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ height: '100%' }}
              >
                <CallResult choice={callChoice} />
              </motion.div>
            )}
            {activeRight === 'phong_bi' && (
              <motion.div
                key="phong_bi"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ height: '100%', overflow: 'auto' }}
              >
                <PhongBiViewer />
              </motion.div>
            )}
            {!activeRight && !callChoice && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  color: '#888',
                  fontFamily: FONT,
                  textAlign: 'center',
                  padding: '24px',
                }}
              >
                <div style={{ fontSize: '2rem' }}>📁</div>
                <div>Click vào bằng chứng</div>
                <div>để xem chi tiết</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  // ---------- Stage 2 render ----------
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{
        padding: '6px 16px',
        background: '#0a0a0a',
        borderBottom: '1px solid #222',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ fontFamily: FONT, fontSize: '0.7rem', color: '#666' }}>
          Scroll điện thoại Minh — phân loại nhanh trước khi Thầy Thanh gọi lại...
        </div>
        {!feedback && <MiniTimer seconds={miniTimer} />}
        {timerExpired && !feedback && (
          <div style={{
            fontFamily: FONT,
            fontSize: '0.72rem',
            color: '#ff3333',
            border: '1px solid #ff3333',
            padding: '2px 10px',
            animation: 'blink 0.8s infinite',
          }}>
            📞 THẦY THANH ĐANG GỌI LẠI...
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
            <div style={{ flex: '0 0 42%' }}>
              <div style={{ color: '#666', fontFamily: FONT, fontSize: '0.7rem', marginBottom: '10px' }}>
                📨 TIN NHẮN ({unplaced.length} còn lại)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {unplaced.map(msg => (
                  <DraggableMessage key={msg.id} msg={msg} isDragging={draggingId === msg.id} />
                ))}
              </div>
            </div>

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
                  fontFamily: FONT,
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
                    fontFamily: FONT,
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
                fontFamily: FONT,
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
