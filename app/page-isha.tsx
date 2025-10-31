'use client'

/**
 * New Landing Page with Isha-style Hero
 * Combines Hero component with Message Console
 */

import Hero from '@/components/isha-layout/Hero'
import MessageConsole from '@/components/isha-layout/MessageConsole'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Heart, Sparkles, Trophy } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: '25 Years Flashback',
      description: 'Explore beautiful memories across spirituality, family, love, and friendship',
      href: '/flashback',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Dreams & Visions',
      description: 'Unlock your future dreams - home, cars, travel, and spiritual peace',
      href: '/dreams',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Devotional Journey',
      description: 'Experience sacred moments with Devi, Dhyanalinga, and Sadhguru',
      href: '/devotional',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Interactive Fun',
      description: 'Play chess, explore mood galaxy, collect hearts, unlock badges',
      href: '/dashboard',
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Message Console */}
      <section className="py-12 bg-white/30 backdrop-blur-sm">
        <div className="container-isha">
          <MessageConsole />
        </div>
      </section>

      {/* Features Grid (Isha-style) */}
      <section className="py-24">
        <div className="container-isha">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Explore Your Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four magical sections filled with memories, dreams, devotion, and fun
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={feature.href}>
                  <motion.div
                    className="card-isha h-full group cursor-pointer"
                    whileHover={{ scale: 1.02, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                    <div className="mt-4 text-pink-500 font-semibold flex items-center space-x-2">
                      <span>Explore</span>
                      <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="container-isha">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: '25', label: 'Years of Bliss' },
              { number: '6', label: 'Memory Galleries' },
              { number: '6', label: 'Dream Visions' },
              { number: '∞', label: 'Love & Happiness' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container-isha">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-isha text-center max-w-3xl mx-auto bg-gradient-to-br from-pink-50 to-purple-50"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Begin?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Start your journey through memories, unlock dreams, and collect badges along the way!
            </p>
            <Link href="/dashboard">
              <motion.button
                className="btn-primary text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Launch Your Dashboard
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

