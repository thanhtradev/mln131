import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LINES = [
  '12:47 SA.',
  '',
  'Em trai bạn — Minh, 21 tuổi —',
  'vừa chuyển 3.200.000đ cho một người lạ trên mạng.',
  '',
  "Em nói đó là 'tín ngưỡng truyền thống'.",
  'Em nói không ai có quyền can thiệp.',
  '',
  '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
  '',
  'Bạn có đến gặp em không?',
]

const CHAR_DELAY = 28
const LINE_PAUSE = 60

export default function Intro({ onStart }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [typingLine, setTypingLine] = useState(0)
  const [typingText, setTypingText] = useState('')
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (typingLine >= LINES.length) {
      setTimeout(() => setShowButton(true), 500)
      return
    }

    const line = LINES[typingLine]

    if (line === '') {
      const t = setTimeout(() => {
        setVisibleLines(prev => [...prev, ''])
        setTypingLine(prev => prev + 1)
        setTypingText('')
      }, LINE_PAUSE)
      return () => clearTimeout(t)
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
        }, LINE_PAUSE)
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
        maxWidth: '560px',
        width: '90%',
        padding: '24px',
      }}>
        {visibleLines.map((line, i) => (
          <div key={i} style={{ lineHeight: 2.2, whiteSpace: 'pre' }}>
            {line}
          </div>
        ))}

        {typingLine < LINES.length && (
          <div style={{ lineHeight: 2.2, whiteSpace: 'pre' }}>
            {typingText}
            <span style={{ animation: 'blink 0.7s infinite' }}>█</span>
          </div>
        )}

        {showButton && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ marginTop: '40px', textAlign: 'center' }}
          >
            <button
              onClick={onStart}
              style={{
                fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
                fontSize: '1rem',
                color: '#ff3333',
                background: 'transparent',
                border: '1px solid #ff3333',
                padding: '14px 36px',
                cursor: 'pointer',
                letterSpacing: '0.08em',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ff3333'
                e.currentTarget.style.color = '#000'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#ff3333'
              }}
            >
              [ CÓ — ĐI VÀO PHÒNG MINH ]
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
