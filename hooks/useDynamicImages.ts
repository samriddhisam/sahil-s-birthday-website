import { useState, useEffect } from 'react'
import { getSegmentImages, getSegmentImage, IMAGE_SEGMENTS } from '@/lib/imageLoader'

/**
 * Hook to get multiple images for a segment
 */
export function useDynamicImages(segmentName: string) {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadImages() {
      try {
        if (!segmentName || typeof segmentName !== 'string') {
          throw new Error('Invalid segment name')
        }

        setLoading(true)
        setError(null)
        
        const segmentImages = await getSegmentImages(segmentName)
        
        if (segmentImages && Array.isArray(segmentImages) && segmentImages.length > 0) {
          setImages(segmentImages)
        } else {
          // Fallback to default images
          const segment = IMAGE_SEGMENTS[segmentName]
          if (segment && segment.defaultImages) {
            setImages(segment.defaultImages)
          } else {
            setImages(['/static/images/sahil-solo1.jpg'])
          }
        }
      } catch (err) {
        console.error(`Error loading images for segment ${segmentName}:`, err)
        setError(err instanceof Error ? err.message : 'Failed to load images')
        
        // Fallback to default images
        try {
          const segment = IMAGE_SEGMENTS[segmentName]
          if (segment && segment.defaultImages) {
            setImages(segment.defaultImages)
          } else {
            setImages(['/static/images/sahil-solo1.jpg'])
          }
        } catch (fallbackErr) {
          console.error('Error loading fallback images:', fallbackErr)
          setImages(['/static/images/sahil-solo1.jpg'])
        }
      } finally {
        setLoading(false)
      }
    }

    if (segmentName) {
      loadImages()
    } else {
      setLoading(false)
      setImages(['/static/images/sahil-solo1.jpg'])
    }
  }, [segmentName])

  return { images, loading, error }
}

/**
 * Hook to get a single image for a segment
 */
export function useDynamicImage(segmentName: string, index: number = 0) {
  const [image, setImage] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadImage() {
      try {
        if (!segmentName || typeof segmentName !== 'string') {
          throw new Error('Invalid segment name')
        }

        if (typeof index !== 'number' || index < 0) {
          throw new Error('Invalid image index')
        }

        setLoading(true)
        setError(null)
        
        const segmentImage = await getSegmentImage(segmentName, index)
        
        if (segmentImage && typeof segmentImage === 'string' && segmentImage.length > 0) {
          setImage(segmentImage)
        } else {
          // Fallback to default image
          const segment = IMAGE_SEGMENTS[segmentName]
          if (segment && segment.fallbackImage) {
            setImage(segment.fallbackImage)
          } else {
            setImage('/static/images/sahil-solo1.jpg')
          }
        }
      } catch (err) {
        console.error(`Error loading image for segment ${segmentName}[${index}]:`, err)
        setError(err instanceof Error ? err.message : 'Failed to load image')
        
        // Fallback to default image
        try {
          const segment = IMAGE_SEGMENTS[segmentName]
          if (segment && segment.fallbackImage) {
            setImage(segment.fallbackImage)
          } else {
            setImage('/static/images/sahil-solo1.jpg')
          }
        } catch (fallbackErr) {
          console.error('Error loading fallback image:', fallbackErr)
          setImage('/static/images/sahil-solo1.jpg')
        }
      } finally {
        setLoading(false)
      }
    }

    if (segmentName) {
      loadImage()
    } else {
      setLoading(false)
      setImage('/static/images/sahil-solo1.jpg')
    }
  }, [segmentName, index])

  return { image, loading, error }
}

/**
 * Hook to manage image cache and refresh
 */
export function useImageManager() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const refreshImages = () => {
    try {
      setRefreshTrigger(prev => prev + 1)
      // Clear cache when refreshing
      import('@/lib/imageLoader').then(({ clearImageCache }) => {
        clearImageCache()
      }).catch(err => {
        console.error('Error clearing image cache:', err)
      })
    } catch (err) {
      console.error('Error refreshing images:', err)
    }
  }

  return { refreshImages, refreshTrigger }
}
