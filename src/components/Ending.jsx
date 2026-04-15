import { motion } from 'framer-motion'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function Ending({ timeLeft, onReset }) {
  const elapsed = 900 - timeLeft
  const timeStr = formatTime(elapsed)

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
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: '#fff',
          color: '#000',
          maxWidth: '560px',
          width: '100%',
          padding: '40px',
          fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
          boxShadow: '0 0 60px rgba(204,0,0,0.3)',
          position: 'relative',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #000', paddingBottom: '16px' }}>
          <div style={{ fontSize: '0.9rem', letterSpacing: '0.2em', color: '#cc0000' }}>
            ╔═══════════════════════════════╗
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 'bold', marginTop: '8px' }}>
            PHÒNG ĐIỀU TRA — BÁO CÁO CUỐI
          </div>
          <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>
            MÃ VỤ ÁN: ÁSGTT-2024
          </div>
          <div style={{ fontSize: '0.9rem', letterSpacing: '0.2em', color: '#cc0000', marginTop: '8px' }}>
            ╚═══════════════════════════════╝
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '16px', letterSpacing: '0.1em' }}>
            KẾT LUẬN ĐIỀU TRA:
          </div>

          {[
            ['①', 'Nguồn gốc:', 'Tâm lý (sợ hãi, bất lực trước áp lực thi cử)'],
            ['②', 'Bản chất:', 'Mê tín dị đoan — không phải tín ngưỡng hợp pháp'],
            ['③', 'Pháp lý:', 'Vi phạm Luật TN 2016, dấu hiệu lừa đảo Điều 174 BLHS'],
            ['④', 'Xử lý:', 'Tư tưởng trước, pháp lý khi cần thiết'],
          ].map(([num, label, text]) => (
            <div key={num} style={{ marginBottom: '12px', paddingLeft: '8px' }}>
              <span style={{ color: '#cc0000', marginRight: '8px' }}>{num}</span>
              <span style={{ fontWeight: 'bold' }}>{label}</span>
              <div style={{ color: '#333', marginTop: '2px', paddingLeft: '24px', fontSize: '0.85rem', lineHeight: 1.6 }}>
                {text}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid #ccc',
          borderBottom: '1px solid #ccc',
          padding: '16px 0',
          marginBottom: '20px',
          fontStyle: 'italic',
          fontSize: '0.85rem',
          lineHeight: 1.8,
          color: '#444',
          textAlign: 'center',
        }}>
          "Quyền tự do tín ngưỡng là để<br />
          con người hướng thiện và an yên,<br />
          không phải tấm khiên che chắn<br />
          cho hành vi mê tín và trục lợi."
        </div>

        <div style={{ textAlign: 'center', marginBottom: '20px', fontSize: '0.85rem', color: '#666' }}>
          Thời gian hoàn thành: <span style={{ color: '#000', fontWeight: 'bold' }}>{timeStr}</span>
        </div>

        {/* Big stamp */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            display: 'inline-block',
            border: '4px solid #cc0000',
            color: '#cc0000',
            fontFamily: 'Impact, Arial Black, sans-serif',
            fontSize: '2rem',
            fontWeight: 900,
            letterSpacing: '0.1em',
            padding: '8px 24px',
            transform: 'rotate(-10deg)',
          }}>
            CASE CLOSED 🔴
          </div>
        </div>

        {/* Mini stamps row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}>
          {[
            { label: 'RESOLVED', color: '#00cc44' },
            { label: 'ANALYZED', color: '#0088ff' },
            { label: 'VERIFIED', color: '#ffaa00' },
            { label: 'CASE CLOSED', color: '#cc0000' },
          ].map(s => (
            <div
              key={s.label}
              style={{
                border: `2px solid ${s.color}`,
                color: s.color,
                fontSize: '0.6rem',
                fontFamily: 'Impact, sans-serif',
                padding: '2px 8px',
                letterSpacing: '0.1em',
              }}
            >
              {s.label} ✓
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onReset}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.9rem',
              color: '#cc0000',
              background: 'transparent',
              border: '1px solid #cc0000',
              padding: '10px 28px',
              cursor: 'pointer',
              letterSpacing: '0.1em',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.background = '#cc0000'
              e.target.style.color = '#fff'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent'
              e.target.style.color = '#cc0000'
            }}
          >
            [ ĐIỀU TRA LẠI ]
          </button>
        </div>
      </motion.div>
    </div>
  )
}
