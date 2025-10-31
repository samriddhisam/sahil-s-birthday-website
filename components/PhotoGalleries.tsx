'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Camera, Users, Briefcase, Smile, Home } from 'lucide-react'
import { useState, useEffect } from 'react'

interface PhotoGalleriesProps {
  onSectionComplete: (section: string) => void
}

const gallerySections = [
  {
    id: 'spirituality',
    title: 'Spirituality',
    icon: <Heart className="w-8 h-8" />,
    color: 'from-purple-400 to-pink-400',
    description: 'You\'ve always carried calm in your chaos — a seeker\'s soul wrapped in a wanderer\'s heart. From your quiet mornings with Sadhguru to your silent moments of reflection, your faith has been your compass. You don\'t just walk the spiritual path; you radiate it — through kindness, gratitude, and peace.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.29_c7b3c82d.jpg', caption: 'Your abode of life' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.02.57_6ddec7a4.jpg', caption: 'Sadhguru' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 12.01.18_42622cb7.jpg', caption: 'Devi' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.46_f95bbc52.jpg', caption: 'Happiness' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.37_e211d74a.jpg', caption: 'Vrindavan' },
    ]
  },
  {
    id: 'family',
    title: 'Family',
    icon: <Home className="w-8 h-8" />,
    color: 'from-blue-400 to-purple-400',
    description: 'They are your roots — Maa\'s warmth, Papa\'s strength, the laughter that fills home on simple evenings. You\'ve always been the son who gives more than he speaks, who protects, provides, and uplifts. Every success of yours carries a silent "for them" at its core.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.37_f648a7b9.jpg', caption: 'Maa Papa' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.47_672606cf.jpg', caption: 'Ballu' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.42_eba11913.jpg', caption: 'The perfect one' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.45_8fa77ee0.jpg', caption: 'Didi' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.36_ea57c434.jpg', caption: 'Lifelines' },
    ]
  },
  {
    id: 'samriddhi',
    title: 'Me (Samriddhi)',
    icon: <Heart className="w-8 h-8" />,
    color: 'from-pink-400 to-red-400',
    description: 'Some bonds are written, not made. You\'ve been my calm in every storm, my laughter in every dull day. You\'ve seen me at my truest — the chaos, the dreams, the quiet — and stayed. With you, even silence feels like poetry, and every ordinary moment becomes a memory worth keeping.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_0a6be4df.jpg', caption: 'The perfect picture' },
      { src: '/static/images/Samriddhi2.jpg.jpg', caption: 'Travel adventures' },
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.37_9013d6e9.jpg', caption: 'Cozy moments' },
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.35_f861e4b3.jpg', caption: 'Laughter & love' },
      { src: '/static/images/Samriddhi3.jpg.jpg', caption: 'Our First Anniversary' },
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_44625c32.jpg', caption: 'Pune Diaries' },
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_8be12d27.jpg', caption: 'Indore Diaries' },
      { src: '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_ce4519f4.jpg', caption: 'Jaipur Diaries' },
    ]
  },
  {
    id: 'friends-photos',
    title: 'Friends',
    icon: <Users className="w-8 h-8" />,
    color: 'from-yellow-400 to-orange-400',
    description: 'Your circle — not the biggest, but the most genuine. The ones who\'ve seen you in your unfiltered laughter, shared your late-night thoughts, and celebrated your smallest wins. You\'ve always been the steady one, the listener, the "call him and things will feel lighter" kind of friend.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.42_08145d92.jpg', caption: 'Most memorable' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.40_6768d974.jpg', caption: 'The OG Gang' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.40_24a45a94.jpg', caption: 'Celebrations' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.45_384da704.jpg', caption: 'Nostalgic moments' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.35_15b0fe23.jpg', caption: 'Wedding Diaries' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.40_26ddda69.jpg', caption: 'The Trio' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.42_fc79e2af.jpg', caption: 'Bhai for Life' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.42_a6c0ad31.jpg', caption: 'Bhai Bhai' },
       ]
  },
  {
    id: 'you',
    title: 'Sahil Himself',
    icon: <Smile className="w-8 h-8" />,
    color: 'from-pink-500 to-purple-500',
    description: 'You — the balance of ambition and peace, of discipline and softness. A boy who dreams fearlessly, yet remains grounded. You are growing, evolving, and still holding onto the goodness that makes you you. Your journey isn\'t about chasing — it\'s about becoming. And you are doing it beautifully.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.39_a3e290e9.jpg', caption: 'Your beautiful smile' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.38_f79efbb6.jpg', caption: 'Cutie Patutie' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.48_dbec2489.jpg', caption: 'Personality shine' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.45_3721f59b.jpg', caption: 'Your essence of innocence' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.40_fd12f66e.jpg', caption: 'The player' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.49_1f04a734.jpg', caption: 'My phool with phool' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.39_1d8eaca2.jpg', caption: 'Aura shine' },
    ]
  },
  {
    id: 'work',
    title: 'Work',
    icon: <Briefcase className="w-8 h-8" />,
    color: 'from-green-400 to-blue-400',
    description: 'Work for you isn\'t just about earning — it\'s about building something meaningful. You\'ve always believed in doing things with intent, in creating value, in becoming better than yesterday. You carry professionalism with purpose and passion with patience — a rare blend that defines your path.',
    photos: [
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.41_92e89f36.jpg', caption: 'Cricket Match' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.34_01f6a9d4.jpg',caption: 'Team achievements' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.07.46_9a6d97dc.jpg', caption: 'Pune Diaries' },
      { src: '/static/images/WhatsApp Image 2025-10-29 at 09.01.47_c89d1e5a.jpg', caption: 'Pune Diaries' },
    ]
  }
]

export default function PhotoGalleries({ onSectionComplete }: PhotoGalleriesProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [completedSections, setCompletedSections] = useState<string[]>([])

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(activeSection === sectionId ? null : sectionId)
    if (!completedSections.includes(sectionId)) {
      setCompletedSections(prev => [...prev, sectionId])
      onSectionComplete(sectionId)
    }
  }

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-pink-600 mb-6 glow-text">
          Your Life Journey
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Explore your life album organized with love, showcasing the beautiful chapters of your 25 years
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gallerySections.map((section, index) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
          >
            <motion.div
              className={`card-hover bg-white rounded-2xl p-6 shadow-lg cursor-pointer relative overflow-hidden ${
                completedSections.includes(section.id) ? 'ring-2 ring-pink-400' : ''
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSectionClick(section.id)}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-5`} />
              
              {/* Completion badge */}
              {completedSections.includes(section.id) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 text-pink-500 text-2xl"
                >
                  ✅
                </motion.div>
              )}

              {/* Section header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className={`p-3 rounded-full bg-gradient-to-r ${section.color} text-white`}>
                  {section.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {section.title}
                </h3>
              </div>

              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {section.description}
              </p>

              {/* Click to explore indicator */}
              <motion.div
                className="text-center text-pink-500 font-semibold text-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Click to explore memories →
              </motion.div>
            </motion.div>

            {/* Expanded gallery modal */}
            <AnimatePresence>                           
              {activeSection === section.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                  onClick={() => setActiveSection(null)}
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-3xl font-bold text-gray-800">
                        {section.title} Memories
                      </h3>
                      <button
                        onClick={() => setActiveSection(null)}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                      >
                        ×
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {(section.photos
                      ).map((photo, photoIndex) => (
                        <motion.div
                          key={photoIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: photoIndex * 0.1 }}
                          className="relative group"
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption}
                            className="w-full aspect-square object-cover rounded-lg high-quality-image"
                            onError={(e) => {
                              try {
                                // Show placeholder on error
                                e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f3f4f6" width="400" height="400"/%3E%3Ctext fill="%239ca3af" font-family="Arial" font-size="18" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage not found%3C/text%3E%3C/svg%3E'
                              } catch (error) {
                                console.error('Error handling image:', error)
                              }
                            }}
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-lg flex items-center justify-center">
                            <p className="text-white text-center font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {photo.caption}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Progress indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-center"
      >
        <div className="bg-white rounded-full p-4 shadow-lg inline-block">
          <p className="text-lg text-gray-700">
            Memories Explored: {completedSections.length}/{gallerySections.length}
          </p>
          <div className="w-64 bg-gray-200 rounded-full h-2 mt-2 mx-auto">
            <motion.div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(completedSections.length / gallerySections.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
