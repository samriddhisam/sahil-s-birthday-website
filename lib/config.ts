/**
 * Central Configuration for "25 Years of Bliss" Website
 * All site content, galleries, dreams, messages, and media sources
 */

export interface GalleryImage {
  src: string
  caption: string
}

export interface Gallery {
  id: string
  title: string
  emoji: string
  description: string
  images: GalleryImage[]
  xpReward: number
  badgeTitle: string
}

export interface Dream {
  id: string
  title: string
  emoji: string
  description: string
  images: GalleryImage[]
  xpReward: number
  badgeTitle: string
}

export interface SiteConfig {
  siteName: string
  recipientName: string
  age: number
  createdBy: string
  
  // Hero content
  heroTitle: string
  heroSubtitle: string
  heroMessage: string
  
  // Portrait
  portraitImage: string
  
  // Navigation
  navItems: {
    label: string
    href: string
    dropdown?: { label: string; href: string }[]
  }[]
  
  // Galleries
  galleries: Gallery[]
  
  // Dreams
  dreams: Dream[]
  
  // Messages for console
  messages: string[]
  
  // Level-up messages
  levelUpMessages: {
    [key: number]: {
      from: string
      message: string
    }
  }
  
  // Audio/Music
  backgroundMusicUrl: string
  bellSoundUrl: string
  
  // Gamification
  xpPerGallery: number
  xpPerDream: number
  xpPerInteraction: number
  
  // Level thresholds
  levelThresholds: {
    level: number
    xp: number
    title: string
  }[]
}

export const siteConfig: SiteConfig = {
  siteName: "25 Years of Bliss",
  recipientName: "Sahil",
  age: 25,
  createdBy: "Samriddhi",
  
  heroTitle: "Happy 25th Birthday, Sahil! 🎉",
  heroSubtitle: "Here's to 25 years of your light — the world feels warmer because of you.",
  heroMessage: "May every dream find its wings. ✨",
  
  portraitImage: "/static/images/portrait.jpg",
  
  navItems: [
    { label: "Home", href: "/" },
    {
      label: "25 Years Flashback",
      href: "/flashback",
      dropdown: [
        { label: "Spirituality", href: "/flashback#spirituality" },
        { label: "Samriddhi", href: "/flashback#samriddhi" },
        { label: "Family", href: "/flashback#family" },
        { label: "Work", href: "/flashback#work" },
        { label: "Friends", href: "/flashback#friends" },
        { label: "Sahil Himself", href: "/flashback#sahil" },
      ]
    },
    { label: "Dreams", href: "/dreams" },
    { label: "Devotional", href: "/devotional" },
    { label: "Mood Galaxy", href: "/mood-galaxy" },
    { label: "Chess", href: "/chess" },
  ],
  
  galleries: [
    {
      id: "spirituality",
      title: "Spirituality",
      emoji: "🙏",
      description: "Your spiritual journey and connection with the divine",
      xpReward: 30,
      badgeTitle: "Spiritual Seeker",
      images: [
        { src: "/static/images/WhatsApp Image 2025-01-30 at 16.47.22_7a6cf6fc.jpg", caption: "Blessed moments" },
        { src: "/static/images/WhatsApp Image 2025-01-30 at 16.47.20_9dae5c12.jpg", caption: "Divine connection" },
        { src: "/static/images/WhatsApp Image 2025-01-30 at 16.47.21_dd98f558.jpg", caption: "Inner peace" },
        { src: "/static/images/WhatsApp Image 2025-01-30 at 16.47.20_0b43b09c.jpg", caption: "Spiritual awakening" },
        { src: "/static/images/WhatsApp Image 2025-01-30 at 16.47.21_7f2f36f7.jpg", caption: "Sacred journey" },
      ]
    },
    {
      id: "samriddhi",
      title: "Me (Samriddhi)",
      emoji: "💕",
      description: "Our beautiful journey together, from strangers to soulmates",
      xpReward: 30,
      badgeTitle: "Love Keeper",
      images: [
        { src: "/static/images/Samriddhi1.jpg", caption: "Forever together" },
        { src: "/static/images/Samriddhi2.jpg.jpg", caption: "Our moments" },
        { src: "/static/images/Samriddhi3.jpg", caption: "Love eternal" },
        { src: "/static/images/Samriddhi4.jpg", caption: "Beautiful us" },
        { src: "/static/images/Samriddhi5.jpg", caption: "Heartbeats" },
      ]
    },
    {
      id: "family",
      title: "Family",
      emoji: "👨‍👩‍👧‍👦",
      description: "The love and warmth of family bonds",
      xpReward: 30,
      badgeTitle: "Family Champion",
      images: [
        { src: "/static/images/Family1.jpg", caption: "Family first" },
        { src: "/static/images/Family2.jpg", caption: "Together forever" },
        { src: "/static/images/Family3.jpg", caption: "Love multiplied" },
        { src: "/static/images/Family4.jpg", caption: "Home is here" },
        { src: "/static/images/Family5.jpg", caption: "Blessed bonds" },
      ]
    },
    {
      id: "work",
      title: "Work",
      emoji: "💼",
      description: "Your professional journey and achievements",
      xpReward: 30,
      badgeTitle: "Career Star",
      images: [
        { src: "/static/images/Work1.jpg", caption: "Dedicated professional" },
        { src: "/static/images/Work2.jpg", caption: "Excellence in action" },
        { src: "/static/images/Work3.jpg", caption: "Making impact" },
        { src: "/static/images/Work4.jpg", caption: "Team success" },
        { src: "/static/images/Work5.jpg", caption: "Building dreams" },
      ]
    },
    {
      id: "friends",
      title: "Friends",
      emoji: "👥",
      description: "The friends who became family",
      xpReward: 30,
      badgeTitle: "Friendship Hero",
      images: [
        { src: "/static/images/Friends1.jpg", caption: "True friends" },
        { src: "/static/images/Friends2.jpg", caption: "Brotherhood" },
        { src: "/static/images/Friends3.jpg", caption: "Memories made" },
        { src: "/static/images/Friends4.jpg", caption: "Laughter shared" },
        { src: "/static/images/Friends5.jpg", caption: "Forever squad" },
      ]
    },
    {
      id: "sahil",
      title: "Sahil Himself",
      emoji: "⭐",
      description: "Your journey, your growth, your light",
      xpReward: 30,
      badgeTitle: "Self Explorer",
      images: [
        { src: "/static/images/Sahil1.jpg", caption: "Your light" },
        { src: "/static/images/Sahil2.jpg", caption: "Being you" },
        { src: "/static/images/Sahil3.jpg", caption: "Your smile" },
        { src: "/static/images/Sahil4.jpg", caption: "Growing strong" },
        { src: "/static/images/Sahil5.jpg", caption: "Simply perfect" },
      ]
    },
  ],
  
  dreams: [
    {
      id: "dream-home",
      title: "Dream Home",
      emoji: "🏡",
      description: "A place of warmth, love, and endless memories",
      xpReward: 50,
      badgeTitle: "Home Dreamer",
      images: [
        { src: "/static/images/dream-home-1.jpg", caption: "Your sanctuary" },
        { src: "/static/images/dream-home-2.jpg", caption: "Where love lives" },
        { src: "/static/images/dream-home-3.jpg", caption: "Paradise found" },
      ]
    },
    {
      id: "dream-cars",
      title: "Dream Cars",
      emoji: "🚗",
      description: "The vehicles that will carry you to new adventures",
      xpReward: 50,
      badgeTitle: "Car Enthusiast",
      images: [
        { src: "/static/images/dream-car-1.jpg", caption: "Speed and style" },
        { src: "/static/images/dream-car-2.jpg", caption: "Luxury rides" },
        { src: "/static/images/dream-car-3.jpg", caption: "Road to dreams" },
      ]
    },
    {
      id: "dream-bikes",
      title: "Dream Bikes",
      emoji: "🏍️",
      description: "Freedom on two wheels",
      xpReward: 50,
      badgeTitle: "Bike Lover",
      images: [
        { src: "/static/images/dream-bike-1.jpg", caption: "Wind in your hair" },
        { src: "/static/images/dream-bike-2.jpg", caption: "Ultimate freedom" },
        { src: "/static/images/dream-bike-3.jpg", caption: "Adventure awaits" },
      ]
    },
    {
      id: "dream-travel",
      title: "Dream Travel",
      emoji: "✈️",
      description: "The world awaits your footprints",
      xpReward: 50,
      badgeTitle: "World Explorer",
      images: [
        { src: "/static/images/dream-travel-1.jpg", caption: "Wanderlust fulfilled" },
        { src: "/static/images/dream-travel-2.jpg", caption: "Adventures ahead" },
        { src: "/static/images/dream-travel-3.jpg", caption: "Journey begins" },
      ]
    },
    {
      id: "wedding",
      title: "Wedding Dreams",
      emoji: "💍",
      description: "The day we become one, forever",
      xpReward: 50,
      badgeTitle: "Forever Partner",
      images: [
        { src: "/static/images/wedding-1.jpg", caption: "Our forever" },
        { src: "/static/images/wedding-2.jpg", caption: "Eternal vows" },
        { src: "/static/images/wedding-3.jpg", caption: "Together always" },
      ]
    },
    {
      id: "dream-peace",
      title: "Dream of Peace",
      emoji: "🕉️",
      description: "Inner peace and spiritual fulfillment",
      xpReward: 50,
      badgeTitle: "Peace Seeker",
      images: [
        { src: "/static/images/peace-1.jpg", caption: "Inner harmony" },
        { src: "/static/images/peace-2.jpg", caption: "Spiritual bliss" },
        { src: "/static/images/peace-3.jpg", caption: "Meditation mastery" },
      ]
    },
  ],
  
  messages: [
    "You are loved beyond measure 💕",
    "Every moment with you is a gift 🎁",
    "Your smile lights up my world ✨",
    "Together, we are unstoppable 💪",
    "You make life beautiful 🌸",
    "Forever grateful for you 🙏",
    "You are my yesterday, today, and tomorrow ⏳",
    "In you, I found my home 🏡",
    "Your happiness is my mission 🎯",
    "Zindagi aur kuch bhi nahi, teri meri kahani hai 💖",
  ],
  
  levelUpMessages: {
    1: {
      from: "Mummy & Papa",
      message: "Dear Chottu, Mummy Papa loves you more than anything in the world. You are the apple of their eyes and they are super proud to see the person you are."
    },
    2: {
      from: "Surbhi",
      message: "Dear Sahil, You are the warmest person I ever met. You are genuine, kind and listens to my stuff, which makes me feel loved. You are kindest and loveliest that the world will ever have."
    },
    3: {
      from: "Chirag",
      message: "Dear Sahil, You have explicit knowledge on various topics and we used to discuss all of it taking tea at 3 AM in cold winters of Jaipur. I miss those moment and a genuine friend as You."
    },
    4: {
      from: "Nikhil",
      message: "Sahil mere bhai, from worst of moments to the happiest of ones, you are my constant."
    },
    5: {
      from: "Samriddhi",
      message: "Dear lifeline, You were my yesterday, you are my today and you will be my future. From strangers to lovers to husband and wife, you are my wholesome. Even when all of these will get lost, I will accompany you eternally even after death."
    }
  },
  
  backgroundMusicUrl: "https://www.youtube.com/watch?v=w2U-05DV_PI",
  bellSoundUrl: "/sounds/temple-bell.mp3",
  
  xpPerGallery: 30,
  xpPerDream: 50,
  xpPerInteraction: 20,
  
  levelThresholds: [
    { level: 0, xp: 0, title: 'Journey Begins' },
    { level: 1, xp: 100, title: 'Memory Keeper' },
    { level: 2, xp: 250, title: 'Dream Seeker' },
    { level: 3, xp: 500, title: 'Love Explorer' },
    { level: 4, xp: 750, title: 'Life Adventurer' },
    { level: 5, xp: 1000, title: 'Heart Guardian' },
  ]
}

export default siteConfig

