'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useDynamicImage } from '@/hooks/useDynamicImages'

interface DynamicImageProps {
  segment: string
  index?: number
  alt?: string
  className?: string
  fallbackSrc?: string
  [key: string]: any // Allow other img props
}

export default function DynamicImage({ 
  segment, 
  index = 0, 
  alt, 
  className = '', 
  fallbackSrc = '/static/images/sahil-solo1.jpg',
  ...props 
}: DynamicImageProps) {
  const { image, loading, error } = useDynamicImage(segment, index)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [currentSrc, setCurrentSrc] = useState('')

  // Determine the source with multiple fallbacks
  const determineSrc = (): string => {
    try {
      if (imgError && fallbackSrc) {
        return fallbackSrc
      }
      if (image && image.length > 0) {
        return image
      }
      if (fallbackSrc) {
        return fallbackSrc
      }
      return '/static/images/sahil-solo1.jpg'
    } catch (err) {
      console.error('Error determining image source:', err)
      return '/static/images/sahil-solo1.jpg'
    }
  }

  const finalSrc = determineSrc()
  const finalAlt = alt || `${segment} image ${index + 1}`

  // Reset loading states when image changes
  useEffect(() => {
    try {
      setImgLoaded(false)
      setImgError(false)
      setCurrentSrc(finalSrc)
    } catch (err) {
      console.error('Error resetting image states:', err)
    }
  }, [image, finalSrc])

  // Handle image load error with retry
  const handleImageError = () => {
    try {
      console.warn(`Image failed to load: ${currentSrc}`)
      
      if (retryCount < 2 && currentSrc !== fallbackSrc) {
        // Try fallback image
        setRetryCount(prev => prev + 1)
        setCurrentSrc(fallbackSrc)
        setImgError(false)
        setImgLoaded(false)
      } else {
        // Final error state
        setImgError(true)
        setImgLoaded(true)
      }
    } catch (err) {
      console.error('Error handling image error:', err)
      setImgError(true)
      setImgLoaded(true)
    }
  }

  const handleImageLoad = () => {
    try {
      setImgLoaded(true)
      setImgError(false)
    } catch (err) {
      console.error('Error handling image load:', err)
    }
  }

  if (loading && !image) {
    return (
      <div className={`bg-gray-200 animate-pulse flex items-center justify-center ${className}`}>
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!imgLoaded && !imgError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="text-gray-400 text-sm">Loading...</div>
        </div>
      )}
      
      <motion.img
        src={currentSrc || finalSrc}
        alt={finalAlt}
        className={`${imgLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 w-full h-full object-cover`}
        onLoad={handleImageLoad}
        onError={handleImageError}
        initial={{ opacity: 0 }}
        animate={{ opacity: imgLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        {...props}
      />
      
      {imgError && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-gray-500 text-sm text-center p-4">
            <div className="mb-2">🖼️</div>
            <div>Image not available</div>
            <div className="text-xs mt-1">Using fallback</div>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Gallery component for displaying multiple dynamic images
 */
interface DynamicImageGalleryProps {
  segment: string
  maxImages?: number
  className?: string
  imageClassName?: string
  alt?: string
}

export function DynamicImageGallery({ 
  segment, 
  maxImages = 10, 
  className = '',
  imageClassName = '',
  alt 
}: DynamicImageGalleryProps) {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadImages() {
      try {
        setLoading(true)
        setError(null)

        // Add timeout for the request
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000)

        const response = await fetch(`/api/images?segment=${encodeURIComponent(segment)}`, {
          signal: controller.signal
        })

        clearTimeout(timeoutId)

        if (response.ok) {
          const data = await response.json()
          
          if (data && Array.isArray(data.images)) {
            const validImages = data.images
              .map((img: any) => img?.url)
              .filter((url: string) => url && typeof url === 'string')
            
            setImages(validImages)
          } else {
            // Fallback to local images if API doesn't return valid data
            const { getSegmentImages } = await import('@/lib/imageLoader')
            const fallbackImages = await getSegmentImages(segment)
            setImages(fallbackImages)
          }
        } else {
          throw new Error(`API returned ${response.status}`)
        }
      } catch (fetchError) {
        console.warn(`Failed to load gallery for ${segment}:`, fetchError)
        setError('Failed to load images')
        
        // Try to load fallback images
        try {
          const { getSegmentImages } = await import('@/lib/imageLoader')
          const fallbackImages = await getSegmentImages(segment)
          setImages(fallbackImages || ['/static/images/sahil-solo1.jpg'])
        } catch (fallbackError) {
          console.error(`Failed to load fallback images for ${segment}:`, fallbackError)
          setImages(['/static/images/sahil-solo1.jpg'])
        }
      } finally {
        setLoading(false)
      }
    }

    if (segment) {
      loadImages()
    }
  }, [segment])

  if (loading) {
    return (
      <div className={`grid gap-4 ${className}`}>
        {Array.from({ length: Math.min(3, maxImages) }).map((_, i) => (
          <div key={i} className={`bg-gray-200 animate-pulse ${imageClassName} min-h-32`}>
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
              Loading...
            </div>
          </div>
        ))}
      </div>
    )
  }

  const displayImages = images.slice(0, maxImages)

  if (displayImages.length === 0) {
    return (
      <div className={`grid gap-4 ${className}`}>
        <div className={`bg-gray-100 flex items-center justify-center ${imageClassName} min-h-32`}>
          <div className="text-gray-500 text-center p-4">
            <div className="mb-2">🖼️</div>
            <div>No images available</div>
            {error && <div className="text-xs mt-1">{error}</div>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`grid gap-4 ${className}`}>
      {displayImages.map((src, index) => (
        <DynamicImage
          key={`${segment}-${index}`}
          segment={segment}
          index={index}
          alt={alt || `${segment} image ${index + 1}`}
          className={imageClassName}
          fallbackSrc="/static/images/sahil-solo1.jpg"
        />
      ))}
    </div>
  )
}
