'use client'

import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface HeaderProps {
  onEnter: () => void
  onHeartClick: () => void
}

export default function Header({ onEnter, onHeartClick }: HeaderProps) {
  const [isGlowing, setIsGlowing] = useState(false)

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-50 to-pink-100 opacity-60" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 text-pink-300 text-6xl animate-bounce-gentle">
        ✨
      </div>
      <div className="absolute top-32 right-16 text-pink-300 text-4xl animate-bounce-gentle" style={{ animationDelay: '1s' }}>
        💫
      </div>
      <div className="absolute bottom-32 left-20 text-pink-300 text-5xl animate-bounce-gentle" style={{ animationDelay: '2s' }}>
        🌟
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center z-10 max-w-4xl mx-auto"
      >
        {/* Welcome message */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-7xl md:text-9xl font-bold text-pink-600 mb-6 glow-text"
        >
          Happy 25th Birthday Sahil
        </motion.h1>

        {/* Heartfelt message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-2xl md:text-3xl text-gray-700 mb-12 leading-relaxed max-w-4xl mx-auto space-y-4"
        >
          <p className="font-elegant text-3xl md:text-4xl text-pink-600 mb-6">
            Welcome to your world, through my eyes.
          </p>
          <p className="text-3xl md:text-5xl">
            This isn't just a website — it's your story, woven with love, laughter, and light.
          </p>
          <p className="text-3xl md:text-5xl">
            From the moments that shaped you to the dreams that guide you, this space holds every shade of you — the boy who believes, the man who builds, and the soul who inspires.
          </p>
          <p className="font-elegant text-2xl text-pink-500">
            Take a breath, smile… and walk through your memories, your dreams, and everything that makes you beautifully Sahil.
          </p>
        </motion.div>

        {/* Glowing circular portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="relative mb-12"
        >
          <motion.div
            className={`w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto relative overflow-hidden ${
              isGlowing ? 'animate-glow' : ''
            }`}
            onMouseEnter={() => setIsGlowing(true)}
            onMouseLeave={() => setIsGlowing(false)}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Sahil's Profile Photo */}
            <img
              src="/static/images/WhatsApp Image 2025-10-29 at 09.01.28_d9a70c2b.jpg"
              alt="Sahil's Profile Photo"
              className="w-full h-full profile-photo"
              onError={(e) => {
                try {
                  // Fallback placeholder
                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="256" height="256"%3E%3Crect fill="%23fce7f3" width="256" height="256"/%3E%3Ctext fill="%23ec4899" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3E🎂%3C/text%3E%3C/svg%3E'
                } catch (error) {
                  console.error('Error handling profile image:', error)
                }
              }}
            />
            
            {/* Glowing ring */}
            <div className="absolute inset-0 rounded-full border-4 border-pink-300 opacity-60 animate-pulse" />
            <div className="absolute inset-2 rounded-full border-2 border-pink-400 opacity-40 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </motion.div>

          {/* Floating hearts around portrait */}
          <motion.div
            className="absolute -top-4 -right-4 text-pink-400 text-2xl"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            💕
          </motion.div>
          <motion.div
            className="absolute -bottom-4 -left-4 text-pink-400 text-2xl"
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            💖
          </motion.div>
        </motion.div>

        {/* Call to action button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mb-8 group"
        >
          <span className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 group-hover:animate-spin" />
            <span>Enter Your World</span>
            <Sparkles className="w-6 h-6 group-hover:animate-spin" />
          </span>
        </motion.button>

        {/* Secret heart for surprise */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="flex justify-center space-x-4"
        >
          <motion.button
            onClick={onHeartClick}
            className="secret-heart text-4xl"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            💝
          </motion.button>
        </motion.div>

        {/* Signature */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="text-lg text-gray-600 mt-8 font-elegant"
        >
          Created with ❤️ by Samriddhi
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-pink-400 text-2xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  )
}
