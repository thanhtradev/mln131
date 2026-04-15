import { motion } from 'framer-motion'
import { PHASE1_CARDS, PHASE3_LAW_FILE } from '../data/gameData.js'

const allCards = [...PHASE1_CARDS, PHASE3_LAW_FILE]

// Estimate card center position as % of cork board
function getCardCenter(cardId) {
  const card = allCards.find(c => c.id === cardId)
  if (!card) return { x: 50, y: 50 }
  const left = parseFloat(card.position.left) + 5.5
  const top = parseFloat(card.position.top) + 8
  return { x: left, y: top }
}

export default function ConnectionLine({ connections }) {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 20,
      }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {connections.map((conn, i) => {
        const from = getCardCenter(conn.from)
        const to = getCardCenter(conn.to)
        const midX = (from.x + to.x) / 2
        const midY = (from.y + to.y) / 2 - 8

        const path = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`

        return (
          <g key={i}>
            <motion.circle
              cx={from.x}
              cy={from.y}
              r="0.8"
              fill="#cc0000"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.1 }}
            />
            <motion.path
              d={path}
              stroke="#cc0000"
              strokeWidth="0.4"
              fill="none"
              opacity={0.8}
              strokeDasharray="1 0"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
            <motion.circle
              cx={to.x}
              cy={to.y}
              r="0.8"
              fill="#cc0000"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.8 }}
            />
          </g>
        )
      })}
    </svg>
  )
}
