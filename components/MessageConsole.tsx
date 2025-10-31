'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const loveMessages = [
  "You've been the best version of Sahil for 25 years.",
  "Patch Notes: Bug fixes include loneliness. Performance improved after finding you.",
  "Collect memories, unlock dreams — the universe is cheering for you.",
  "Every day with you is a new adventure waiting to unfold.",
  "Your smile has the power to light up the darkest days.",
  "In the game of life, you're the ultimate treasure.",
  "System Update: Love level increased by 1000%.",
  "You make ordinary moments feel like magic.",
  "Your heart is the most beautiful place I've ever been.",
  "Life's greatest achievement: finding someone like you.",
  "You're not just my boyfriend, you're my favorite person.",
  "Every memory with you is a masterpiece.",
  "You make 25 years look absolutely incredible.",
  "The best is yet to come, and I can't wait to see it with you.",
  "You're proof that dreams really do come true."
]

export default function MessageConsole() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    try {
      let typingTimer: NodeJS.Timeout | null = null
      
      const interval = setInterval(() => {
        try {
          setIsTyping(true)
          typingTimer = setTimeout(() => {
            try {
              setCurrentMessageIndex((prev) => (prev + 1) % loveMessages.length)
              setIsTyping(false)
            } catch (error) {
              console.error('Error updating message index:', error)
            }
          }, 2000)
        } catch (error) {
          console.error('Error in message interval:', error)
        }
      }, 5000)

      return () => {
        try {
          clearInterval(interval)
          if (typingTimer) clearTimeout(typingTimer)
        } catch (error) {
          console.error('Error clearing timers:', error)
        }
      }
    } catch (error) {
      console.error('Error setting up message console:', error)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed bottom-36 right-4 z-40 max-w-sm"
    >
      <div className="console-message bg-black bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-2xl border-l-4 border-green-400">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <span className="text-green-400 text-sm font-mono ml-2">Love Console v25.0</span>
        </div>
        
        <div className="h-16 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMessageIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="text-green-400 text-sm font-mono leading-relaxed"
            >
              {isTyping ? (
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  Typing...
                </motion.span>
              ) : (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {loveMessages[currentMessageIndex]}
                </motion.span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex items-center space-x-1 text-green-400 text-xs">
          <span>Status:</span>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Online
          </motion.span>
          <span className="ml-2">❤️</span>
        </div>
      </div>
    </motion.div>
  )
}
