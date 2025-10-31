/**
 * Badge and Gamification System
 * Handles XP tracking, badge unlocking, and localStorage persistence
 */

'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { siteConfig } from './config'

export interface Badge {
  id: string
  title: string
  description: string
  emoji: string
  unlockedAt?: Date
}

interface GameState {
  xp: number
  currentLevel: number
  badges: Badge[]
  unlockedGalleries: string[]
  unlockedDreams: string[]
  
  // Actions
  addXP: (amount: number) => void
  unlockBadge: (badge: Badge) => void
  unlockGallery: (galleryId: string) => void
  unlockDream: (dreamId: string) => void
  getCurrentLevel: () => { level: number; xp: number; title: string }
  resetProgress: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      currentLevel: 0,
      badges: [],
      unlockedGalleries: [],
      unlockedDreams: [],

      addXP: (amount: number) => {
        set((state) => {
          const newXP = state.xp + amount
          const newLevel = calculateLevel(newXP)
          return {
            xp: newXP,
            currentLevel: newLevel
          }
        })
      },

      unlockBadge: (badge: Badge) => {
        set((state) => {
          // Check if badge already exists
          if (state.badges.some(b => b.id === badge.id)) {
            return state
          }
          
          return {
            badges: [...state.badges, { ...badge, unlockedAt: new Date() }]
          }
        })
      },

      unlockGallery: (galleryId: string) => {
        set((state) => {
          if (state.unlockedGalleries.includes(galleryId)) {
            return state
          }
          
          const gallery = siteConfig.galleries.find(g => g.id === galleryId)
          if (gallery) {
            // Add XP and badge
            const newXP = state.xp + gallery.xpReward
            const newLevel = calculateLevel(newXP)
            const newBadge: Badge = {
              id: `gallery-${galleryId}`,
              title: gallery.badgeTitle,
              description: `Explored ${gallery.title}`,
              emoji: gallery.emoji,
              unlockedAt: new Date()
            }
            
            return {
              xp: newXP,
              currentLevel: newLevel,
              unlockedGalleries: [...state.unlockedGalleries, galleryId],
              badges: [...state.badges, newBadge]
            }
          }
          
          return state
        })
      },

      unlockDream: (dreamId: string) => {
        set((state) => {
          if (state.unlockedDreams.includes(dreamId)) {
            return state
          }
          
          const dream = siteConfig.dreams.find(d => d.id === dreamId)
          if (dream) {
            const newXP = state.xp + dream.xpReward
            const newLevel = calculateLevel(newXP)
            const newBadge: Badge = {
              id: `dream-${dreamId}`,
              title: dream.badgeTitle,
              description: `Unlocked ${dream.title}`,
              emoji: dream.emoji,
              unlockedAt: new Date()
            }
            
            return {
              xp: newXP,
              currentLevel: newLevel,
              unlockedDreams: [...state.unlockedDreams, dreamId],
              badges: [...state.badges, newBadge]
            }
          }
          
          return state
        })
      },

      getCurrentLevel: () => {
        const { xp } = get()
        const levelInfo = calculateLevelInfo(xp)
        return levelInfo
      },

      resetProgress: () => {
        set({
          xp: 0,
          currentLevel: 0,
          badges: [],
          unlockedGalleries: [],
          unlockedDreams: []
        })
      }
    }),
    {
      name: '25-years-bliss-game-state',
    }
  )
)

function calculateLevel(xp: number): number {
  const thresholds = siteConfig.levelThresholds
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i].xp) {
      return thresholds[i].level
    }
  }
  return 0
}

function calculateLevelInfo(xp: number): { level: number; xp: number; title: string } {
  const thresholds = siteConfig.levelThresholds
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i].xp) {
      return thresholds[i]
    }
  }
  return thresholds[0]
}

// Predefined special badges
export const specialBadges = {
  chessmaster: {
    id: 'chess-master',
    title: 'Chess Master',
    description: 'Defeated the AI in chess',
    emoji: '♔'
  },
  moodexplorer: {
    id: 'mood-explorer',
    title: 'Mood Explorer',
    description: 'Explored all moods in Mood Galaxy',
    emoji: '🌌'
  },
  devotee: {
    id: 'devotee',
    title: 'Devotee',
    description: 'Offered Namaskaram',
    emoji: '🙏'
  },
  heartcollector: {
    id: 'heart-collector',
    title: 'Heart Collector',
    description: 'Collected 25 floating hearts',
    emoji: '💖'
  },
  completionist: {
    id: 'completionist',
    title: 'Completionist',
    description: 'Unlocked everything!',
    emoji: '🏆'
  }
}

