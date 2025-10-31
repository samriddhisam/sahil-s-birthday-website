'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import { Heart, Trophy, Zap, Star, Play, Pause, RotateCcw } from 'lucide-react'

interface TempleRunFutureProps {
  onSectionComplete?: (section: string) => void
}

const gameScenes = [
  {
    id: 'spiritual-path',
    title: 'Spiritual Path',
    background: 'spiritual-temple',
    obstacles: [],
    collectibles: ['wisdom', 'peace', 'enlightenment'],
    characters: [
      { name: 'Adiyogi', image: '/static/images/adiyogi.jpg', position: 'right', action: 'guide' },
      { name: 'Sadhguru', image: '/static/images/sadhguru.jpg', position: 'left', action: 'teach' }
    ]
  },
  {
    id: 'family-journey',
    title: 'Family Journey',
    background: 'family-garden',
    obstacles: ['family-challenges'],
    collectibles: ['love', 'support', 'memories'],
    characters: [
      { name: 'Mother', image: '/static/images/sahil-mother.jpg', position: 'center', action: 'support' },
      { name: 'Father', image: '/static/images/sahil-father.jpg', position: 'center-left', action: 'guide' }
    ]
  },
  {
    id: 'wedding-adventure',
    title: 'Wedding Adventure',
    background: 'wedding-venue',
    obstacles: [],
    collectibles: ['blessings', 'commitment', 'union'],
    characters: [
      { name: 'Wedding Ceremony', image: '/static/images/wedding-ceremony.jpg', position: 'center', action: 'celebrate' }
    ]
  },
  {
    id: 'business-challenge',
    title: 'Business Challenge',
    background: 'corporate-tower',
    obstacles: ['competition', 'setbacks'],
    collectibles: ['success', 'growth', 'achievement'],
    characters: [
      { name: 'Business Empire', image: '/static/images/big-business.jpg', position: 'right', action: 'grow' }
    ]
  },
  {
    id: 'home-coming',
    title: 'Home Coming',
    background: 'luxury-estate',
    obstacles: [],
    collectibles: ['warmth', 'comfort', 'family'],
    characters: [
      { name: 'Dream Home', image: '/static/images/luxury-house.jpg', position: 'center', action: 'welcome' }
    ]
  },
  {
    id: 'luxury-drive',
    title: 'Luxury Drive',
    background: 'highway',
    obstacles: ['traffic', 'weather'],
    collectibles: ['freedom', 'luxury', 'adventure'],
    characters: [
      { name: 'Luxury Fleet', image: '/static/images/luxury-cars.jpg', position: 'center', action: 'drive' }
    ]
  },
  {
    id: 'spiritual-peace',
    title: 'Spiritual Peace',
    background: 'peaceful-garden',
    obstacles: [],
    collectibles: ['wisdom', 'serenity', 'enlightenment'],
    characters: [
      { name: 'Spiritual Temple', image: '/static/images/spiritual-temple.jpg', position: 'center', action: 'meditate' }
    ]
  }
]

export default function TempleRunFuture({ onSectionComplete }: TempleRunFutureProps) {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused' | 'gameOver'>('menu')
  const [score, setScore] = useState(0)
  const [distance, setDistance] = useState(0)
  const [currentScene, setCurrentScene] = useState(0)
  const [characterPosition, setCharacterPosition] = useState<'left' | 'center' | 'right'>('center')
  const [characterAction, setCharacterAction] = useState<'running' | 'jumping' | 'sliding'>('running')
  const [collectedItems, setCollectedItems] = useState<string[]>([])
  const [health, setHealth] = useState(3)
  const [isInvulnerable, setIsInvulnerable] = useState(false)

  // Game mechanics
  const [speed, setSpeed] = useState(1)
  const [backgroundOffset, setBackgroundOffset] = useState(0)

  // Controls
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (gameState !== 'playing') return

    switch (e.key.toLowerCase()) {
      case 'a':
      case 'arrowleft':
        setCharacterPosition(prev => prev === 'center' ? 'left' : prev === 'right' ? 'center' : 'left')
        break
      case 'd':
      case 'arrowright':
        setCharacterPosition(prev => prev === 'center' ? 'right' : prev === 'left' ? 'center' : 'right')
        break
      case 'w':
      case ' ':
      case 'arrowup':
        e.preventDefault()
        setCharacterAction('jumping')
        setTimeout(() => setCharacterAction('running'), 600)
        break
      case 's':
      case 'arrowdown':
        setCharacterAction('sliding')
        setTimeout(() => setCharacterAction('running'), 400)
        break
    }
  }, [gameState])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handleKeyPress])

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return

    const gameLoop = setInterval(() => {
      setDistance(prev => prev + speed)
      setBackgroundOffset(prev => (prev + speed * 2) % 100)

      // Scene progression
      const sceneProgress = Math.floor(distance / 500)
      if (sceneProgress !== currentScene && sceneProgress < gameScenes.length) {
        setCurrentScene(sceneProgress)
        onSectionComplete?.(gameScenes[sceneProgress].id)
      }

      // Speed increase
      setSpeed(prev => Math.min(prev + 0.001, 3))

      // Score increase
      setScore(prev => prev + Math.floor(speed))
    }, 50)

    return () => clearInterval(gameLoop)
  }, [gameState, distance, currentScene, speed, onSectionComplete])

  // Collision detection
  useEffect(() => {
    if (gameState !== 'playing' || isInvulnerable) return

    const currentSceneData = gameScenes[currentScene]
    if (!currentSceneData) return

    // Check for obstacle collisions
    currentSceneData.obstacles.forEach(obstacle => {
      // Simple collision detection logic
      const shouldCollide = Math.random() < 0.02 // 2% chance per frame
      if (shouldCollide) {
        setHealth(prev => {
          const newHealth = prev - 1
          if (newHealth <= 0) {
            setGameState('gameOver')
          }
          return newHealth
        })
        setIsInvulnerable(true)
        setTimeout(() => setIsInvulnerable(false), 2000)
      }
    })
  }, [gameState, currentScene, isInvulnerable])

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setDistance(0)
    setCurrentScene(0)
    setSpeed(1)
    setHealth(3)
    setCollectedItems([])
    setCharacterPosition('center')
    setCharacterAction('running')
  }

  const pauseGame = () => {
    setGameState(prev => prev === 'playing' ? 'paused' : 'playing')
  }

  const resetGame = () => {
    setGameState('menu')
    setScore(0)
    setDistance(0)
    setCurrentScene(0)
    setSpeed(1)
    setHealth(3)
    setCollectedItems([])
    setCharacterPosition('center')
    setCharacterAction('running')
  }

  const currentSceneData = gameScenes[currentScene] || gameScenes[0]

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Game Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-pink-600 mb-6 glow-text">
          🏃‍♂️ Temple Run: Sahil's Future World
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
          Run through your future life! Collect blessings, avoid challenges, and discover your destiny
        </p>

        {/* Game Stats */}
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
          <div className="flex items-center space-x-6 text-lg">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>Score: {score.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-blue-500" />
              <span>Distance: {Math.floor(distance)}m</span>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-red-500" />
              <span>Lives: {health}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Game Container */}
      <div className="relative bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 rounded-3xl overflow-hidden shadow-2xl" style={{ height: '600px' }}>

        {/* Background Layers */}
        <div className="absolute inset-0">
          {/* Sky Layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-sky-300 to-blue-400">
            <div className="absolute inset-0 opacity-30">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 50}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Scene Background */}
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundPositionX: `${backgroundOffset}%`,
            }}
            animate={{
              backgroundPositionX: ['0%', '100%'],
            }}
            transition={{
              duration: 10 / speed,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-600 to-green-400">
              {/* Path */}
              <div className="absolute bottom-8 left-0 right-0 h-16 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 opacity-80">
                {/* Path markings */}
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 w-8 h-2 bg-white rounded-full opacity-60"
                    style={{
                      left: `${i * 10}%`,
                      transform: 'translateY(-50%)',
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Scene Elements */}
          <div className="absolute inset-0">
            {currentSceneData.characters.map((character, index) => (
              <motion.div
                key={character.name}
                className="absolute"
                style={{
                  [character.position === 'left' ? 'left' : character.position === 'right' ? 'right' : 'left']: '20%',
                  bottom: '120px',
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <motion.img
                  src={character.image}
                  alt={character.name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  animate={{
                    y: character.action === 'guide' ? [0, -10, 0] :
                       character.action === 'teach' ? [0, -5, 0] :
                       character.action === 'support' ? [0, -8, 0] :
                       character.action === 'grow' ? [1, 1.1, 1] :
                       character.action === 'welcome' ? [0, -6, 0] :
                       character.action === 'meditate' ? [0, -4, 0] : [0, 0, 0],
                    scale: character.action === 'grow' ? [1, 1.1, 1] : 1
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {character.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Collectibles */}
          <div className="absolute inset-0">
            {currentSceneData.collectibles.map((item, index) => (
              <motion.div
                key={item}
                className="absolute"
                style={{
                  left: `${20 + index * 15}%`,
                  bottom: '150px',
                }}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white text-lg shadow-lg">
                  {item === 'wisdom' ? '🧠' :
                   item === 'peace' ? '🕊️' :
                   item === 'enlightenment' ? '✨' :
                   item === 'love' ? '💕' :
                   item === 'support' ? '🤝' :
                   item === 'memories' ? '📸' :
                   item === 'blessings' ? '🙏' :
                   item === 'commitment' ? '💍' :
                   item === 'union' ? '💑' :
                   item === 'success' ? '🏆' :
                   item === 'growth' ? '📈' :
                   item === 'achievement' ? '🎯' :
                   item === 'warmth' ? '🏠' :
                   item === 'comfort' ? '🛋️' :
                   item === 'family' ? '👨‍👩‍👧' :
                   item === 'freedom' ? '🦅' :
                   item === 'luxury' ? '💎' :
                   item === 'adventure' ? '🗺️' :
                   item === 'serenity' ? '🌸' : '⭐'}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Character - Sahil */}
          <motion.div
            className="absolute bottom-16"
            style={{
              left: characterPosition === 'left' ? '30%' :
                    characterPosition === 'right' ? '70%' : '50%',
              transform: 'translateX(-50%)',
            }}
            animate={{
              y: characterAction === 'jumping' ? [0, -60, 0] :
                  characterAction === 'sliding' ? [0, 20, 0] : 0,
              scale: isInvulnerable ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: characterAction === 'jumping' ? 0.6 : 0.4,
              ease: 'easeOut',
            }}
          >
            <motion.div
              className="relative"
              animate={{
                x: [0, 5, -5, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: characterAction === 'running' ? Infinity : 0,
              }}
            >
              <img
                src="/static/images/sahil-solo1.jpg"
                alt="Sahil Running"
                className={`w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-white shadow-2xl ${
                  isInvulnerable ? 'filter brightness-150' : ''
                }`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
                Sahil Running! 🏃‍♂️
              </div>

              {/* Running particles */}
              {characterAction === 'running' && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <motion.div
                    className="w-2 h-2 bg-yellow-400 rounded-full"
                    animate={{ scale: [0, 1, 0], x: [-10, 10] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Game UI Overlay */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          {/* Scene Info */}
          <div className="bg-black bg-opacity-60 text-white p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-1">{currentSceneData.title}</h3>
            <p className="text-sm opacity-80">{currentSceneData.title}</p>
          </div>

          {/* Controls */}
          <div className="flex space-x-2">
            <button
              onClick={pauseGame}
              className="bg-white bg-opacity-90 p-3 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
            >
              {gameState === 'playing' ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            <button
              onClick={resetGame}
              className="bg-white bg-opacity-90 p-3 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Game Over Screen */}
        <AnimatePresence>
          {gameState === 'gameOver' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="bg-white p-8 rounded-2xl text-center max-w-md mx-4"
              >
                <h3 className="text-3xl font-bold text-red-600 mb-4">
                  Game Over! 💔
                </h3>
                <p className="text-lg mb-4">
                  Final Score: {score.toLocaleString()}
                </p>
                <p className="text-gray-600 mb-6">
                  You explored {currentScene + 1} scenes of your future life!
                </p>
                <div className="flex space-x-4 justify-center">
                  <button
                    onClick={startGame}
                    className="bg-pink-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-600 transition-colors"
                  >
                    Play Again
                  </button>
                  <button
                    onClick={resetGame}
                    className="bg-gray-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-600 transition-colors"
                  >
                    Back to Menu
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Menu */}
        <AnimatePresence>
          {gameState === 'menu' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white p-8 rounded-2xl text-center max-w-md mx-4"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  🏃‍♂️
                </motion.div>
                <h3 className="text-3xl font-bold text-pink-600 mb-4">
                  Ready to Run?
                </h3>
                <p className="text-gray-600 mb-6">
                  Run through your future life! Use A/D or Arrow Keys to move left/right, SPACE to jump, and S to slide.
                </p>
                <button
                  onClick={startGame}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-bold text-xl hover:shadow-lg transition-all"
                >
                  Start Your Journey! 🚀
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause Menu */}
        <AnimatePresence>
          {gameState === 'paused' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="bg-white p-6 rounded-2xl text-center"
              >
                <h3 className="text-2xl font-bold text-blue-600 mb-4">
                  Game Paused ⏸️
                </h3>
                <button
                  onClick={pauseGame}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                >
                  Resume Game
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg inline-block">
          <h4 className="text-lg font-bold text-gray-800 mb-4">🎮 Game Controls</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="bg-gray-100 p-2 rounded mb-1">A / ←</div>
              <div>Move Left</div>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 p-2 rounded mb-1">D / →</div>
              <div>Move Right</div>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 p-2 rounded mb-1">SPACE / ↑</div>
              <div>Jump</div>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 p-2 rounded mb-1">S / ↓</div>
              <div>Slide</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Collected Items Display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 text-center"
      >
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
          <h4 className="text-lg font-bold text-gray-800 mb-2">✨ Collected Blessings</h4>
          <div className="flex flex-wrap justify-center gap-2">
            {collectedItems.length > 0 ? (
              collectedItems.map((item, index) => (
                <span key={index} className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm">
                  {item}
                </span>
              ))
            ) : (
              <span className="text-gray-500">Run and collect blessings from your future life! 🌟</span>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
