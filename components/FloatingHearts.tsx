'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Heart {
  id: number
  x: number
  delay: number
  duration: number
  size: number
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const createHeart = (id: number): Heart => ({
      id,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 4,
      size: 15 + Math.random() * 10,
    })

    // Create initial hearts
    const initialHearts = Array.from({ length: 15 }, (_, i) => createHeart(i))
    setHearts(initialHearts)

    // Add new hearts periodically
    const interval = setInterval(() => {
      setHearts(prev => {
        const newHeart = createHeart(Date.now())
        return [...prev.slice(-20), newHeart] // Keep only last 20 hearts
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-400 opacity-60"
          style={{
            left: `${heart.x}%`,
            fontSize: `${heart.size}px`,
          }}
          initial={{ 
            y: '100vh',
            x: 0,
            rotate: 0,
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: '-100vh',
            x: [0, Math.random() * 50 - 25, 0],
            rotate: 360,
            opacity: [0, 0.8, 0.8, 0],
            scale: [0.5, 1, 1, 0.5]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: "easeInOut",
            times: [0, 0.1, 0.9, 1]
          }}
        >
          {Math.random() > 0.5 ? '💕' : '💖'}
        </motion.div>
      ))}
      
      {/* Additional floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 text-pink-300 text-3xl opacity-40"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ✨
      </motion.div>
      
      <motion.div
        className="absolute top-1/3 right-1/4 text-pink-300 text-2xl opacity-40"
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, -3, 3, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        💫
      </motion.div>
      
      <motion.div
        className="absolute bottom-1/3 left-1/3 text-pink-300 text-4xl opacity-40"
        animate={{ 
          y: [0, -25, 0],
          rotate: [0, 8, -8, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        🌟
      </motion.div>
      
      <motion.div
        className="absolute top-2/3 right-1/3 text-pink-300 text-2xl opacity-40"
        animate={{ 
          y: [0, -18, 0],
          rotate: [0, -6, 6, 0],
          scale: [1, 1.08, 1]
        }}
        transition={{ 
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      >
        💝
      </motion.div>
    </div>
  )
}
