import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

const STAMP_CONFIG = {
  RESOLVED: { label: 'RESOLVED', color: '#00cc44' },
  ANALYZED: { label: 'ANALYZED', color: '#0088ff' },
  VERIFIED: { label: 'VERIFIED', color: '#ffaa00' },
  CASE_CLOSED: { label: 'CASE CLOSED', color: '#cc0000' },
}

export default function StampOverlay({ stamp, onDone }) {
  const config = stamp ? STAMP_CONFIG[stamp] : null

  useEffect(() => {
    if (!stamp) return
    const timer = setTimeout(onDone, 1800)
    return () => clearTimeout(timer)
  }, [stamp, onDone])

  return (
    <AnimatePresence>
      {stamp && config && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: [0, 1.3, 1.0], rotate: -15 }}
            transition={{ duration: 0.5, times: [0, 0.6, 1] }}
            style={{
              border: `6px solid ${config.color}`,
              color: config.color,
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: stamp === 'CASE_CLOSED' ? '3.5rem' : '3rem',
              fontWeight: 900,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '16px 32px',
              textShadow: `0 0 20px ${config.color}44`,
              boxShadow: `0 0 30px ${config.color}44`,
              background: 'rgba(0,0,0,0.7)',
            }}
          >
            {config.label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
