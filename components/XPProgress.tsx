'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Star, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

interface XPProgressProps {
  xp: number
  badges: string[]
  onLevelUp?: (level: number) => void
}


const levelThresholds = [
  { level: 0, xp: 0, title: 'Journey Begins' },
  { level: 1, xp: 100, title: 'Memory Keeper' },
  { level: 2, xp: 250, title: 'Dream Seeker' },
  { level: 3, xp: 500, title: 'Love Explorer' },
  { level: 4, xp: 750, title: 'Life Adventurer' },
  { level: 5, xp: 1000, title: 'Heart Guardian' },
]

const levelUpMessages = {
  1: {
    title: "Level 1 Unlocked! 🎉",
    message: "Dear Chottu, Mummy Papa loves you more than anything in the world. You are the apple of their eyes and they are super proud to see the person you are.",
    from: "Mummy & Papa ❤️"
  },
  2: {
    title: "Level 2 Unlocked! 🌟",
    message: "Dear Sahil, You are the warmest person I ever met. You are genuine, kind and listens to my stuff, which makes me feel loved. You are kindest and loveliest that the world will ever have.",
    from: "From Surbhi 💕"
  },
  3: {
    title: "Level 3 Unlocked! ✨",
    message: "Dear Sahil, You have explicit knowledge on various topics and we used to discuss all of it taking tea at 3 AM in cold winters of Jaipur. I miss those moment and a genuine friend as You.",
    from: "From Chirag ☕"
  },
  4: {
    title: "Level 4 Unlocked! 🎊",
    message: "Sahil mere bhai, from worst of moments to the happiest of ones, you are my constant.",
    from: "Your loving brother Nikhil 👨‍👦"
  },
  5: {
    title: "Level 5 Unlocked! 💖",
    message: "Dear lifeline, You were my yesterday, you are my today and you will be my future. From strangers to lovers to husband and wife, you are my wholesome. Even when all of these will get lost, I will accompany you eternally even after death.",
    from: "Your Samriddhi 💕"
  }
}

export default function XPProgress({ xp, badges, onLevelUp }: XPProgressProps) {
  const [showNewBadge, setShowNewBadge] = useState<string | null>(null)
  const [currentLevel, setCurrentLevel] = useState(0)
  const [showLevelUp, setShowLevelUp] = useState<number | null>(null)

  // Calculate current level
  const getCurrentLevel = () => {
    for (let i = levelThresholds.length - 1; i >= 0; i--) {
      if (xp >= levelThresholds[i].xp) {
        return levelThresholds[i]
      }
    }
    return levelThresholds[0]
  }

  const level = getCurrentLevel()
  const nextLevel = levelThresholds.find(l => l.level === level.level + 1)
  const progressToNext = nextLevel ? ((xp - level.xp) / (nextLevel.xp - level.xp)) * 100 : 100

  // Check for level up - ONLY when actually leveling up from exploring memories/dreams
  useEffect(() => {
    let timer: NodeJS.Timeout

    // Only show message when we actually level up (not on initial load)
    if (level.level > currentLevel && level.level >= 1 && level.level <= 5) {
      setCurrentLevel(level.level)
      
      // Show level up message for levels 1-5
      if (levelUpMessages[level.level as keyof typeof levelUpMessages]) {
        setShowLevelUp(level.level)
        onLevelUp?.(level.level)
        
        // Auto-hide after exactly 7 seconds
        timer = setTimeout(() => {
          setShowLevelUp(null)
        }, 7000)
      }
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [level.level, currentLevel, onLevelUp])

  // Show new badge animation
  const showBadgeAnimation = (badge: string) => {
    try {
      setShowNewBadge(badge)
      const timer = setTimeout(() => setShowNewBadge(null), 3000)
      return () => clearTimeout(timer)
    } catch (error) {
      console.error('Error showing badge animation:', error)
    }
  }

  return (
    <div className="fixed top-4 right-4 z-30 max-w-xs">
      {/* XP Progress Bar */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-3 shadow-lg mb-3 w-64"
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800">Level {level.level}</h3>
          <span className="text-sm text-gray-600">{xp} XP</span>
        </div>
        
        <div className="text-sm text-pink-600 font-semibold mb-2">
          {level.title}
        </div>
        
        {nextLevel && (
          <div className="mb-2">
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Progress to Level {nextLevel.level}</span>
              <span>{Math.round(progressToNext)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="xp-progress h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progressToNext, 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}
        
        {!nextLevel && (
          <div className="text-center text-pink-600 font-bold">
            <Sparkles className="w-5 h-5 inline mr-1" />
            MAX LEVEL ACHIEVED!
            <Sparkles className="w-5 h-5 inline ml-1" />
          </div>
        )}
      </motion.div>

      {/* New Badge Notification */}
      <AnimatePresence>
        {showNewBadge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-6 rounded-2xl shadow-2xl text-center min-w-64">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="text-4xl mb-2"
              >
                🏆
              </motion.div>
              <h3 className="text-xl font-bold mb-2">Badge Unlocked!</h3>
              <p className="text-lg">{showNewBadge}</p>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-2xl mt-2"
              >
                ✨
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Level Up Celebration */}
      <AnimatePresence>
        {showLevelUp && levelUpMessages[showLevelUp as keyof typeof levelUpMessages] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.3, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.3, y: -50 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              className="bg-gradient-to-br from-pink-100 to-purple-100 p-8 rounded-3xl shadow-2xl max-w-2xl w-full text-center relative overflow-hidden"
            >
              {/* Close button */}
              <button
                onClick={() => setShowLevelUp(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl font-bold z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-50 transition-all"
              >
                ×
              </button>

              {/* Celebration background elements */}
              <div className="absolute top-4 left-4 text-4xl animate-bounce">🎉</div>
              <div className="absolute top-12 right-12 text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
              <div className="absolute bottom-4 left-4 text-4xl animate-bounce" style={{ animationDelay: '1s' }}>🌟</div>
              <div className="absolute bottom-4 right-4 text-4xl animate-bounce" style={{ animationDelay: '1.5s' }}>💖</div>
              
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                🎊
              </motion.div>
              
              <h2 className="text-3xl font-bold text-pink-600 mb-4">
                {levelUpMessages[showLevelUp as keyof typeof levelUpMessages].title}
              </h2>
              
              <div className="bg-white bg-opacity-80 rounded-2xl p-6 mb-4">
                <p className="text-lg text-gray-800 leading-relaxed mb-4">
                  {levelUpMessages[showLevelUp as keyof typeof levelUpMessages].message}
                </p>
                <p className="text-pink-600 font-semibold text-lg">
                  {levelUpMessages[showLevelUp as keyof typeof levelUpMessages].from}
                </p>
              </div>
              
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-4xl"
              >
                💕
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
