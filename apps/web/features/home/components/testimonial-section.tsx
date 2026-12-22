"use client"

import { Button } from "@vaad/ui/components/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@vaad/ui/components/carousel"
import { cn } from "@vaad/ui/lib/utils"
import { useReducedMotion } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

import { icons } from "@/constants/icons"
import { images } from "@/constants/images"

import { testimonials } from "../data/testimonials"

function TestimonialAutoplay({ paused }: { paused: boolean }) {
  const { api } = useCarousel()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!api || paused || reducedMotion) return
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      clearTimeout(timer)
      if (!document.hidden) timer = setTimeout(() => api.scrollNext(), 5000)
    }
    schedule()
    api.on("select", schedule)
    api.on("reInit", schedule)
    document.addEventListener("visibilitychange", schedule)
    return () => {
      clearTimeout(timer)
      api.off("select", schedule)
      api.off("reInit", schedule)
      document.removeEventListener("visibilitychange", schedule)
    }
  }, [api, paused, reducedMotion])

  return null
}

function TestimonialControls() {
  const { api } = useCarousel()
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!api) return
    const update = () => setSelected(api.selectedScrollSnap())
    update()
    api.on("select", update)
    api.on("reInit", update)
    return () => {
      api.off("select", update)
      api.off("reInit", update)
    }
  }, [api])

  return (
    <>
      <TestimonialAutoplay paused={paused} />
      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={selected === index ? "true" : undefined}
            onClick={() => api?.scrollTo(index)}
            className="flex size-7 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              className={cn(
                "size-2 rounded-full bg-white/40",
                selected === index && "bg-white"
              )}
            />
          </button>
        ))}
        {!reducedMotion && (
          <Button
            type="button"
            variant="overlay"
            size="icon-sm"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          >
            {paused ? <icons.Play /> : <icons.Pause />}
          </Button>
        )}
      </div>
    </>
  )
}

export function TestimonialSection() {
  return (
    <section
      aria-label="Client testimonials"
      className="relative isolate overflow-hidden bg-black py-10 text-white md:py-14 lg:py-20"
    >
      <Image
        src={images.testimonialBackground}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/70" />
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="mx-auto mb-6 w-fit rounded-full border border-primary/60 bg-white/15 px-6 py-1.5 text-xs font-medium md:text-sm">
          WHAT OUR CLIENTS SAY
        </p>
        <Carousel opts={{ loop: true }} aria-label="Testimonials">
          <CarouselContent>
            {testimonials.map(({ name, role, image, quote }) => (
              <CarouselItem key={name}>
                <figure>
                  <blockquote className="text-xl leading-snug font-semibold md:text-3xl lg:text-4xl">
                    “{quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-center gap-3 text-left md:mt-8">
                    <Image
                      src={image}
                      alt=""
                      width={48}
                      height={48}
                      className="size-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-sm text-white/80">{role}</p>
                    </div>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <TestimonialControls />
        </Carousel>
      </div>
    </section>
  )
}
