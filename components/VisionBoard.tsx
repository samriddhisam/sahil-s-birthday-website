'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Home, Car, Plane, Heart, Mountain, Star, Sparkles, Eye } from 'lucide-react'
import { useState, useEffect } from 'react'

interface VisionBoardProps {
  onDreamUnlock: (dream: string) => void
}

const dreamCards = [
  {
    id: 'dream-visuals',
    title: 'Dream Visuals',
    icon: <Eye className="w-12 h-12" />,
    color: 'from-blue-300 to-cyan-300',
    description: 'Visuals that inspire your future and keep you aligned with your purpose.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.06.02_6103200c.jpg', caption: 'Watch onboarding soon' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.05.44_05513c80.jpg', caption: 'Glasses onboarding soon' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.25.53_8a0e3c0e.jpg', caption: 'Personality onboarding soon' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.30.13_ba839f08.jpg', caption: 'Focus' },
    ]
  },
  {
    id: 'dream-home',
    title: 'Dream Home',
    icon: <Home className="w-12 h-12" />,
    color: 'from-emerald-300 to-teal-300',
    description: 'Spaces that feel like you — your dream home, built with love and intention.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.07.22_579f48a3.jpg', caption: 'Dream First Home' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.04.48_e77dc07a.jpg', caption: 'Warm lights and cozy corners' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.01.05_2ceb6023.jpg', caption: 'Sadhana Room' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.07.38_cee528b8.jpg', caption: 'The very first location' },
    ]
  },
  {
    id: 'dream-car',
    title: 'Dream Cars',
    icon: <Car className="w-12 h-12" />,
    color: 'from-yellow-300 to-orange-300',
    description: 'Machines that move your spirit as much as your journey.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.07.06_d6c3672c.jpg', caption: 'Car onboarding soon' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.06.34_5e57ee7e.jpg', caption: 'The elegance of taste' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.06.50_c0c26dff.jpg', caption: 'Luxury from inside' },
    ]
  },
  {
    id: 'dream-bike',
    title: 'Dream Bikes',
    icon: <Mountain className="w-12 h-12" />,
    color: 'from-red-300 to-pink-300',
    description: 'Freedom on two wheels — speed, soul, and summer roads.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.10.17_8dd1d7cb.jpg', caption: 'Onboarding Super soon' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.10.28_19e12ec4.jpg', caption: 'Classic and Adventure' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.09.55_582a1891.jpg', caption: 'The ultimate beast of your dream' },
    ]
  },
  {
    id: 'dream-travels',
    title: 'Dream Travel',
    icon: <Plane className="w-12 h-12" />,
    color: 'from-purple-300 to-pink-300',
    description: 'Places that call your name — oceans, mountains, and cities of stories.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.03.32_6cf4ab6b.jpg', caption: 'Isha Tennessee' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.03.50_e29ec8f8.jpg', caption: 'Japan Trip' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.04.06_c279ab1e.jpg', caption: 'Europe Trip' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.03.15_f370a144.jpg', caption: 'Kailash Mansarovar with Sadhguru' },
    ]
  },
  {
    id: 'dream-marriage',
    title: 'Wedding Dreams',
    icon: <Heart className="w-12 h-12" />,
    color: 'from-rose-300 to-pink-300',
    description: 'Moments of vows, grace, forever.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.52.14_07d21fad.jpg', caption: 'Marriage infront of Devi' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.02.31_06f7f0e7.jpg', caption: 'Her Grace' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.01.45_6ffde9c5.jpg', caption: 'The ceremony' },
    ]
  },
  {
    id: 'dream-peace',
    title: 'Dream of Peace',
    icon: <Star className="w-12 h-12" />,
    color: 'from-indigo-300 to-blue-300',
    description: 'Quiet, simple, kind — the dream that matters most.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.00.35_2b07a71f.jpg', caption: 'Calm' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.01.34_76e26376.jpg', caption: 'Sadhanapadam' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.00.55_cf312bbf.jpg', caption: 'Home abode of yoga' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.00.43_96d99aca.jpg', caption: 'Harmony with closest Sadhguru' },
    ]
  }
]

export default function VisionBoard({ onDreamUnlock }: VisionBoardProps) {
  const [selectedDream, setSelectedDream] = useState<string | null>(null)
  const [unlockedDreams, setUnlockedDreams] = useState<string[]>([])
  const [clouds, setClouds] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number }>>([])

  // Generate floating clouds
  useEffect(() => {
    const newClouds = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 150 + 100,
      speed: Math.random() * 30 + 20
    }))
    setClouds(newClouds)
  }, [])

  const handleDreamClick = (dreamId: string) => {
    setSelectedDream(selectedDream === dreamId ? null : dreamId)
    if (!unlockedDreams.includes(dreamId)) {
      setUnlockedDreams([...unlockedDreams, dreamId])
      const dream = dreamCards.find(d => d.id === dreamId)
      if (dream) onDreamUnlock(dream.title)
    }
  }

  const selectedCard = dreamCards.find(d => d.id === selectedDream)

  return (
    <section className="min-h-screen relative overflow-hidden py-20 px-4">
      {/* Soft Sky Background with Rainbow */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-blue-100 to-pink-100">
        {/* Rainbow Arc */}
        <div className="absolute top-0 left-0 right-0 h-96 opacity-50">
          <div className="absolute inset-0 bg-gradient-to-r from-red-300 via-orange-300 to-yellow-300 blur-2xl" style={{ height: '150px', top: '20%', transform: 'rotate(-5deg)' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-green-300 via-cyan-300 to-blue-300 blur-2xl" style={{ height: '150px', top: '25%', transform: 'rotate(-5deg)' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 blur-2xl" style={{ height: '150px', top: '30%', transform: 'rotate(-5deg)' }} />
        </div>

        {/* Soft Fluffy Clouds */}
        {clouds.map((cloud) => (
          <motion.div
            key={cloud.id}
            className="absolute bg-white rounded-full blur-xl opacity-70"
            style={{
              left: `${cloud.x}%`,
              top: `${cloud.y}%`,
              width: `${cloud.size}px`,
              height: `${cloud.size * 0.5}px`,
            }}
            animate={{
              x: [0, 150, 0],
              y: [0, Math.random() * 30 - 15, 0],
            }}
            transition={{
              duration: cloud.speed,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {/* Cloud puffs for realistic cloud shape */}
            <div className="absolute w-16 h-16 bg-white rounded-full -top-4 left-1/4 blur-sm" />
            <div className="absolute w-20 h-20 bg-white rounded-full -top-6 left-1/2 blur-sm" />
            <div className="absolute w-14 h-14 bg-white rounded-full -top-3 right-1/4 blur-sm" />
          </motion.div>
        ))}

        {/* Floating Dream Sparkles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.5],
              y: [0, -30, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3
            }}
          >
            {['✨', '🌟', '💫', '⭐', '🌈'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}

        {/* Sunshine rays */}
        <div className="absolute top-10 right-20 w-32 h-32">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-full h-full"
          >
            <div className="absolute inset-0 bg-yellow-200 opacity-30 blur-2xl rounded-full" />
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-1 h-16 bg-yellow-300 opacity-40 blur-sm origin-top"
                style={{
                  transform: `rotate(${i * 45}deg) translateY(-50%)`,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
            className="text-8xl mb-6"
          >
            🌈
          </motion.div>
          <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-6 drop-shadow-lg">
            Your Dream Universe
          </h2>
          <p className="text-2xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed">
            Every dream you dare to see becomes a star in your sky — reach for them with all your heart
          </p>
        </motion.div>

        {/* Dream Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {dreamCards.map((dream, index) => (
            <motion.div
              key={dream.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
              }}
              onClick={() => handleDreamClick(dream.id)}
              className="relative cursor-pointer group"
            >
              {/* Card */}
              <div className={`relative bg-gradient-to-br ${dream.color} p-8 rounded-3xl shadow-xl border-4 border-white backdrop-blur-sm overflow-hidden transition-all duration-500`}>
                {/* Shimmer Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-40"
                  animate={{
                    x: ['-100%', '200%']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    animate={{
                      rotate: unlockedDreams.includes(dream.id) ? [0, 360] : 0,
                      scale: unlockedDreams.includes(dream.id) ? [1, 1.2, 1] : 1
                    }}
                    transition={{
                      duration: 2,
                      repeat: unlockedDreams.includes(dream.id) ? Infinity : 0
                    }}
                    className="text-white mb-4 drop-shadow-lg"
                  >
                    {dream.icon}
                  </motion.div>

                  <h3 className="text-3xl font-bold text-gray-800 mb-4 drop-shadow-sm">
                    {dream.title}
                  </h3>

                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {dream.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 font-semibold text-base">
                      {dream.photos.length} {dream.photos.length === 1 ? 'Vision' : 'Visions'}
                    </span>
                    {unlockedDreams.includes(dream.id) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="bg-white bg-opacity-60 px-4 py-2 rounded-full text-gray-800 text-sm font-bold flex items-center space-x-2 shadow-md"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Unlocked</span>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Floating hearts on hover */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-2xl"
                      style={{
                        left: `${20 + i * 15}%`,
                        bottom: '10%'
                      }}
                      animate={{
                        y: [-10, -80],
                        opacity: [0, 1, 0],
                        scale: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    >
                      {['💖', '✨', '🌟', '💫', '⭐'][i]}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dream Detail Modal */}
        <AnimatePresence>
          {selectedCard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDream(null)}
              className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-md flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white bg-opacity-95 backdrop-blur-xl rounded-3xl p-8 max-w-5xl w-full max-h-[85vh] overflow-y-auto border-4 border-white shadow-2xl"
              >
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center space-x-6">
                    <div className={`bg-gradient-to-br ${selectedCard.color} p-5 rounded-2xl shadow-lg`}>
                      {selectedCard.icon}
                    </div>
                    <div>
                      <h3 className="text-4xl font-bold text-gray-800 mb-2">
                        {selectedCard.title}
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {selectedCard.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDream(null)}
                    className="text-gray-500 hover:text-gray-800 text-4xl font-bold transition-all hover:rotate-90 duration-300"
                  >
                    ×
                  </button>
                </div>

                {/* Photos Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedCard.photos.map((photo, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, zIndex: 10 }}
                      className="relative group"
                    >
                      <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-2xl flex items-end p-4"
                      >
                        <p className="text-white text-lg font-semibold drop-shadow-lg">
                          {photo.caption}
                        </p>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inspirational Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-10 border-4 border-white shadow-xl"
        >
          <p className="text-3xl text-gray-800 font-bold italic mb-4">
            "The future belongs to those who believe in the beauty of their dreams" ✨
          </p>
          <p className="text-gray-600 text-xl font-medium">
            — Eleanor Roosevelt
          </p>
        </motion.div>
      </div>
    </section>
  )
}
