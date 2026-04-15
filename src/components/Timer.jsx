import { useState } from 'react'

export default function Timer({ timeLeft, onToggleMute, isMuted }) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  const isLow = timeLeft < 120

  return (
    <div className="flex items-center gap-3">
      <span
        style={{
          fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
          fontSize: '1.1rem',
          color: isLow ? '#ff3333' : '#00cc44',
          letterSpacing: '0.1em',
          animation: isLow ? 'pulse 1s infinite' : 'none',
        }}
      >
        ⏱ {formatted}
      </span>
      <button
        onClick={onToggleMute}
        style={{
          background: 'none',
          border: '1px solid #444',
          borderRadius: '4px',
          color: '#888',
          cursor: 'pointer',
          padding: '2px 8px',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '0.85rem',
        }}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}
