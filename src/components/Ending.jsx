import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FONT = "'IBM Plex Mono', 'Courier New', monospace"

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const STORY_LINES = [
  { delay: 500,  text: 'Bạn ngồi nói chuyện với Minh đến 2 giờ sáng.', color: '#d4c5a9', size: '1rem' },
  { delay: 2500, text: 'Minh không trả lời ngay.', color: '#888', size: '0.9rem' },
  { delay: 4200, text: 'Nhưng sáng hôm sau —', color: '#888', size: '0.9rem' },
  { delay: 5800, text: "em nhắn tin: 'Anh/chị ơi... em nghĩ lại rồi.'", color: '#ffd700', size: '1.15rem' },
]

export default function Ending({ timeLeft, onReset }) {
  const [visibleStory, setVisibleStory] = useState([])
  const [showDoc, setShowDoc] = useState(false)
  const elapsed = 900 - timeLeft

  useEffect(() => {
    const timers = STORY_LINES.map(line =>
      setTimeout(() => setVisibleStory(prev => [...prev, line]), line.delay)
    )
    const docTimer = setTimeout(() => setShowDoc(true), 7500)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(docTimer)
    }
  }, [])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#0d0d0d',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      overflow: 'auto',
      zIndex: 200,
    }}>
      {!showDoc ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          textAlign: 'center',
          maxWidth: '560px',
        }}>
          {visibleStory.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              style={{
                fontFamily: FONT,
                fontSize: line.size,
                color: line.color,
                lineHeight: 1.7,
              }}
            >
              {line.text}
            </motion.div>
          ))}
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            style={{
              background: '#fff',
              color: '#000',
              maxWidth: '560px',
              width: '100%',
              padding: '40px',
              fontFamily: FONT,
              boxShadow: '0 0 60px rgba(204,0,0,0.25)',
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #000', paddingBottom: '16px' }}>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#cc0000' }}>
                ╔═══════════════════════════════╗
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 'bold', marginTop: '6px' }}>
                BÁO CÁO ĐIỀU TRA — KHÉP HỒ SƠ
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                MÃ VỤ ÁN: ÁSGTT-2024
              </div>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: '#cc0000', marginTop: '6px' }}>
                ╚═══════════════════════════════╝
              </div>
            </div>

            {/* Findings */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '14px', letterSpacing: '0.08em' }}>
                KẾT LUẬN:
              </div>
              {[
                ['①', 'Nguồn gốc:', 'Tâm lý — lo âu, bất lực trước áp lực thi cử'],
                ['②', 'Bản chất:', 'Mê tín dị đoan, không phải tín ngưỡng hợp pháp'],
                ['③', 'Pháp lý:', 'Vi phạm Luật TN 2016, dấu hiệu lừa đảo Điều 174 BLHS'],
                ['④', 'Xử lý:', 'Tư tưởng trước, pháp lý khi cần thiết'],
              ].map(([num, label, text]) => (
                <div key={num} style={{ marginBottom: '10px', paddingLeft: '8px' }}>
                  <span style={{ color: '#cc0000', marginRight: '8px' }}>{num}</span>
                  <span style={{ fontWeight: 'bold', fontSize: '0.82rem' }}>{label}</span>
                  <div style={{ color: '#444', marginTop: '2px', paddingLeft: '24px', fontSize: '0.8rem', lineHeight: 1.6 }}>
                    {text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div style={{
              borderTop: '1px solid #ccc',
              borderBottom: '1px solid #ccc',
              padding: '14px 0',
              marginBottom: '18px',
              fontStyle: 'italic',
              fontSize: '0.8rem',
              lineHeight: 1.9,
              color: '#555',
              textAlign: 'center',
            }}>
              "Quyền tự do tín ngưỡng là để<br />
              con người hướng thiện và an yên,<br />
              không phải tấm khiên che chắn<br />
              cho hành vi mê tín và trục lợi."
            </div>

            {/* Time */}
            <div style={{ textAlign: 'center', marginBottom: '18px', fontSize: '0.8rem', color: '#666' }}>
              Thời gian: <span style={{ color: '#000', fontWeight: 'bold' }}>{formatTime(elapsed)}</span>
            </div>

            {/* Big stamp */}
            <div style={{ textAlign: 'center', marginBottom: '22px' }}>
              <div style={{
                display: 'inline-block',
                border: '5px solid #cc0000',
                color: '#cc0000',
                fontFamily: 'Impact, Arial Black, sans-serif',
                fontSize: '2rem',
                fontWeight: 900,
                padding: '8px 24px',
                transform: 'rotate(-10deg)',
                letterSpacing: '0.08em',
              }}>
                CASE CLOSED 🔴
              </div>
            </div>

            {/* Mini stamps */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {[
                { label: 'ĐÃ HIỂU', color: '#00cc44' },
                { label: 'BẪY LỘ', color: '#ff6600' },
                { label: 'BIẾT LUẬT', color: '#ffaa00' },
                { label: 'CASE CLOSED', color: '#cc0000' },
              ].map(s => (
                <div key={s.label} style={{
                  border: `2px solid ${s.color}`,
                  color: s.color,
                  fontSize: '0.58rem',
                  fontFamily: 'Impact, sans-serif',
                  padding: '2px 8px',
                  letterSpacing: '0.08em',
                }}>
                  {s.label} ✓
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                onClick={onReset}
                style={{
                  fontFamily: FONT,
                  fontSize: '0.88rem',
                  color: '#cc0000',
                  background: 'transparent',
                  border: '1px solid #cc0000',
                  padding: '10px 28px',
                  cursor: 'pointer',
                  letterSpacing: '0.08em',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#cc0000'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#cc0000' }}
              >
                [ ĐIỀU TRA LẠI ]
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
