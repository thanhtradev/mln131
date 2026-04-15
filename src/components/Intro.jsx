import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LINES = [
  'PHÒNG ĐIỀU TRA — MÃ VỤ ÁN: ÁSGTT-2024',
  '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
  '',
  'NẠN NHÂN: NGUYỄN VĂN MINH, 21 tuổi, sinh viên năm 3',
  "TÌNH TRẠNG: Bị lôi kéo vào nhóm tâm linh 'Ánh Sáng Tâm Linh'",
  'THIỆT HẠI: 3.200.000đ và tiếp tục tăng',
  '',
  'NHIỆM VỤ: Phân tích 4 hồ sơ bằng chứng.',
  'Xác định nguồn gốc, ranh giới pháp lý,',
  'và phương án giải cứu.',
  '',
  '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
]

const CHAR_DELAY = 30
const LINE_DELAY = 80

export default function Intro({ onStart }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [typingLine, setTypingLine] = useState(0)
  const [typingText, setTypingText] = useState('')
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (typingLine >= LINES.length) {
      setTimeout(() => setShowButton(true), 400)
      return
    }

    const line = LINES[typingLine]

    if (line === '') {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, ''])
        setTypingLine(prev => prev + 1)
        setTypingText('')
      }, LINE_DELAY)
      return
    }

    let charIdx = 0
    setTypingText('')

    const charTimer = setInterval(() => {
      charIdx++
      setTypingText(line.slice(0, charIdx))
      if (charIdx >= line.length) {
        clearInterval(charTimer)
        setTimeout(() => {
          setVisibleLines(prev => [...prev, line])
          setTypingLine(prev => prev + 1)
          setTypingText('')
        }, LINE_DELAY)
      }
    }, CHAR_DELAY)

    return () => clearInterval(charTimer)
  }, [typingLine])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
    }}>
      <div style={{
        fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
        color: '#ff3333',
        maxWidth: '600px',
        width: '90%',
        padding: '24px',
      }}>
        {visibleLines.map((line, i) => (
          <div key={i} style={{ lineHeight: 2, whiteSpace: 'pre' }}>
            {line}
          </div>
        ))}
        {typingLine < LINES.length && (
          <div style={{ lineHeight: 2, whiteSpace: 'pre' }}>
            {typingText}
            <span style={{ animation: 'blink 0.7s infinite' }}>█</span>
          </div>
        )}

        {showButton && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: '32px', textAlign: 'center' }}
          >
            <button
              onClick={onStart}
              style={{
                fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
                fontSize: '1rem',
                color: '#ff3333',
                background: 'transparent',
                border: '1px solid #ff3333',
                padding: '12px 32px',
                cursor: 'pointer',
                letterSpacing: '0.1em',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.background = '#ff3333'
                e.target.style.color = '#000'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'transparent'
                e.target.style.color = '#ff3333'
              }}
            >
              [ MỞ HỒ SƠ ĐIỀU TRA ]
            </button>
          </motion.div>
        )}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  )
}
