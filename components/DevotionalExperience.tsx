'use client'

import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import DeviSection from './devotional/DeviSection'
import DhyanalingaSection from './devotional/DhyanalingaSection'
import SadhguruSection from './devotional/SadhguruSection'
import NamaskaramAnimation from './devotional/NamaskaramAnimation'
import ErrorBoundary from './ErrorBoundary'

export default function DevotionalExperience() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const backgroundAudioRef = useRef<HTMLAudioElement>(null)

  const toggleBackgroundMusic = () => {
    try {
      if (backgroundAudioRef.current) {
        if (isMusicPlaying) {
          backgroundAudioRef.current.pause()
        } else {
          backgroundAudioRef.current.play().catch((error) => {
            console.error('Error playing audio:', error)
          })
        }
        setIsMusicPlaying(!isMusicPlaying)
      }
    } catch (error) {
      console.error('Error toggling background music:', error)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Blurred Background Image - Adiyogi inspired */}
      <div className="fixed inset-0 -z-20">
        {/* Fallback gradient - primary background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-800 to-indigo-900" />
        {/* Optional background image overlay - commented out to prevent loading errors */}
        {/* <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1519548184860-4f8441bf8c5b?w=1920&q=80)',
            filter: 'blur(8px) brightness(0.7)',
            transform: 'scale(1.1)',
          }}
        /> */}
      </div>

      {/* Deep indigo/navy blue overlay with gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/80 via-slate-800/70 to-indigo-900/80 -z-10" />
      
      {/* Warm Golden-orange floating lights (like temple lights) */}
      <div className="fixed inset-0 -z-5 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full blur-sm opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: 'radial-gradient(circle, #f97316, #ea580c)',
            }}
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5, 1],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Background Music Control */}
      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={toggleBackgroundMusic}
        className="fixed top-24 right-4 z-40 bg-amber-500/30 backdrop-blur-md text-white p-4 rounded-full shadow-lg hover:bg-amber-500/50 transition-all border border-amber-400/50"
      >
        {isMusicPlaying ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
      </motion.button>

      {/* Background ambient music */}
      <audio ref={backgroundAudioRef} loop>
        <source src="https://www.youtube.com/watch?v=shambho-meditation" type="audio/mpeg" />
      </audio>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 relative">
        {/* Soft glow effect - Warm colors */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-amber-400/30 via-orange-400/30 to-amber-400/30 rounded-full blur-3xl"
        />

        <div className="relative z-10 text-center">
          {/* Om Symbol */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-9xl mb-8 text-amber-400 drop-shadow-lg"
          >
            ॐ
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-serif text-6xl md:text-8xl text-white mb-6 drop-shadow-lg"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            In the Grace of the Divine
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-2xl md:text-3xl text-gray-100 max-w-4xl mx-auto leading-relaxed mb-12 drop-shadow-md"
          >
            Experience the stillness of Dhyanalinga, the energy of Devi, and the wisdom of Sadhguru
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '12rem' }}
            transition={{ delay: 1.5, duration: 1 }}
            className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-12"
          />

          {/* Floating diyas */}
          <div className="flex justify-center space-x-8 mb-8">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -15, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="text-5xl"
              >
                🪔
              </motion.div>
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-amber-200 opacity-80 text-sm"
          >
            ↓ Scroll to begin your journey ↓
          </motion.div>
        </div>
      </section>

      {/* Divider with Om */}
      <div className="relative py-12">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-900/80 backdrop-blur-md px-8 py-4 rounded-full shadow-lg border-2 border-amber-400/50">
          <span className="text-4xl text-amber-400">ॐ</span>
        </div>
      </div>

      {/* Bhairavi Devi Section */}
      <ErrorBoundary>
        <DeviSection />
      </ErrorBoundary>

      {/* Divider */}
      <div className="relative py-12">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-900/80 backdrop-blur-md px-8 py-4 rounded-full shadow-lg border-2 border-amber-400/50">
          <span className="text-4xl text-amber-400">ॐ</span>
        </div>
      </div>

      {/* Dhyanalinga Section */}
      <ErrorBoundary>
        <DhyanalingaSection />
      </ErrorBoundary>

      {/* Divider */}
      <div className="relative py-12">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-4 rounded-full shadow-lg border-2 border-pink-300">
          <span className="text-4xl text-pink-600">ॐ</span>
        </div>
      </div>

      {/* Sadhguru Section */}
      <ErrorBoundary>
        <SadhguruSection />
      </ErrorBoundary>

      {/* Divider */}
      <div className="relative py-12">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-900/80 backdrop-blur-md px-8 py-4 rounded-full shadow-lg border-2 border-amber-400/50">
          <span className="text-4xl text-amber-400">ॐ</span>
        </div>
      </div>

      {/* Namaskaram Interactive Section */}
      <ErrorBoundary>
        <NamaskaramAnimation />
      </ErrorBoundary>

      {/* Footer Section */}
      <footer className="py-20 px-4 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-4xl md:text-5xl font-serif text-white italic mb-8 drop-shadow-lg">
            "In Stillness, Everything Blossoms"
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            {['🪷', '🕉️', '🪔', '🙏', '✨'].map((symbol, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="text-4xl"
              >
                {symbol}
              </motion.div>
            ))}
          </div>

          <p className="text-lg text-gray-200 mb-4">
            With deepest gratitude to Sadhguru and the Isha Foundation
          </p>
          
          <a
            href="https://isha.sadhguru.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline transition-colors text-sm font-semibold"
          >
            isha.sadhguru.org
          </a>

          <div className="mt-12 text-2xl text-amber-400">
            ॐ शान्तिः शान्तिः शान्तिः
          </div>
          <p className="text-sm text-gray-300 mt-2 italic">
            (Om, Peace, Peace, Peace)
          </p>
        </motion.div>
      </footer>
    </div>
  )
}

