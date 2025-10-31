'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

export default function NamaskaramAnimation() {
  const [showBlessing, setShowBlessing] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    try {
      // Initialize YouTube iframe API if needed
      if (typeof window !== 'undefined') {
        // Check if script already exists
        const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]')
        if (!existingScript) {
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

    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleNamaskaram = () => {
    try {
      // Play Shivom Namaskaram chant
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: 'playVideo',
            args: ''
          }),
          '*'
        )
      }

      setShowBlessing(true)
      
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      timeoutRef.current = setTimeout(() => {
        setShowBlessing(false)
        timeoutRef.current = null
      }, 5000)
    } catch (error) {
      console.error('Error in handleNamaskaram:', error)
      // Still show blessing even if audio fails
      setShowBlessing(true)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        setShowBlessing(false)
        timeoutRef.current = null
      }, 5000)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Main Namaskaram Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <button
            onClick={handleNamaskaram}
            className="group relative"
          >
            {/* Glowing effect */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 rounded-full blur-2xl"
            />

            <div className="relative bg-gradient-to-br from-orange-500 via-yellow-500 to-orange-500 hover:from-orange-600 hover:via-yellow-600 hover:to-orange-600 text-white font-bold text-2xl py-8 px-12 rounded-full shadow-2xl transition-all">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center space-y-3"
              >
                <span className="text-6xl">🙏</span>
                <span>Offer a Namaskaram</span>
              </motion.div>
            </div>
          </button>
        </motion.div>

        {/* Blessing Animation */}
        <AnimatePresence>
          {showBlessing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60 backdrop-blur-md"
            >
              {/* Golden light expanding */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 3, opacity: [0, 1, 0] }}
                transition={{ duration: 3 }}
                className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-full blur-3xl"
              />

              {/* Blessing content */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative z-10 text-center"
              >
                {/* Om symbol */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="text-9xl mb-6 text-yellow-400"
                >
                  ॐ
                </motion.div>

                {/* Blessing text */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-6"
                >
                  <p className="text-5xl text-white font-serif italic">
                    May Grace be with you, Sahil
                  </p>
                  <p className="text-2xl text-yellow-200">
                    शिवोऽहम् शिवोऽहम्
                  </p>
                  <p className="text-xl text-white opacity-90 italic">
                    (I am Shiva, I am the divine)
                  </p>
                </motion.div>

                {/* Floating divine symbols */}
                <div className="mt-12">
                  {['🪷', '🕉️', '🪔', '🙏', '✨'].map((symbol, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 100 }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: [100, -100],
                        x: [0, Math.sin(i) * 50],
                      }}
                      transition={{
                        duration: 3,
                        delay: i * 0.2,
                      }}
                      className="inline-block text-5xl mx-4"
                    >
                      {symbol}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* YouTube Embed for Shivom Namaskaram */}
        <div className="hidden">
          <iframe
            ref={iframeRef}
            width="0"
            height="0"
            src="https://www.youtube.com/embed/6KXOkvLS-zk?enablejsapi=1&autoplay=0&loop=1&playlist=6KXOkvLS-zk&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Shivom Namaskaram"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Descriptive text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-xl text-white italic drop-shadow-lg"
        >
          "In devotion, you become one with the divine"
        </motion.p>
      </div>
    </section>
  )
}

