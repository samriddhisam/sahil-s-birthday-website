'use client'

import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function DhyanalingaSection() {
  const [isMeditating, setIsMeditating] = useState(false)
  const [timeLeft, setTimeLeft] = useState(7 * 60) // 7 minutes in seconds
  const [imageError, setImageError] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const startMeditation = () => {
    try {
      setIsMeditating(true)
      setTimeLeft(7 * 60)
      
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      
      intervalRef.current = setInterval(() => {
        try {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
              }
              setIsMeditating(false)
              return 7 * 60
            }
            return prev - 1
          })
        } catch (error) {
          console.error('Error in meditation timer:', error)
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
          setIsMeditating(false)
        }
      }, 1000)
    } catch (error) {
      console.error('Error starting meditation:', error)
      setIsMeditating(false)
    }
  }

  useEffect(() => {
    // Cleanup interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const handleImageError = () => {
    try {
      setImageError(true)
    } catch (error) {
      console.error('Error handling image load:', error)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      {/* Golden aura background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-400/30 via-orange-400/30 to-amber-400/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Om Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-6xl mb-8 text-amber-400 drop-shadow-lg"
        >
          ॐ
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-6xl text-white mb-6 drop-shadow-lg"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Dhyanalinga
        </motion.h2>

        {/* Dhyanalinga with circular aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-96 h-96 mx-auto mb-8"
        >
          {/* Rotating golden rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1 + i * 0.1, 1.2 + i * 0.1, 1 + i * 0.1],
                opacity: [0.3, 0.6, 0.3],
                rotate: i % 2 === 0 ? [0, 360] : [360, 0],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 rounded-full border-4 border-pink-400"
              style={{
                margin: `${i * 20}px`,
              }}
            />
          ))}

          {/* Center Dhyanalinga Image */}
          <div className="relative w-full h-full bg-gradient-to-br from-indigo-900/50 via-slate-800/50 to-indigo-900/50 rounded-full flex items-center justify-center overflow-hidden border-4 border-amber-400/50 shadow-2xl">
            {!imageError ? (
              <img
                src="/static/images/dhyanalinga.jpg"
                alt="Dhyanalinga"
                className="w-full h-full object-cover rounded-full"
                onError={handleImageError}
                onLoad={() => console.log('Dhyanalinga image loaded successfully')}
              />
            ) : (
              <div className="text-9xl">🕉️</div>
            )}
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl text-white leading-relaxed italic max-w-3xl mx-auto mb-6 drop-shadow-lg">
            "A doorway to the divine. The Dhyanalinga is a powerful energy form — for those seeking inner silence and ultimate union."
          </p>
        </motion.div>

        {/* Sadhguru Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-indigo-900/80 backdrop-blur-md rounded-2xl p-8 mb-8 border-2 border-amber-400/50"
        >
          <p className="text-2xl text-white font-serif italic leading-relaxed drop-shadow-md">
            "Dhyanalinga does not ask anything from you. You don't even have to believe. Just sit here — it will do its work."
          </p>
          <p className="text-lg text-amber-400 mt-4 font-semibold">— Sadhguru</p>
        </motion.div>

        {/* Meditation Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="bg-indigo-900/80 backdrop-blur-md rounded-3xl p-8 border-2 border-amber-400/50"
        >
          <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">7-Minute Silence</h3>
          
          {isMeditating ? (
            <div className="space-y-6">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-6xl font-bold text-amber-400 drop-shadow-lg"
              >
                {formatTime(timeLeft)}
              </motion.div>
              <p className="text-lg text-gray-200 italic">In stillness, you dissolve...</p>
              
              {/* Breathing guide */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="w-24 h-24 mx-auto bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
              />
            </div>
          ) : (
            <button
              onClick={startMeditation}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full flex items-center space-x-3 shadow-lg transition-all mx-auto"
            >
              <Play className="w-6 h-6" />
              <span>Begin Silent Meditation</span>
            </button>
          )}
        </motion.div>

        {/* Decorative elements */}
        <div className="mt-12 flex justify-center space-x-6">
          {['🪷', '🕉️', '🪷'].map((symbol, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              className="text-4xl"
            >
              {symbol}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

