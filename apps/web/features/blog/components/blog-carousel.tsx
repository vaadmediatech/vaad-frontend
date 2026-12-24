"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@vaad/ui/components/carousel"
import { Pause, Play } from "lucide-react"
import { useEffect, useState } from "react"

import type { BlogCardData } from "../types"
import { BlogCard } from "./blog-card"

export function BlogCarousel({ posts }: { posts: BlogCardData[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!api) return
    const update = () => setSelected(api.selectedScrollSnap())
    update()
    api.on("select", update).on("reInit", update)
    return () => {
      api.off("select", update).off("reInit", update)
    }
  }, [api])

  useEffect(() => {
    if (
      !api ||
      paused ||
      hovered ||
      focused ||
      reducedMotion ||
      posts.length < 2
    )
      return
    const timer = window.setInterval(() => api.scrollNext(), 6000)
    return () => window.clearInterval(timer)
  }, [api, paused, hovered, focused, reducedMotion, posts.length])

  if (!posts.length) return null
  return (
    <Carousel
      opts={{ loop: posts.length > 1 }}
      setApi={setApi}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
      aria-label="Recent blog posts"
    >
      <CarouselContent>
        {posts.map((post) => (
          <CarouselItem key={post.id}>
            <BlogCard post={post} wide />
          </CarouselItem>
        ))}
      </CarouselContent>
      {posts.length > 1 && (
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {posts.map((post, index) => (
              <button
                key={post.id}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={selected === index ? "true" : undefined}
                onClick={() => api?.scrollTo(index)}
                className={
                  selected === index
                    ? "h-2 w-8 rounded-full bg-primary"
                    : "h-2 w-3 rounded-full bg-muted-foreground/30"
                }
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {!reducedMotion && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setPaused(!paused)}
                aria-label={
                  paused ? "Play blog carousel" : "Pause blog carousel"
                }
              >
                {paused ? <Play /> : <Pause />}
              </Button>
            )}
            <CarouselPrevious className="static my-0" variant="ghost" />
            <CarouselNext className="static my-0" variant="ghost" />
          </div>
        </div>
      )}
    </Carousel>
  )
}
