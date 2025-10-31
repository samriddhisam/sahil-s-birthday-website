'use client'

import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import ChatBot from './ChatBot'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-100 to-purple-100 py-12 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-4 left-10 text-pink-300 text-4xl"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          💕
        </motion.div>
        <motion.div
          className="absolute top-8 right-16 text-pink-300 text-3xl"
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-4 left-1/4 text-pink-300 text-5xl"
          animate={{ 
            rotate: [0, -360],
            scale: [1, 1.15, 1]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          💖
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 glow-text">
            CLOSING NOTE — "Your Journey Is My Favorite Story"
          </h3>
          <div className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed space-y-4">
            <p className="font-elegant text-2xl">
              If love had a shape, it would look like your life —<br />
              beautifully imperfect, deeply grounded, and endlessly inspiring.
            </p>
            <p className="text-xl">
              Every chapter you've lived and every dream you're yet to chase —<br />
              I'm proud to witness it, to stand beside it, and to love the person behind it.
            </p>
            <p className="font-elegant text-2xl text-pink-600">
              Your journey will always be my favorite story,<br />
              and you — my favorite chapter.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center items-center space-x-4 mb-8"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-4xl"
          >
            🎂
          </motion.div>
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="text-4xl"
          >
            🎉
          </motion.div>
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              rotate: [0, -5, 5, 0]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="text-4xl"
          >
            🎈
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
        >
          <p className="text-2xl text-gray-700 mb-4 font-elegant">
            With all my heart,<br />
            Samriddhi 💌
          </p>
          
          <div className="text-pink-600 font-bold text-2xl">
            <motion.div
              animate={{ 
                color: ['#ec4899', '#8b5cf6', '#ec4899'],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="font-elegant flex items-center justify-center gap-2"
            >
              <Heart className="w-6 h-6 text-pink-500" />
              <span>Created with Love</span>
              <Heart className="w-6 h-6 text-pink-500" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 text-gray-600"
        >
          <p className="text-sm">
            "The best things in life are the people we love, the places we've been, 
            and the memories we've made along the way."
          </p>
        </motion.div>

        {/* Floating sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300 text-2xl"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Bot - Jaan */}
      <ChatBot />
    </footer>
  )
}
