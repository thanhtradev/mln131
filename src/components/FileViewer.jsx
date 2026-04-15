import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { PHASE1_CARDS, PHASE3_LAW_FILE, PHASE3_BLHS_FILE, PHASE3_SEARCH_FILE } from '../data/gameData.js'

const allFiles = [...PHASE1_CARDS, PHASE3_LAW_FILE, PHASE3_BLHS_FILE, PHASE3_SEARCH_FILE]

function DiaryContent({ content }) {
  return (
    <div>
      <div style={{ color: '#ffd700', marginBottom: '12px', borderBottom: '1px dashed #444', paddingBottom: '8px' }}>
        ── {content.title} ──
      </div>
      {content.entries.map((e, i) => (
        <div key={i} style={{ marginBottom: '10px', lineHeight: 1.8 }}>
          {e.date && <span style={{ color: '#ffaa00' }}>{e.date} </span>}
          <span style={{ color: '#d4c5a9' }}>{e.text}</span>
        </div>
      ))}
    </div>
  )
}

function ChatContent({ content }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {content.messages.map((msg, i) => {
        if (msg.isSystem) {
          return (
            <div key={i} style={{ textAlign: 'center', color: '#888', fontSize: '0.8rem', padding: '4px', borderTop: '1px dashed #333', borderBottom: '1px dashed #333' }}>
              {msg.text}
            </div>
          )
        }
        return (
          <div key={i} style={{ display: 'flex', flexDirection: msg.isTeacher ? 'row' : 'row-reverse', alignItems: 'flex-start', gap: '8px' }}>
            <div style={{ fontSize: '1.2rem', flexShrink: 0 }}>{msg.isTeacher ? '🔮' : '😰'}</div>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '2px', textAlign: msg.isTeacher ? 'left' : 'right' }}>
                {msg.sender}
              </div>
              <div style={{
                background: msg.isTeacher ? '#1a1a3e' : '#1a2a1a',
                border: `1px solid ${msg.isTeacher ? '#4444aa' : '#226622'}`,
                borderRadius: '8px',
                padding: '8px 12px',
                color: '#d4c5a9',
                maxWidth: '240px',
                lineHeight: 1.5,
              }}>
                {msg.text}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function BankContent({ content }) {
  return (
    <div>
      <div style={{ color: '#ffd700', marginBottom: '12px' }}>
        LỊCH SỬ GIAO DỊCH — {content.account}
      </div>
      <div style={{ borderTop: '1px solid #444', borderBottom: '1px solid #444', padding: '8px 0', marginBottom: '8px' }}>
        {content.transactions.map((t, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 90px', gap: '8px', marginBottom: '6px', alignItems: 'center' }}>
            <span style={{ color: '#888', fontSize: '0.8rem' }}>{t.date}</span>
            <span style={{ color: '#d4c5a9', fontSize: '0.85rem' }}>{t.note}</span>
            <span style={{ color: '#ff4444', fontWeight: 'bold', textAlign: 'right', fontSize: '0.85rem' }}>{t.amount}</span>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '2px solid #666', paddingTop: '8px', textAlign: 'right' }}>
        <span style={{ color: '#888', fontSize: '0.85rem' }}>TỔNG THIỆT HẠI: </span>
        <span style={{ color: '#ff2222', fontWeight: 'bold', fontSize: '1.1rem' }}>{content.total}</span>
      </div>
      {content.balance && (
        <div style={{ marginTop: '6px', textAlign: 'right', fontSize: '0.8rem', color: '#888' }}>
          {content.balance}
        </div>
      )}
    </div>
  )
}

function ProfileContent({ content }) {
  const fields = [
    ['Tên', content.name],
    ['Tuổi', content.age],
    ['Nghề nghiệp tự khai', content.declared],
    ['Thực tế', content.actual],
    ['Hoạt động', content.activity],
    ['Thu nhập ước tính', content.income],
    ['Trạng thái', content.status],
  ]
  return (
    <div>
      <div style={{ color: '#ff3333', marginBottom: '12px', textAlign: 'center', fontSize: '1rem', letterSpacing: '0.1em' }}>
        ── HỒ SƠ ĐỐI TƯỢNG ──
      </div>
      <div style={{ border: '1px solid #cc0000', padding: '12px', borderRadius: '4px' }}>
        {fields.map(([label, value]) => (
          <div key={label} style={{ marginBottom: '8px', borderBottom: '1px dashed #333', paddingBottom: '6px' }}>
            <span style={{ color: '#888', fontSize: '0.75rem', display: 'block' }}>{label}:</span>
            <span style={{ color: '#d4c5a9', fontSize: '0.9rem' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BrowserContent({ content }) {
  return (
    <div>
      {/* URL bar */}
      <div style={{
        background: '#1a1a1a',
        border: '1px solid #333',
        borderRadius: '20px',
        padding: '5px 14px',
        marginBottom: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span style={{ color: '#888', fontSize: '0.65rem' }}>🔒</span>
        <span style={{ color: '#888', fontSize: '0.72rem', letterSpacing: '0' }}>{content.url}</span>
      </div>

      <div style={{ color: '#666', fontSize: '0.68rem', marginBottom: '12px' }}>
        {content.summary}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {content.results.map((r, i) => (
          <div key={i} style={{ borderBottom: '1px solid #1a1a1a', paddingBottom: '12px' }}>
            <div style={{ color: '#6699ff', fontSize: '0.82rem', marginBottom: '4px', lineHeight: 1.4 }}>
              {r.title}
            </div>
            <div style={{ color: '#d4c5a9', fontSize: '0.72rem', lineHeight: 1.6, opacity: 0.8 }}>
              {r.snippet}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LawContent({ content }) {
  return (
    <div>
      <div style={{ color: '#ffd700', marginBottom: '12px', borderBottom: '1px dashed #444', paddingBottom: '8px', textAlign: 'center' }}>
        ── {content.title} ──
      </div>
      {content.articles.map((line, i) => (
        <div key={i} style={{ color: '#d4c5a9', lineHeight: 2, paddingLeft: line.startsWith('•') ? '16px' : '0' }}>
          {line}
        </div>
      ))}
    </div>
  )
}

function FileContent({ file }) {
  if (!file) return null
  switch (file.type) {
    case 'diary': return <DiaryContent content={file.content} />
    case 'chat': return <ChatContent content={file.content} />
    case 'bank': return <BankContent content={file.content} />
    case 'profile': return <ProfileContent content={file.content} />
    case 'law': return <LawContent content={file.content} />
    case 'browser': return <BrowserContent content={file.content} />
    default: return null
  }
}

export default function FileViewer({ activeFileId, onTypewriterPlay }) {
  const file = allFiles.find(f => f.id === activeFileId) ?? null

  useEffect(() => {
    if (file) onTypewriterPlay?.()
  }, [file?.id])

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '12px',
              color: '#888',
              fontFamily: "'IBM Plex Mono', monospace",
              textAlign: 'center',
              padding: '24px',
            }}
          >
            <div style={{ fontSize: '2rem' }}>📁</div>
            <div>Click vào mảnh bằng chứng</div>
            <div>để xem chi tiết</div>
          </motion.div>
        ) : (
          <motion.div
            key={file.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              flex: 1,
              overflow: 'auto',
              padding: '16px',
              fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
              fontSize: '0.85rem',
            }}
          >
            <div style={{
              color: '#888',
              fontSize: '0.75rem',
              marginBottom: '12px',
              borderBottom: '1px dashed #333',
              paddingBottom: '8px',
            }}>
              <div style={{ color: '#ff3333', letterSpacing: '0.2em' }}>── CLASSIFIED ──</div>
              <div>MÃ HỒ SƠ: {file.code}</div>
            </div>

            <FileContent file={file} />

            <div style={{
              color: '#888',
              fontSize: '0.75rem',
              marginTop: '16px',
              borderTop: '1px dashed #333',
              paddingTop: '8px',
              textAlign: 'center',
            }}>
              ── HẾT HỒ SƠ ──
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
