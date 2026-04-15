import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

const STAMP_CONFIG = {
  DA_HIEU: { label: 'ĐÃ HIỂU', color: '#00cc44' },
  BAY_DA_LO: { label: 'BẪY ĐÃ LỘ', color: '#ff6600' },
  DA_HIEU_LUAT: { label: 'ĐÃ HIỂU LUẬT', color: '#ffaa00' },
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
            background: 'rgba(0,0,0,0.55)',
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
              fontSize: stamp === 'CASE_CLOSED' ? '3.2rem' : '2.8rem',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '16px 36px',
              textShadow: `0 0 20px ${config.color}55`,
              boxShadow: `0 0 40px ${config.color}44`,
              background: 'rgba(0,0,0,0.8)',
            }}
          >
            {config.label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
