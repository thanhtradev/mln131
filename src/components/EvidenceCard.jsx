import { motion } from 'framer-motion'

export default function EvidenceCard({ card, isLocked, isActive, isResolved, onClick }) {
  const rotation = card.rotation || 0

  return (
    <motion.div
      onClick={isLocked ? undefined : onClick}
      whileHover={isLocked ? {} : { scale: 1.07, zIndex: 50 }}
      style={{
        position: 'absolute',
        top: card.position.top,
        left: card.position.left,
        width: '110px',
        background: '#f5e6c8',
        border: '1px solid #d4b896',
        boxShadow: isActive
          ? '2px 4px 16px rgba(0,0,0,0.7), 0 0 0 2px #ffd700'
          : '2px 4px 8px rgba(0,0,0,0.5)',
        transform: `rotate(${rotation}deg)`,
        cursor: isLocked ? 'not-allowed' : 'pointer',
        opacity: isLocked ? 0.4 : 1,
        filter: isLocked ? 'grayscale(1)' : 'none',
        userSelect: 'none',
        zIndex: isActive ? 40 : 10,
        borderRadius: '2px',
        transition: 'opacity 0.3s, filter 0.3s',
      }}
    >
      {/* Pin */}
      <div style={{
        position: 'absolute',
        top: '-10px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: isActive ? '#ffd700' : '#cc0000',
        boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
        zIndex: 5,
      }} />

      <div style={{ padding: '12px 8px 10px', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '6px' }}>{card.icon}</div>
        <div style={{
          fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
          fontSize: '0.65rem',
          color: '#2a1a00',
          fontWeight: 'bold',
          letterSpacing: '0.05em',
          lineHeight: 1.3,
        }}>
          {card.label}
        </div>
        {card.code && (
          <div style={{
            fontSize: '0.55rem',
            color: '#8a6a30',
            marginTop: '4px',
          }}>
            [{card.code}]
          </div>
        )}
      </div>

      {/* Resolved mini stamp */}
      {isResolved && (
        <div style={{
          position: 'absolute',
          bottom: '4px',
          right: '4px',
          fontSize: '0.5rem',
          color: '#00cc44',
          border: '1px solid #00cc44',
          padding: '1px 3px',
          transform: 'rotate(-10deg)',
          fontFamily: 'Impact, sans-serif',
          letterSpacing: '0.05em',
        }}>
          ✓
        </div>
      )}
    </motion.div>
  )
}
