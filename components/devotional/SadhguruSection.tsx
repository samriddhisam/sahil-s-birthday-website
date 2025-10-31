'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const quotes = [
  {
    text: "You cannot do meditation; you can only become meditative.",
    context: "On the nature of meditation"
  },
  {
    text: "Devotion is not a deal; it is a way of dissolving yourself.",
    context: "On the path of devotion"
  },
  {
    text: "When you are truly silent, you are truly spiritual.",
    context: "On inner silence"
  },
  {
    text: "If you resist change, you resist life.",
    context: "On transformation"
  },
  {
    text: "The quality of your life is determined by how well you manage your body, mind, emotions, and energies.",
    context: "On inner engineering"
  }
]

const videos = [
  {
    title: "Sacred Teachings 1",
    videoId: "ngMP4CtUQ8k",
    description: "Sadhguru's profound wisdom and teachings"
  },
  {
    title: "Sacred Teachings 2",
    videoId: "ngMP4CtUQ8k",
    description: "Divine wisdom and spiritual guidance"
  },
  {
    title: "Sacred Teachings 3",
    videoId: "QEtjob__Fc0",
    description: "Inner transformation and enlightenment"
  },
  {
    title: "Sacred Teachings 4",
    videoId: "5z855Z2iFwI",
    description: "The path of devotion and meditation"
  }
]

export default function SadhguruSection() {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    try {
      const interval = setInterval(() => {
        setCurrentQuote((prev) => (prev + 1) % quotes.length)
      }, 6000)
      return () => clearInterval(interval)
    } catch (error) {
      console.error('Error setting up quote carousel:', error)
    }
  }, [])

  const nextQuote = () => {
    try {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    } catch (error) {
      console.error('Error navigating to next quote:', error)
    }
  }

  const prevQuote = () => {
    try {
      setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length)
    } catch (error) {
      console.error('Error navigating to previous quote:', error)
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
      {/* Blue aura background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Om Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-6xl mb-8 text-center text-amber-400 drop-shadow-lg"
        >
          ॐ
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-6xl text-white mb-12 text-center drop-shadow-lg"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Sadhguru's Wisdom
        </motion.h2>

        {/* Sadhguru Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-72 h-72 mx-auto mb-12"
        >
          {/* Glow effect */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute inset-0 bg-gradient-to-r from-amber-400/30 via-orange-400/30 to-amber-400/30 rounded-full blur-xl"
          />
          
          {/* Sadhguru Image */}
          <div className="relative w-full h-full bg-gradient-to-br from-indigo-900/50 via-slate-800/50 to-indigo-900/50 rounded-full flex items-center justify-center overflow-hidden border-4 border-amber-400/50 shadow-2xl">
            {!imageError ? (
              <img
                src="/static/images/sadhguru.jpg"
                alt="Sadhguru"
                className="w-full h-full object-cover rounded-full"
                onError={handleImageError}
                onLoad={() => console.log('Sadhguru image loaded successfully')}
              />
            ) : (
              <span className="text-9xl">🙏</span>
            )}
          </div>
        </motion.div>

        {/* Quote Carousel */}
        <div className="mb-12 relative">
          <div className="bg-indigo-900/80 backdrop-blur-md rounded-3xl p-12 max-w-4xl mx-auto border-2 border-amber-400/50 min-h-[280px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl text-white font-serif italic leading-relaxed mb-6 drop-shadow-md">
                  "{quotes[currentQuote].text}"
                </p>
                <p className="text-lg text-amber-400 font-semibold mb-2">— Sadhguru</p>
                <p className="text-sm text-gray-200 italic">{quotes[currentQuote].context}</p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <button
                onClick={prevQuote}
                className="p-3 bg-amber-500/30 hover:bg-amber-500/50 rounded-full transition-all border border-amber-400/50"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              
              <div className="flex space-x-2">
                {quotes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentQuote(i)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === currentQuote ? 'bg-amber-400 w-8' : 'bg-amber-400/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextQuote}
                className="p-3 bg-amber-500/30 hover:bg-amber-500/50 rounded-full transition-all border border-amber-400/50"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">Sacred Teachings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-indigo-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border-2 border-amber-400/50"
              >
                {/* YouTube Embed */}
                <div className="aspect-video bg-gray-200">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                
                <div className="p-6 bg-indigo-900/90 rounded-b-2xl">
                  <h4 className="text-xl font-bold text-white mb-2 drop-shadow-md">{video.title}</h4>
                  <p className="text-white drop-shadow-md">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Link to Isha */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://isha.sadhguru.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all"
          >
            Visit Isha Foundation →
          </a>
        </motion.div>
      </div>
    </section>
  )
}

