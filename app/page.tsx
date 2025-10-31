'use client'

import React, { useState, useEffect, useRef } from 'react'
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
import ErrorBoundary from '@/components/ErrorBoundary'

export default function Home() {
  const [currentSection, setCurrentSection] = useState('header')
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState<string[]>([])
  const [showSecretMessage, setShowSecretMessage] = useState(false)
  const secretTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // XP and badge system
  const unlockBadge = (badgeName: string) => {
    try {
      if (badgeName && typeof badgeName === 'string' && !badges.includes(badgeName)) {
        setBadges(prev => [...prev, badgeName])
        setXp(prev => prev + 50)
      }
    } catch (error) {
      console.error('Error unlocking badge:', error)
    }
  }

  const addXP = (points: number) => {
    try {
      if (typeof points === 'number' && points > 0) {
        setXp(prev => prev + points)
      }
    } catch (error) {
      console.error('Error adding XP:', error)
    }
  }

  const showSecret = () => {
    try {
      setShowSecretMessage(true)
      addXP(25)
      
      // Clear existing timeout
      if (secretTimeoutRef.current) {
        clearTimeout(secretTimeoutRef.current)
      }
      
      secretTimeoutRef.current = setTimeout(() => {
        setShowSecretMessage(false)
        secretTimeoutRef.current = null
      }, 3000)
    } catch (error) {
      console.error('Error showing secret message:', error)
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (secretTimeoutRef.current) {
        clearTimeout(secretTimeoutRef.current)
      }
    }
  }, [])

  const handleSectionChange = (section: string) => {
    try {
      setCurrentSection(section)
    } catch (error) {
      console.error('Error changing section:', error)
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Scroll Progress Indicator */}
      <ErrorBoundary>
        <ScrollProgress />
      </ErrorBoundary>
      
      {/* Floating Hearts Background */}
      <ErrorBoundary>
        <FloatingHearts />
      </ErrorBoundary>
      
      {/* Background Music */}
      <ErrorBoundary>
        <BackgroundMusic />
      </ErrorBoundary>
      
      {/* Header Section */}
      <ErrorBoundary fallback={<div className="min-h-screen flex items-center justify-center text-pink-600">Error loading header</div>}>
        <Header 
          onEnter={() => {
            try {
              setCurrentSection('galleries')
              unlockBadge('Memory Explorer')
            } catch (error) {
              console.error('Error entering galleries:', error)
            }
          }}
          onHeartClick={showSecret}
        />
      </ErrorBoundary>

      {/* Photo Galleries Section */}
      <AnimatePresence>
        {currentSection === 'galleries' && (
          <ErrorBoundary>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
            >
              <PhotoGalleries 
                onSectionComplete={(section) => {
                  try {
                    unlockBadge(`${section} Explorer`)
                    addXP(30)
                  } catch (error) {
                    console.error('Error completing section:', error)
                  }
                }}
              />
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>

      {/* Vision Board Section */}
      <AnimatePresence>
        {currentSection === 'vision' && (
          <ErrorBoundary>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              <VisionBoard 
                onDreamUnlock={(dream) => {
                  try {
                    unlockBadge(`${dream} Dreamer`)
                    addXP(40)
                  } catch (error) {
                    console.error('Error unlocking dream:', error)
                  }
                }}
              />
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>

      {/* Mood Galaxy Section */}
      <AnimatePresence>
        {currentSection === 'mood' && (
          <ErrorBoundary>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              <MoodGalaxy 
                onMoodChange={(mood) => {
                  try {
                    console.log(`Mood changed to: ${mood}`)
                    addXP(20)
                  } catch (error) {
                    console.error('Error changing mood:', error)
                  }
                }}
              />
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>

      {/* Chess Game Section */}
      <AnimatePresence>
        {currentSection === 'chess' && (
          <ErrorBoundary>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              <ChessGame 
                onWin={() => {
                  try {
                    unlockBadge('Chess Master')
                    addXP(100)
                  } catch (error) {
                    console.error('Error handling chess win:', error)
                  }
                }}
              />
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>

      {/* Devotional Experience Section */}
      <AnimatePresence>
        {currentSection === 'devotion' && (
          <ErrorBoundary>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              <DevotionalExperience />
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>

      {/* Message Console */}
      <ErrorBoundary>
        <MessageConsole />
      </ErrorBoundary>

      {/* XP Progress System */}
      <ErrorBoundary>
        <XPProgress xp={xp} badges={badges} onLevelUp={(level) => {
          try {
            console.log(`Level ${level} unlocked!`)
          } catch (error) {
            console.error('Error in level up:', error)
          }
        }} />
      </ErrorBoundary>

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

      {/* Enhanced Navigation - Center Bottom */}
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
            onClick={() => handleSectionChange('galleries')}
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
            onClick={() => handleSectionChange('vision')}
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
            onClick={() => handleSectionChange('mood')}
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
            onClick={() => handleSectionChange('chess')}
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
            onClick={() => handleSectionChange('devotion')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-semibold ${
              currentSection === 'devotion' 
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg' 
                : 'text-gray-600 hover:bg-orange-50'
            }`}
          >
            ॐ Sadhguru
          </motion.button>
        </div>
      </motion.nav>

      {/* Footer */}
      <ErrorBoundary>
        <Footer />
      </ErrorBoundary>
    </main>
  )
}
