'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import PhotoGalleries from '@/components/PhotoGalleries'
import VisionBoard from '@/components/VisionBoard'
import MessageConsole from '@/components/MessageConsole'
import XPProgress from '@/components/XPProgress'
import FloatingHearts from '@/components/FloatingHearts'
import BackgroundMusic from '@/components/BackgroundMusic'
import MoodGalaxy from '@/components/MoodGalaxy'
import ChessGame from '@/components/ChessGame'
import DevotionalExperience from '@/components/DevotionalExperience'
import ScrollProgress from '@/components/ScrollProgress'
import Footer from '@/components/Footer'

export default function Home() {
  const [currentSection, setCurrentSection] = useState('header')
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState<string[]>([])
  const [showSecretMessage, setShowSecretMessage] = useState(false)

  // XP and badge system
  const unlockBadge = (badgeName: string) => {
    if (!badges.includes(badgeName)) {
      setBadges(prev => [...prev, badgeName])
      setXp(prev => prev + 50)
    }
  }

  const addXP = (points: number) => {
    setXp(prev => prev + points)
  }

  const showSecret = () => {
    setShowSecretMessage(true)
    addXP(25)
    setTimeout(() => setShowSecretMessage(false), 3000)
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />
      
      {/* Floating Hearts Background */}
      <FloatingHearts />
      
      {/* Background Music */}
      <BackgroundMusic />
      
      {/* Header Section */}
      <Header 
        onEnter={() => {
          setCurrentSection('galleries')
          unlockBadge('Memory Explorer')
        }}
        onHeartClick={showSecret}
      />

      {/* Photo Galleries Section */}
      <AnimatePresence>
        {currentSection === 'galleries' && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            <PhotoGalleries 
              onSectionComplete={(section) => {
                unlockBadge(`${section} Explorer`)
                addXP(30)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vision Board Section */}
      <AnimatePresence>
        {currentSection === 'vision' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <VisionBoard 
              onDreamUnlock={(dream) => {
                unlockBadge(`${dream} Dreamer`)
                addXP(40)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mood Galaxy Section */}
      <AnimatePresence>
        {currentSection === 'mood' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <MoodGalaxy 
              onMoodChange={(mood) => {
                console.log(`Mood changed to: ${mood}`)
                addXP(20)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chess Game Section */}
      <AnimatePresence>
        {currentSection === 'chess' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <ChessGame 
              onWin={() => {
                unlockBadge('Chess Master')
                addXP(100)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Devotional Experience Section */}
      <AnimatePresence>
        {currentSection === 'devotion' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <DevotionalExperience />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Console */}
      <MessageConsole />

      {/* XP Progress System */}
      <XPProgress xp={xp} badges={badges} onLevelUp={(level) => {
        console.log(`Level ${level} unlocked!`)
      }} />

      {/* Secret Message Modal */}
      <AnimatePresence>
        {showSecretMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md mx-4 text-center"
            >
              <h3 className="text-2xl font-bold text-pink-600 mb-4">
                💕 Secret Love Note 💕
              </h3>
              <p className="text-gray-700 text-lg">
                "Every moment with you feels like a dream come true. 
                You make my world brighter just by being in it. 
                Happy 25th, my love! ❤️"
              </p>
              <p className="text-sm text-gray-500 mt-4">- Samriddhi</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Navigation */}
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40"
      >
        <div className="flex space-x-2 bg-white bg-opacity-95 backdrop-blur-md rounded-full px-6 py-3 shadow-2xl border border-pink-200">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('galleries')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'galleries' 
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-pink-50'
            }`}
          >
            📸 Memories
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('vision')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'vision' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-purple-50'
            }`}
          >
            💭 Dreams
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('mood')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'mood' 
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-indigo-50'
            }`}
          >
            🌌 Mood Galaxy
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('chess')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'chess' 
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-amber-50'
            }`}
          >
            ♔ Chess
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('devotion')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'devotion' 
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-orange-50'
            }`}
          >
            ॐ Devotion
          </motion.button>
        </div>
      </motion.nav>

      {/* Footer */}
      <Footer />
    </main>
  )
}
