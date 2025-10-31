'use client'

import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function DeviSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [imageError, setImageError] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    try {
      // Initialize YouTube iframe API if needed
      if (typeof window !== 'undefined') {
        // Check if script already exists
        const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]')
        if (!existingScript && iframeRef.current) {
          const tag = document.createElement('script')
          tag.src = 'https://www.youtube.com/iframe_api'
          const firstScriptTag = document.getElementsByTagName('script')[0]
          if (firstScriptTag?.parentNode) {
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
          }
        }
      }
    } catch (error) {
      console.error('Error initializing YouTube API:', error)
    }
  }, [])

  const toggleAudio = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        const command = isPlaying ? 'pauseVideo' : 'playVideo'
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: command,
            args: ''
          }),
          '*'
        )
        setIsPlaying(!isPlaying)
      }
    } catch (error) {
      console.error('Error toggling audio:', error)
    }
  }

  const handleImageError = () => {
    try {
      setImageError(true)
    } catch (error) {
      console.error('Error handling image load:', error)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      {/* Background flame glow effect - Softer */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full blur-3xl"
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
          Linga Bhairavi
        </motion.h2>

        {/* Devi Image with Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-80 h-80 mx-auto mb-8"
        >
          {/* Glowing aura */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.4, 0.25],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-to-r from-amber-400/30 via-orange-400/30 to-amber-400/30 rounded-full blur-2xl"
          />
          
          {/* Devi Image */}
          <div className="relative w-full h-full bg-gradient-to-br from-indigo-900/50 via-slate-800/50 to-indigo-900/50 rounded-full flex items-center justify-center overflow-hidden border-4 border-amber-400/50 shadow-2xl">
            {!imageError ? (
              <img
                src="/static/images/devi.jpg"
                alt="Linga Bhairavi"
                className="w-full h-full object-cover rounded-full"
                onError={handleImageError}
                onLoad={() => console.log('Devi image loaded successfully')}
              />
            ) : (
              <span className="text-8xl">🔥</span>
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
            "Linga Bhairavi — the fierce yet compassionate feminine. A consecrated form of Devi radiating energy, grace, and protection."
          </p>
        </motion.div>

        {/* Sadhguru Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-indigo-900/80 backdrop-blur-md rounded-2xl p-8 mb-8 border-2 border-amber-400/50 shadow-lg"
        >
          <p className="text-2xl text-white font-serif italic leading-relaxed drop-shadow-md">
            "Devi is the basis of all life. If you do not access the feminine, you will remain incomplete."
          </p>
          <p className="text-lg text-amber-400 mt-4 font-semibold">— Sadhguru</p>
        </motion.div>

        {/* Audio Player - Isha Sound */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="flex flex-col items-center space-y-4"
        >
          <button
            onClick={toggleAudio}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full flex items-center space-x-3 shadow-lg transition-all"
          >
            {isPlaying ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            <span>{isPlaying ? 'Pause' : 'Play'} Bhairavi Arati</span>
          </button>

          {/* YouTube Embed for Linga Bhairavi Arati */}
          <div className="hidden">
            <iframe
              ref={iframeRef}
              width="0"
              height="0"
              src="https://www.youtube.com/embed/kpqEND4aFR4?enablejsapi=1&autoplay=0&loop=1&playlist=kpqEND4aFR4&controls=0&showinfo=0&rel=0&modestbranding=1"
              title="Linga Bhairavi Arati"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p className="text-sm text-gray-200 italic">Sacred chant in devotion to Devi</p>
          <p className="text-xs text-gray-300">Linga Bhairavi Arati - Isha Foundation</p>
        </motion.div>

        {/* Decorative flame icons */}
        <div className="mt-12 flex justify-center space-x-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="text-3xl"
            >
              🪔
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

