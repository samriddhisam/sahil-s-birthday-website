'use client'

import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [volume, setVolume] = useState(0.5)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)

  useEffect(() => {
    // Auto-hide controls after 5 seconds
    const timer = setTimeout(() => {
      setShowControls(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    try {
      // Initialize YouTube iframe API
      if (typeof window !== 'undefined') {
        // Check if script already exists
        const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]')
        if (!existingScript) {
          const tag = document.createElement('script')
          tag.src = 'https://www.youtube.com/iframe_api'
          const firstScriptTag = document.getElementsByTagName('script')[0]
          if (firstScriptTag?.parentNode) {
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
          }
        }
      }
    } catch (error) {
      console.error('Error initializing YouTube API:', error)
    }
  }, [])

  const togglePlay = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        const command = isPlaying ? 'pauseVideo' : 'playVideo'
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: command,
            args: ''
          }),
          '*'
        )
        setIsPlaying(!isPlaying)
      }
    } catch (error) {
      console.error('Error toggling play:', error)
    }
  }

  const toggleMute = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        const command = isMuted ? 'unMute' : 'mute'
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: command,
            args: ''
          }),
          '*'
        )
        setIsMuted(!isMuted)
      }
    } catch (error) {
      console.error('Error toggling mute:', error)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const newVolume = parseFloat(e.target.value)
      if (!isNaN(newVolume) && newVolume >= 0 && newVolume <= 1) {
        setVolume(newVolume)
        if (iframeRef.current && iframeRef.current.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({
              event: 'command',
              func: 'setVolume',
              args: [newVolume * 100]
            }),
            '*'
          )
        }
      }
    } catch (error) {
      console.error('Error changing volume:', error)
    }
  }

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {/* Music Controls */}
      <div className={`bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 shadow-lg transition-all duration-300 ${
        showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        <div className="flex items-center space-x-4">
          <button
            onClick={togglePlay}
            className="p-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          
          <button
            onClick={toggleMute}
            className="p-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20"
          />
          
          <div className="text-sm text-gray-600">
            <div className="font-semibold">Background Music</div>
            <div className="text-xs">Love & Memories Playlist</div>
          </div>
        </div>
      </div>

      {/* Show Controls Button */}
      {!showControls && (
        <button
          onClick={() => setShowControls(true)}
          className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-opacity-100 transition-all"
        >
          <Volume2 className="w-5 h-5 text-pink-500" />
        </button>
      )}

      {/* YouTube Music Embed with proper API */}
      <div className="hidden">
        <iframe
          ref={iframeRef}
          width="0"
          height="0"
          src="https://www.youtube.com/embed/w2U-05DV_PI?enablejsapi=1&autoplay=0&loop=1&playlist=w2U-05DV_PI&controls=0&showinfo=0&rel=0&modestbranding=1"
          title="Background Music"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          id="background-music"
        />
      </div>
    </div>
  )
}
