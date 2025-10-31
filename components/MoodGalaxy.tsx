'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Cloud, Grid3x3, Zap, Sparkles, ChevronRight } from 'lucide-react'

interface MoodGalaxyProps {
  onMoodChange?: (mood: string) => void
}

type MoodType = 'happy' | 'calm' | 'focused' | 'chaotic' | 'loved'

interface Question {
  id: number
  question: string
  options: Array<{
    text: string
    mood: MoodType
    points: number
  }>
}

const questions: Question[] = [
  {
    id: 1,
    question: "What's calling you right now, Sahil?",
    options: [
      { text: "A quiet moment with myself 🧘", mood: 'calm', points: 5 },
      { text: "A big goal I want to crush 🎯", mood: 'focused', points: 5 },
      { text: "Laughing with someone I love 😊", mood: 'happy', points: 5 },
      { text: "Feeling grateful for everything 💕", mood: 'loved', points: 5 },
      { text: "Running wild with ideas 🌪️", mood: 'chaotic', points: 5 },
    ]
  },
  {
    id: 2,
    question: "If this moment had a soundtrack, what would it be?",
    options: [
      { text: "A slow instrumental — peaceful vibes 🎵", mood: 'calm', points: 4 },
      { text: "An intense beat — pure adrenaline 🔥", mood: 'focused', points: 4 },
      { text: "Something upbeat and fun 🎶", mood: 'happy', points: 4 },
      { text: "A love song that hits deep ❤️", mood: 'loved', points: 4 },
      { text: "All over the place — pure chaos 🎸", mood: 'chaotic', points: 4 },
    ]
  },
  {
    id: 3,
    question: "What does your heart need most today?",
    options: [
      { text: "Silence and stillness 🌊", mood: 'calm', points: 5 },
      { text: "A challenge to conquer 🏆", mood: 'focused', points: 5 },
      { text: "Joy, laughter, lightness ✨", mood: 'happy', points: 5 },
      { text: "Connection and warmth 🫂", mood: 'loved', points: 5 },
      { text: "Adventure and unpredictability 🚀", mood: 'chaotic', points: 5 },
    ]
  },
  {
    id: 4,
    question: "Which element do you feel closest to right now?",
    options: [
      { text: "Water — flowing and gentle 💧", mood: 'calm', points: 4 },
      { text: "Earth — grounded and strong 🌍", mood: 'focused', points: 4 },
      { text: "Fire — bright and alive 🔥", mood: 'happy', points: 4 },
      { text: "Air — free and connected 💨", mood: 'loved', points: 4 },
      { text: "Lightning — electric and intense ⚡", mood: 'chaotic', points: 4 },
    ]
  },
  {
    id: 5,
    question: "If you could do anything right now, what would it be?",
    options: [
      { text: "Meditate or sit in nature 🌿", mood: 'calm', points: 5 },
      { text: "Work on something meaningful 💼", mood: 'focused', points: 5 },
      { text: "Dance, play, or celebrate 🎉", mood: 'happy', points: 5 },
      { text: "Be with the people who matter 👨‍👩‍👧", mood: 'loved', points: 5 },
      { text: "Take a spontaneous risk 🎲", mood: 'chaotic', points: 5 },
    ]
  }
]

const moodDescriptions = {
  happy: {
    title: "You're Radiating Joy! ☀️",
    message: "Your energy is bright and warm — you're in a space of gratitude, lightness, and positivity. The universe feels your happiness!",
    color: 'from-yellow-400 via-pink-400 to-orange-400',
    planet: '☀️',
    emoji: '😊'
  },
  calm: {
    title: "You're in Your Zen 🌙",
    message: "You're grounded, peaceful, and present. This is your quiet power — the stillness that moves mountains.",
    color: 'from-blue-400 via-cyan-400 to-teal-400',
    planet: '🌙',
    emoji: '😌'
  },
  focused: {
    title: "You're Locked In 🪐",
    message: "Sharp. Determined. Unstoppable. You know what you want and you're going after it with clarity and purpose.",
    color: 'from-purple-600 via-indigo-600 to-blue-700',
    planet: '🪐',
    emoji: '🎯'
  },
  chaotic: {
    title: "You're Pure Energy ⚡",
    message: "Wild. Creative. Unpredictable. You're riding the storm of ideas and emotions — and that's where magic happens.",
    color: 'from-red-500 via-orange-500 to-yellow-600',
    planet: '⚡',
    emoji: '🌪️'
  },
  loved: {
    title: "You're Surrounded by Love 💖",
    message: "Your heart is full. You're feeling connected, cherished, and grateful for the people who make life worth living.",
    color: 'from-pink-500 via-rose-500 to-red-600',
    planet: '💖',
    emoji: '💕'
  }
}

export default function MoodGalaxy({ onMoodChange }: MoodGalaxyProps) {
  const [stage, setStage] = useState<'intro' | 'questions' | 'result'>('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [moodScores, setMoodScores] = useState<Record<MoodType, number>>({
    happy: 0,
    calm: 0,
    focused: 0,
    chaotic: 0,
    loved: 0
  })
  const [detectedMood, setDetectedMood] = useState<MoodType>('happy')
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number }>>([])

  // Generate stars for space background
  useEffect(() => {
    const newStars = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 3 + 1
    }))
    setStars(newStars)
  }, [])

  const handleAnswer = (mood: MoodType, points: number) => {
    const newScores = { ...moodScores }
    newScores[mood] += points
    setMoodScores(newScores)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate final mood
      const finalMood = (Object.keys(newScores) as MoodType[]).reduce((a, b) =>
        newScores[a] > newScores[b] ? a : b
      )
      setDetectedMood(finalMood)
      setStage('result')
      onMoodChange?.(finalMood)
    }
  }

  const resetQuiz = () => {
    setStage('intro')
    setCurrentQuestion(0)
    setMoodScores({
      happy: 0,
      calm: 0,
      focused: 0,
      chaotic: 0,
      loved: 0
    })
  }

  const getMoodAnimation = () => {
    switch (detectedMood) {
      case 'happy':
        return 'animate-bounce-gentle'
      case 'calm':
        return 'animate-float-gentle'
      case 'focused':
        return 'animate-pulse'
      case 'chaotic':
        return 'animate-spin-slow'
      case 'loved':
        return 'animate-heart-pulse'
      default:
        return ''
    }
  }

  return (
    <section className="min-h-screen relative overflow-hidden py-20 px-4">
      {/* Realistic Space/Galaxy Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-black">
        {/* Stars */}
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute bg-white rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: star.speed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Nebula clouds */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute top-40 right-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full blur-3xl" />
        </div>

        {/* Planets */}
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-60"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full opacity-50"
          animate={{
            y: [0, 15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-40"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Mood-specific background effects */}
        {stage === 'result' && (
          <div className={`absolute inset-0 bg-gradient-to-br ${moodDescriptions[detectedMood].color} opacity-20 transition-all duration-1000`} />
        )}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Intro Stage */}
          {stage === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-8xl mb-8"
              >
                🌌
              </motion.div>

              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
                Welcome to Your Mood Galaxy
              </h1>

              <p className="text-2xl text-white text-opacity-90 mb-8 leading-relaxed max-w-2xl mx-auto">
                Sahil, let's discover how you're truly feeling right now. 
                Answer a few questions, and the universe will reflect your inner state.
              </p>

              <p className="text-lg text-blue-300 mb-12 italic">
                "Your emotions shape your reality — let's see what constellation you're in today" ✨
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStage('questions')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold px-12 py-5 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center space-x-3 mx-auto"
              >
                <span>Begin Your Journey</span>
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </motion.div>
          )}

          {/* Questions Stage */}
          {stage === 'questions' && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white bg-opacity-10 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white border-opacity-20"
            >
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between text-white text-opacity-80 mb-2">
                  <span>Question {currentQuestion + 1} of {questions.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Question */}
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                {questions[currentQuestion].question}
              </h2>

              {/* Options */}
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option.mood, option.points)}
                    className="w-full bg-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-md text-white text-left text-lg md:text-xl p-6 rounded-2xl border border-white border-opacity-20 transition-all shadow-lg hover:shadow-xl flex items-center justify-between group"
                  >
                    <span>{option.text}</span>
                    <ChevronRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Result Stage */}
          {stage === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              {/* Mood-specific animations */}
              {detectedMood === 'happy' && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-4xl"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -50, 0],
                        rotate: [0, 360],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    >
                      ❤️
                    </motion.div>
                  ))}
                </div>
              )}

              {detectedMood === 'calm' && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-32 h-32 bg-white bg-opacity-10 rounded-full blur-2xl"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
              )}

              <motion.div
                className={`text-9xl mb-8 ${getMoodAnimation()}`}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                {moodDescriptions[detectedMood].planet}
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                {moodDescriptions[detectedMood].title}
              </h2>

              <p className="text-2xl text-white text-opacity-90 mb-12 leading-relaxed max-w-2xl mx-auto px-4">
                {moodDescriptions[detectedMood].message}
              </p>

              <div className="bg-white bg-opacity-10 backdrop-blur-xl rounded-3xl p-8 mb-8 border border-white border-opacity-20">
                <h3 className="text-2xl font-bold text-white mb-4">Your Cosmic Energy:</h3>
                <div className="space-y-3">
                  {(Object.keys(moodScores) as MoodType[])
                    .sort((a, b) => moodScores[b] - moodScores[a])
                    .map((mood) => (
                      <div key={mood} className="flex items-center justify-between">
                        <span className="text-white text-lg capitalize">{mood}</span>
                        <div className="flex items-center space-x-3">
                          <div className="w-48 h-3 bg-white bg-opacity-20 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${moodDescriptions[mood].color}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${(moodScores[mood] / Math.max(...Object.values(moodScores))) * 100}%` }}
                              transition={{ duration: 1, delay: 0.3 }}
                            />
                          </div>
                          <span className="text-white text-opacity-70 w-12 text-right">{moodScores[mood]}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetQuiz}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold px-12 py-5 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all"
              >
                Explore Again ✨
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
