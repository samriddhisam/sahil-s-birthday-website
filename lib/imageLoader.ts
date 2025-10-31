// Dynamic image loader utility
export interface DynamicImage {
  id: string
  url: string
  alt: string
  filename: string
  isActive: boolean
}

export interface ImageSegmentConfig {
  name: string
  displayName: string
  fallbackImage: string // Local fallback image path
  defaultImages: string[] // Default local images
}

// Image segment configurations
export const IMAGE_SEGMENTS: Record<string, ImageSegmentConfig> = {
  'hero-banner': {
    name: 'hero-banner',
    displayName: 'Hero Banner',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 09.01.28_d9a70c2b.jpg',
    defaultImages: ['/static/images/WhatsApp Image 2025-10-29 at 09.01.28_d9a70c2b.jpg']
  },
  'sahil-profile': {
    name: 'sahil-profile',
    displayName: 'Sahil Profile Images',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 09.01.28_d9a70c2b.jpg' , 
    defaultImages: ['/static/images/WhatsApp Image 2025-10-29 at 09.01.28_d9a70c2b.jpg']
  },
  'family-photos': {
    name: 'family-photos',
    displayName: 'Family Photos',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 09.07.42_eba11913.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.37_f648a7b9.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.42_eba11913.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.36_ea57c434.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.47_672606cf.jpg',
    ]
  },
  'friends-photos': {
    name: 'friends-photos',
    displayName: 'Friends Photos',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 09.07.40_6768d974.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.40_24a45a94.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.42_e0891f44.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.45_384da704.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.43_d1a41259.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.42_fc79e2af.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.43_5ea88397.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.42_a6c0ad31.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.42_08145d92.jpg'
     ]
  },
  'samriddhi-photos': {
    name: 'samriddhi-photos',
    displayName: 'Samriddhi Photos',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_0a6be4df.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_0a6be4df.jpg',
      '/static/images/Samriddhi2.jpg.jpg',
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_d65bcd5b.jpg',
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.35_f861e4b3.jpg',
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_2a9dcc45.jpg',
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.37_9013d6e9.jpg',
      '/static/images/WhatsApp Image 2025-10-23 at 11.32.36_8be12d27.jpg',
      '/static/images/Samriddhi1.jpg.jpg'
   ]
  },
  'spiritual-images': {
    name: 'spiritual-images',
    displayName: 'Spiritual Images',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 12.01.18_42622cb7.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 12.01.18_42622cb7.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.02.57_6ddec7a4.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.46_f95bbc52.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.29_c7b3c82d.jpg'
    ]
  },
  'dream-visuals': {
    name: 'dream-visuals',
    displayName: 'Dream Visuals',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 12.07.22_579f48a3.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 12.07.22_579f48a3.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.07.38_cee528b8.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.04.48_e77dc07a.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.04.21_fe80a206.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.06.34_5e57ee7e.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.07.06_d6c3672c.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.06.50_c0c26dff.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.09.55_582a1891.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.10.17_8dd1d7cb.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.10.28_19e12ec4.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.15_f370a144.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.50_e29ec8f8.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.04.06_c279ab1e.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.32_6cf4ab6b.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.02.31_06f7f0e7.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.52.14_07d21fad.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.01.45_6ffde9c5.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.01.34_76e26376.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.00.43_96d99aca.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.01.05_2ceb6023.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.52.14_07d21fad.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.06.02_6103200c.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.05.44_05513c80.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.25.53_8a0e3c0e.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.30.13_ba839f08.jpg' 
    ]
  },
  'work-images': {
    name: 'work-images',
    displayName: 'Work & Career Images',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 09.07.41_92e89f36.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.41_92e89f36.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.01.34_a33de970.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 09.07.46_9a6d97dc.jpg'
    ]
  },
  'travel-photos': {
    name: 'travel-photos',
    displayName: 'Travel Photos',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 12.03.15_f370a144.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.15_f370a144.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.50_e29ec8f8.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.04.06_c279ab1e.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.03.32_6cf4ab6b.jpg'
    ]
  },
  'wedding-photos': {
    name: 'wedding-photos',
    displayName: 'Wedding Photos',
    fallbackImage: '/static/images/WhatsApp Image 2025-10-29 at 12.01.45_6ffde9c5.jpg',
    defaultImages: [
      '/static/images/WhatsApp Image 2025-10-29 at 12.02.31_06f7f0e7.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.52.14_07d21fad.jpg',
      '/static/images/WhatsApp Image 2025-10-29 at 12.01.45_6ffde9c5.jpg'
    ]
  }
}

// Cache for dynamic images
let imageCache: Record<string, DynamicImage[]> = {}
let cacheTimestamp = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

/**
 * Get images for a specific segment
 * Falls back to default local images if dynamic loading fails
 */
export async function getSegmentImages(segmentName: string): Promise<string[]> {
  try {
    const segment = IMAGE_SEGMENTS[segmentName]
    if (!segment) {
      console.warn(`Unknown image segment: ${segmentName}`)
      // Return the first available segment's images as fallback
      const firstSegment = Object.values(IMAGE_SEGMENTS)[0]
      return firstSegment ? firstSegment.defaultImages : ['/static/images/sahil-solo1.jpg']
    }

    try {
      // Try to load dynamic images first
      const dynamicImages = await loadDynamicImages(segmentName)
      if (dynamicImages && dynamicImages.length > 0) {
        return dynamicImages.map(img => img.url).filter(url => url)
      }
    } catch (error) {
      console.warn(`Failed to load dynamic images for ${segmentName}:`, error)
    }

    // Fall back to default local images
    return segment.defaultImages || ['/static/images/sahil-solo1.jpg']
  } catch (error) {
    console.error(`Critical error in getSegmentImages for ${segmentName}:`, error)
    // Ultimate fallback
    return ['/static/images/sahil-solo1.jpg']
  }
}

/**
 * Get a single image for a segment (first available or fallback)
 */
export async function getSegmentImage(segmentName: string, index: number = 0): Promise<string> {
  try {
    const images = await getSegmentImages(segmentName)
    const segment = IMAGE_SEGMENTS[segmentName]
    
    if (images && images.length > index && images[index]) {
      return images[index]
    }
    
    // Try first image if index is out of bounds
    if (images && images.length > 0 && images[0]) {
      return images[0]
    }
    
    // Fallback to segment's default
    if (segment?.fallbackImage) {
      return segment.fallbackImage
    }
    
    // Ultimate fallback
    return '/static/images/sahil-solo1.jpg'
  } catch (error) {
    console.error(`Error getting segment image for ${segmentName}[${index}]:`, error)
    // Ultimate fallback
    return '/static/images/sahil-solo1.jpg'
  }
}

/**
 * Load dynamic images from the API
 * Uses caching to avoid frequent API calls
 */
async function loadDynamicImages(segmentName: string): Promise<DynamicImage[]> {
  try {
    const now = Date.now()
    
    // Check cache first
    try {
      if (imageCache[segmentName] && (now - cacheTimestamp) < CACHE_DURATION) {
        return imageCache[segmentName] || []
      }
    } catch (cacheError) {
      console.warn(`Cache error for ${segmentName}:`, cacheError)
      // Clear corrupted cache
      imageCache = {}
      cacheTimestamp = 0
    }

    try {
      // Only try to load from API if we're in the browser
      if (typeof window === 'undefined') {
        return []
      }

      // Add timeout to prevent hanging requests
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

      const response = await fetch(`/api/images?segment=${encodeURIComponent(segmentName)}`, {
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
        }
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid API response format')
      }

      const images: DynamicImage[] = Array.isArray(data.images) ? data.images : []

      // Validate image objects
      const validImages = images.filter(img => 
        img && 
        typeof img === 'object' && 
        typeof img.url === 'string' && 
        img.url.length > 0
      )

      // Update cache only with valid data
      try {
        imageCache[segmentName] = validImages
        cacheTimestamp = now
      } catch (cacheWriteError) {
        console.warn(`Failed to update cache for ${segmentName}:`, cacheWriteError)
      }

      return validImages
    } catch (fetchError) {
      const fe = fetchError as any
      if (fe && fe.name === 'AbortError') {
        console.warn(`Request timeout for ${segmentName}`)
      } else {
        console.warn(`Failed to fetch dynamic images for ${segmentName}:`, fe)
      }
      return []
    }
  } catch (error) {
    console.error(`Critical error in loadDynamicImages for ${segmentName}:`, error)
    return []
  }
}

/**
 * Clear the image cache (useful after uploads)
 */
export function clearImageCache() {
  try {
    imageCache = {}
    cacheTimestamp = 0
  } catch (error) {
    console.error('Error clearing image cache:', error)
  }
}

/**
 * Get all available segments
 */
export function getAllSegments(): ImageSegmentConfig[] {
  try {
    return Object.values(IMAGE_SEGMENTS) || []
  } catch (error) {
    console.error('Error getting all segments:', error)
    return []
  }
}
