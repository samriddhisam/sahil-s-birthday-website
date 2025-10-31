'use client'

/**
 * Message Console Component
 * Displays rotating love messages with typewriter effect
 */

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '@/lib/config'
import { Heart } from 'lucide-react'

export default function MessageConsole() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  const messages = siteConfig.messages
  const currentMessage = messages[currentMessageIndex]

  useEffect(() => {
    if (isTyping) {
      // Typing animation
      if (displayedText.length < currentMessage.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentMessage.slice(0, displayedText.length + 1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        // Message fully typed, wait before moving to next
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 3000)
        return () => clearTimeout(timeout)
      }
    } else {
      // Clear and move to next message
      const timeout = setTimeout(() => {
        setDisplayedText('')
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length)
        setIsTyping(true)
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [displayedText, isTyping, currentMessage, messages.length])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-isha max-w-3xl mx-auto my-12"
    >
      <div className="flex items-start space-x-4">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
        </motion.div>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Message from the Heart</h3>
          <p className="text-xl text-gray-700 min-h-[60px]">
            {displayedText}
            {isTyping && (
              <motion.span
                className="inline-block w-0.5 h-6 bg-pink-500 ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </p>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center space-x-2 mt-6">
        {messages.map((_, i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentMessageIndex
                ? 'bg-pink-500 w-6'
                : 'bg-gray-300'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

