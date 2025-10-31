'use client'

/**
 * Floating Hearts Component
 * Creates ambient floating hearts and handles click interactions for easter eggs
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'

interface Heart {
  id: number
  left: number
  duration: number
  delay: number
  size: number
}

interface FloatingHeartsProps {
  count?: number
  enabled?: boolean
}

export default function FloatingHearts({ count = 15, enabled = true }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [collectedCount, setCollectedCount] = useState(0)

  useEffect(() => {
    if (!enabled) return

    // Generate random hearts
    const newHearts = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
      size: 20 + Math.random() * 20
    }))

    setHearts(newHearts)
  }, [count, enabled])

  const handleHeartClick = (id: number) => {
    // Remove clicked heart
    setHearts(prev => prev.filter(h => h.id !== id))
    
    // Update collected count
    const newCount = collectedCount + 1
    setCollectedCount(newCount)
    
    // Show toast
    toast('💖 +5 XP', {
      duration: 2000,
      position: 'bottom-right',
      style: {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        color: 'white',
        fontWeight: 'bold'
      }
    })

    // Check if collected 25 hearts
    if (newCount >= 25) {
      toast('🏆 Achievement: Heart Collector!', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '18px'
        }
      })
    }

    // Spawn a new heart to replace it
    setTimeout(() => {
      setHearts(prev => [...prev, {
        id: Date.now(),
        left: Math.random() * 100,
        duration: 15 + Math.random() * 10,
        delay: 0,
        size: 20 + Math.random() * 20
      }])
    }, 3000)
  }

  if (!enabled) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute floating-heart pointer-events-auto"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              bottom: '-50px'
            }}
            initial={{ y: 0, opacity: 0, scale: 0 }}
            animate={{
              y: -window.innerHeight - 100,
              opacity: [0, 1, 1, 0],
              scale: [0, 1, 1, 0.8],
              x: [0, Math.sin(heart.id) * 50, 0]
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              ease: 'linear',
              repeat: Infinity
            }}
            onClick={() => handleHeartClick(heart.id)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          >
            💖
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/**
 * Mission Hearts Spawner
 * Spawns 24 hearts when "Start Mission" button is clicked
 */
export function spawnMissionHearts() {
  const heartsContainer = document.createElement('div')
  heartsContainer.className = 'fixed inset-0 pointer-events-none z-50'
  document.body.appendChild(heartsContainer)

  for (let i = 0; i < 24; i++) {
    const heart = document.createElement('div')
    heart.className = 'absolute text-4xl'
    heart.innerHTML = '💖'
    heart.style.left = `${Math.random() * 100}%`
    heart.style.top = '50%'
    heart.style.transform = 'translate(-50%, -50%)'
    heartsContainer.appendChild(heart)

    const angle = (Math.PI * 2 * i) / 24
    const distance = 200 + Math.random() * 100
    const duration = 1000 + Math.random() * 500

    setTimeout(() => {
      heart.style.transition = `all ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1)`
      heart.style.left = `${50 + Math.cos(angle) * distance}px`
      heart.style.top = `${50 + Math.sin(angle) * distance}px`
      heart.style.opacity = '0'
      heart.style.transform = 'translate(-50%, -50%) scale(2)'
    }, 10)

    setTimeout(() => {
      heart.remove()
    }, duration + 100)
  }

  setTimeout(() => {
    heartsContainer.remove()
  }, 2000)
}

