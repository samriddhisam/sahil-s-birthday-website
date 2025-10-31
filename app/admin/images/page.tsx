'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  Eye, 
  Plus, 
  LogOut,
  Search,
  Grid,
  List
} from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'

interface Image {
  id: string
  filename: string
  originalName: string
  url: string
  alt: string
  size: number
  uploadedAt: string
  uploadedBy: {
    name: string
    email: string
  }
}

interface ImageSegment {
  id: string
  name: string
  displayName: string
  description: string
  maxImages: number
  images: Image[]
}

const MOCK_SEGMENTS = [
  {
    id: 'spirituality',
    name: 'spirituality',
    displayName: 'Spirituality Images',
    description: 'Spiritual and religious images',
    maxImages: 10,
    images: []
  },
  {
    id: 'family',
    name: 'family',
    displayName: 'Family Photos',
    description: 'Family memories and photos',
    maxImages: 20,
    images: []
  },
  {
    id: 'samriddhi',
    name: 'samriddhi',
    displayName: 'Samriddhi Photos',
    description: 'Photos of Samriddhi and couple',
    maxImages: 10,
    images: []
  },
  {
    id: 'friends',
    name: 'friends',
    displayName: 'Friends Photos',
    description: 'Photos with friends',
    maxImages: 15,
    images: []
  },
  {
    id: 'you',
    name: 'you',
    displayName: 'Sahil\'s Photos',
    description: 'Sahil\'s profile and solo photos',
    maxImages: 10,
    images: []
  },
  {
    id: 'work',
    name: 'work',
    displayName: 'Work Images',
    description: 'Professional and work photos',
    maxImages: 10,
    images: []
  },
  {
    id: 'dream-visuals',
    name: 'dream-visuals',
    displayName: 'Dream Visuals',
    description: 'Future dreams and aspirations',
    maxImages: 15,
    images: []
  },
  {
    id: 'home',
    name: 'home',
    displayName: 'Dream Home',
    description: 'Dream home images',
    maxImages: 10,
    images: []
  },
  {
    id: 'cars',
    name: 'cars',
    displayName: 'Dream Cars',
    description: 'Dream car images',
    maxImages: 10,
    images: []
  },
  {
    id: 'bikes',
    name: 'bikes',
    displayName: 'Dream Bikes',
    description: 'Dream bike images',
    maxImages: 10,
    images: []
  },
  {
    id: 'travel',
    name: 'travel',
    displayName: 'Dream Travel',
    description: 'Travel and adventure photos',
    maxImages: 20,
    images: []
  },
  {
    id: 'marriage',
    name: 'marriage',
    displayName: 'Wedding Photos',
    description: 'Wedding ceremony images',
    maxImages: 10,
    images: []
  },
  {
    id: 'peace',
    name: 'peace',
    displayName: 'Dream of Peace',
    description: 'Peace and spirituality images',
    maxImages: 10,
    images: []
  }
]

export default function AdminImagesPage() {
  const router = useRouter()
  const [segments, setSegments] = useState<ImageSegment[]>(MOCK_SEGMENTS)
  const [loading, setLoading] = useState(false)
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadingSegmentId, setUploadingSegmentId] = useState<string | null>(null)
  const [previewImage, setPreviewImage] = useState<Image | null>(null)

  // Check admin session from localStorage
  useEffect(() => {
    try {
      const storedSession = localStorage.getItem('admin_session')
      if (!storedSession) {
        router.push('/admin/login')
        return
      }
      const parsed = JSON.parse(storedSession)
      if (parsed.expires <= Date.now()) {
        localStorage.removeItem('admin_session')
        router.push('/admin/login')
      }
    } catch (error) {
      router.push('/admin/login')
    }
  }, [router])

  // Load images from API (filesystem/DB fallback handled server-side)
  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/images', { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load images')
      const data = await res.json()
      let segmentMap: Record<string, any[]> = data?.segments || {}

      // Fallback: if empty, query each segment via /api/upload?segmentName=...
      if (!segmentMap || Object.keys(segmentMap).length === 0) {
        const entries = await Promise.all(
          MOCK_SEGMENTS.map(async (seg) => {
            try {
              const r = await fetch(`/api/upload?segmentName=${encodeURIComponent(seg.name)}`, { cache: 'no-store' })
              if (!r.ok) return [seg.name, [] as any[]] as const
              const j = await r.json().catch(() => ({ images: [] }))
              return [seg.name, (j.images || []) as any[]] as const
            } catch {
              return [seg.name, [] as any[]] as const
            }
          })
        )
        segmentMap = Object.fromEntries(entries)
      }

      // Map API results into our known UI segments
      const updated = MOCK_SEGMENTS.map(seg => ({
        ...seg,
        images: (segmentMap[seg.name] || []) as any[],
      }))
      setSegments(updated)
    } catch (error) {
      toast.error('Failed to load data')
      console.error('Error fetching data:', error)
      // fallback: keep existing state
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // File upload handler
  const onDrop = useCallback(async (acceptedFiles: File[], segmentName: string) => {
    const file = acceptedFiles[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)
    formData.append('segmentName', segmentName)

    try {
      setLoading(true)
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Upload failed')
      }

      const result = await response.json()
      toast.success('Image uploaded successfully!')

      // Optimistically update the local state for instant count update
      try {
        const img = result?.image
        if (img?.url && segmentName) {
          setSegments(prev => prev.map(s => {
            if (s.name === segmentName) {
              const nextImages = [...(s.images as any[]), img]
              return { ...s, images: nextImages }
            }
            return s
          }))
        }
      } catch {}

      // Re-fetch to reconcile with server
      await fetchData()
      setShowUploadModal(false)
      setUploadingSegmentId(null)
    } catch (error: any) {
      toast.error(error.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }, [fetchData])

  // Delete image
  const deleteImage = async (imageUrl: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const response = await fetch(`/api/upload?url=${encodeURIComponent(imageUrl)}` , {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Delete failed')

      toast.success('Image deleted successfully!')
      await fetchData()
    } catch (error) {
      toast.error('Failed to delete image')
    }
  }

  const session = { user: { name: 'Admin', email: 'admin@sahil-birthday.com', role: 'ADMIN' } }

  if (loading && !segments.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Image Management</h1>
                <p className="text-gray-600">Manage website images by segments</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{session.user.name}</p>
                <p className="text-xs text-gray-500">{session.user.email}</p>
              </div>
              <button
                onClick={() => {
                  localStorage.removeItem('admin_session')
                  router.push('/admin/login')
                }}
                className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info Message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <p className="text-blue-800 text-lg">
            📁 <strong>Upload Instructions:</strong> Use the upload buttons below, or manually place images in <code className="bg-white px-2 py-1 rounded">public/static/</code> folder organized by segment names.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search segments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-lg"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-pink-100 text-pink-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-pink-100 text-pink-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.filter(seg => 
            seg.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            seg.description.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((segment) => (
            <motion.div
              key={segment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {segment.displayName}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {segment.description}
                  </p>
                </div>
                <span className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full">
                  {segment.images.length}/{segment.maxImages}
                </span>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">
                Upload images for: <code className="bg-gray-100 px-2 py-1 rounded text-xs">public/static/{segment.name}/</code>
              </p>
              
              <button
                onClick={() => {
                  setUploadingSegmentId(segment.id)
                  setShowUploadModal(true)
                }}
                className="w-full bg-pink-500 text-white py-2 px-4 rounded-lg hover:bg-pink-600 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
              >
                <Plus className="w-5 h-5" />
                Upload Images
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && uploadingSegmentId && (
          <FileUploader
            segmentName={segments.find(s => s.id === uploadingSegmentId)?.name || ''}
            onUpload={(files) => onDrop([...files] as File[], segments.find(s => s.id === uploadingSegmentId)?.name || '')}
            onCancel={() => {
              setShowUploadModal(false)
              setUploadingSegmentId(null)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// File uploader component
function FileUploader({ 
  segmentName,
  onUpload, 
  onCancel 
}: { 
  segmentName: string
  onUpload: (files: readonly File[]) => void
  onCancel: () => void
}) {
  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Upload Image</h3>
        <p className="text-gray-600 mb-4">Segment: <code className="bg-gray-100 px-2 py-1 rounded">{segmentName}</code></p>
        
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors text-lg ${
            isDragActive ? 'border-pink-500 bg-pink-50' : 'border-gray-300 hover:border-pink-400'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          {isDragActive ? (
            <p className="text-pink-600">Drop the image here...</p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">Drag & drop an image here, or click to select</p>
              <p className="text-sm text-gray-500">Max size: 10MB • Formats: JPEG, PNG, WebP</p>
            </div>
          )}
        </div>

        {acceptedFiles.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium text-gray-900 mb-2">Selected file:</h4>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-700">{acceptedFiles[0].name}</p>
              <p className="text-xs text-gray-500">
                {(acceptedFiles[0].size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-lg"
          >
            Cancel
          </button>
          <button
            onClick={() => onUpload(acceptedFiles)}
            disabled={acceptedFiles.length === 0}
            className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg"
          >
            Upload
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

