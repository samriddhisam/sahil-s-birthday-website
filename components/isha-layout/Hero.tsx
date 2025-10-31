'use client'

/**
 * Hero Component for Landing Page
 * Layout inspired by Isha hero sections
 * Content and animations original to "25 Years of Bliss"
 */

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig } from '@/lib/config'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 opacity-50" />

      {/* Floating particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-pink-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container-isha relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Portrait with glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Rotating glow ring */}
              <motion.div
                className="absolute inset-0 rotating-ring"
                style={{
                  background: 'conic-gradient(from 0deg, #f093fb, #f5576c, #4facfe, #00f2fe, #f093fb)',
                  borderRadius: '50%',
                  padding: '8px',
                  filter: 'blur(20px)',
                  opacity: 0.6
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />

              {/* Portrait image */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl portrait-glow">
                <Image
                  src={siteConfig.portraitImage}
                  alt={siteConfig.recipientName}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-6xl font-bold rounded-full w-24 h-24 flex items-center justify-center shadow-lg"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              >
                {siteConfig.age}
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center lg:text-left space-y-6"
          >
            {/* Title */}
            <motion.h1
              className="text-5xl md:text-7xl font-bold leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="gradient-text">{siteConfig.heroTitle}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-2xl md:text-3xl text-gray-700 leading-relaxed"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {siteConfig.heroSubtitle}
            </motion.p>

            {/* Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-xl text-gray-600 italic"
            >
              {siteConfig.heroMessage}
            </motion.p>

            {/* Mission bullets (Isha-style) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="space-y-3"
            >
              {[
                'Explore 25 years of memories',
                'Unlock dreams and visions',
                'Discover hidden surprises',
                'Collect badges and XP'
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                >
                  <Sparkles className="w-5 h-5 text-pink-500" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="pt-6"
            >
              <Link href="/dashboard">
                <motion.button
                  className="btn-primary group inline-flex items-center space-x-3 text-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Enter Your Life Dashboard</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Creator signature */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-sm text-gray-500 italic pt-4"
            >
              Created with ❤️ by {siteConfig.createdBy}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-gray-500 text-sm text-center">
          <p>Scroll to explore</p>
          <p className="text-2xl">↓</p>
        </div>
      </motion.div>
    </section>
  )
}

