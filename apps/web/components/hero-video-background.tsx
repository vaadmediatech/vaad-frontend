"use client"

import { Button } from "@vaad/ui/components/button"
import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function HeroVideoBackground({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (!video || prefersReducedMotion) return

    void video.play().catch(() => setIsPlaying(false))
  }, [])

  async function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        await video.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
      return
    }

    video.pause()
    setIsPlaying(false)
  }

  return (
    <>
      <video
        ref={videoRef}
        aria-hidden="true"
        loop
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 -z-20 size-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <Button
        type="button"
        variant="overlay-circle"
        size="icon-lg"
        aria-label={`${isPlaying ? "Pause" : "Play"} background video`}
        aria-pressed={isPlaying}
        onClick={() => void togglePlayback()}
        className="absolute right-4 bottom-4 z-10 md:right-6 md:bottom-6"
      >
        {isPlaying ? (
          <Pause aria-hidden="true" className="size-4" />
        ) : (
          <Play aria-hidden="true" className="size-4" />
        )}
      </Button>
    </>
  )
}
