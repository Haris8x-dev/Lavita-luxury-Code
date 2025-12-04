'use client'

import { motion, Variants } from "framer-motion"
import { useState, useMemo, useRef, useEffect } from "react"
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Image from "next/image"
import Link from 'next/link'

// Images from public folder
const box1Img = '/images/box1.jpg'
const box2Img = '/images/box2.jpg'
const box3Img = '/images/box3.jpg'

// Video from public folder
const hotelVideo = '/videos/hotel-video.mp4'
const hotelFallback = '/images/black.jpg'

// Updated CountUp Component with proper cleanup and state management
const CountUp = ({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const animationRef = useRef<NodeJS.Timeout | null>(null)
  const componentRef = useRef<HTMLSpanElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    // Cleanup function
    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current)
      }
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const startAnimation = () => {
    if (hasAnimated) return
    
    setHasAnimated(true)
    let start = 0
    const increment = end / (duration * 60)
    
    animationRef.current = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        if (animationRef.current) {
          clearInterval(animationRef.current)
        }
      } else {
        setCount(Math.ceil(start))
      }
    }, 1000 / 60)
  }

  useEffect(() => {
    if (!componentRef.current) return

    // Create Intersection Observer with better options for Mac
    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          startAnimation()
        }
      },
      {
        threshold: 0.3, // Trigger when 30% visible
        rootMargin: '50px' // Add some margin for smoother triggering
      }
    )

    observerRef.current.observe(componentRef.current)

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [hasAnimated, end, duration])

  return (
    <motion.span
      ref={componentRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ 
        once: true,
        amount: 0.3, // Trigger when 30% visible
        margin: "50px" // Add margin for better scroll behavior
      }}
      className="motion-optimize"
    >
      {count}{suffix}
    </motion.span>
  )
}

const Home = () => {
  const [carouselState, setCarouselState] = useState({
    activeIndex: 0,
  })
  const [showAllServices, setShowAllServices] = useState(false)

  // Data
  const experiences = [
    {
      id: 1,
      title: "Peak Experiences",
      description: "Unforgettable mountain adventures and exclusive activities designed for the discerning traveler",
      image: box1Img,
    },
    {
      id: 2,
      title: "Premium Amenities",
      description: "World-class facilities and services that redefine luxury mountain living",
      image: box2Img,
    },
    {
      id: 3,
      title: "Premium Hospitality",
      description: "Personalized service and attention to detail that exceeds every expectation",
      image: box3Img,
    }
  ]


  const stats = [
    { value: 50, suffix: "+", label: "Luxury Rooms" },
    { value: 24, suffix: "/7", label: "Premium Service" },
    { value: 5, suffix: "★", label: "Rated Resort" },
    { value: 100, suffix: "%", label: "Satisfaction" }
  ]

  // Navigation functions
  const nextSlide = () => {
    const totalSlides = experiences.length
    const nextIndex = (carouselState.activeIndex + 1) % totalSlides
    setCarouselState({ activeIndex: nextIndex })
  }

  const prevSlide = () => {
    const totalSlides = experiences.length
    const prevIndex = (carouselState.activeIndex - 1 + totalSlides) % totalSlides
    setCarouselState({ activeIndex: prevIndex })
  }

  const goToSlide = (index: number) => {
    setCarouselState({ activeIndex: index })
  }

  // Animation variants with proper TypeScript types
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  }

  const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const scaleVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  }

  // Carousel variants
  const carouselCardVariants: Variants = {
    left: { x: -160, scale: 0.75, opacity: 0.5, zIndex: 10 },
    center: { x: 0, scale: 1, opacity: 1, zIndex: 30 },
    right: { x: 160, scale: 0.75, opacity: 0.5, zIndex: 10 }
  }

  // Card component
  const ExperienceCard = ({
    experience,
    position
  }: {
    experience: typeof experiences[0];
    position: 'left' | 'center' | 'right'
  }) => (
    <motion.div
      variants={carouselCardVariants}
      initial="hidden"
      animate={position}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute w-full max-w-2xl motion-optimize"
    >
      <motion.div
        className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-800/95 to-slate-900/98 border-2 border-emerald-400/50 shadow-2xl shadow-emerald-500/30"
        whileHover={{
          scale: position === 'center' ? 1.02 : 1,
          transition: { duration: 0.3, ease: "easeOut" }
        }}
        transition={{ scale: { duration: 0.3, ease: "easeOut" } }}
      >
        <div className="relative h-80 lg:h-96 overflow-hidden">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
            priority={position === 'center'}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">
              {experience.title}
            </h3>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="p-8"
        >
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            {experience.description}
          </p>
          <motion.button
            className="px-8 py-4 bg-linear-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 border border-emerald-400/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ scale: { duration: 0.2, ease: "easeOut" } }}
          >
            Discover More
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )

  // Helper functions
  const getCardIndices = () => {
    const total = experiences.length
    const current = carouselState.activeIndex

    return {
      leftIndex: (current - 1 + total) % total,
      centerIndex: current,
      rightIndex: (current + 1) % total
    }
  }

  const { leftIndex, centerIndex, rightIndex } = getCardIndices()

  return (
    <div className="relative scroll-smooth-mac">
      {/* SECTION 1: PROFESSIONAL HERO WITH VIDEO BACKGROUND */}
      <section className="fixed top-0 left-0 w-full h-screen overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-10 motion-optimize"
          preload="auto"
          poster={hotelFallback}
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src={hotelVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-linear-to-br from-black/40 via-black/20 to-transparent z-20" />

        <div className="absolute inset-0 flex items-center z-30">
          <div className="ml-8 lg:ml-16 xl:ml-24 max-w-2xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="motion-optimize"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-6"
              >
                <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                  <span className="bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent logo">
                    Lavita Malam Jabba
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-8"
              >
                <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light mb-4">
                  Discover the Ultimate Mountain Escape
                </p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
                  className="h-px bg-linear-to-r from-emerald-400 to-transparent w-64"
                />
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="mb-8"
              >
                <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl">
                  The region&apos;s premier fully serviced luxury hotel apartments, perfectly positioned on Malam Jabba Road amidst the breathtaking Swat Valley.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUpVariants}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                <motion.button
                  className="px-12 py-4 bg-linear-to-r from-emerald-500 to-green-500 text-white font-semibold text-lg rounded-xl hover:shadow-2xl hover:shadow-emerald-500/40 transition-all duration-500 border border-emerald-400/40"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Luxury
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MAIN CONTENT */}
      <section className="relative w-full bg-black overflow-hidden mt-[100vh] border-tr-rounded-2xl rounded-tr-4xl rounded-tl-4xl">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-300/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">

          {/* ABOUT SECTION */}
          <div className="min-h-screen pt-32 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8 motion-optimize"
              >
                <div>
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUpVariants}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="inline-flex items-center gap-3 mb-6"
                  >
                    <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
                    <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Introduction</span>
                    <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
                  </motion.div>

                  <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUpVariants}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                  >
                    <span className="bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
                      Lavita
                    </span>
                    <br />
                    <span className="bg-linear-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                      Malam Jabba
                    </span>
                  </motion.h2>
                </div>

                <motion.p
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                  className="text-lg text-slate-300 leading-relaxed"
                >
                  Nestled in the heart of Swat Valley, Lavita Malam Jabba stands as a testament to luxury and natural beauty.
                  Our resort offers an unparalleled experience where modern comfort meets the majestic Himalayan landscape.
                </motion.p>

                <motion.p
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
                  className="text-lg text-slate-300 leading-relaxed"
                >
                  With panoramic views of the surrounding mountains, world-class amenities, and exceptional hospitality,
                  we provide a sanctuary for those seeking both adventure and relaxation in one of Pakistan&apos;s most breathtaking locations.
                </motion.p>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  className="grid grid-cols-2 gap-8 mt-12"
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={scaleVariants}
                      transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                      className="text-center motion-optimize"
                    >
                      <div className="text-3xl font-bold text-emerald-400 mb-2">
                        <CountUp end={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-slate-400 text-sm">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
                  className="pt-8"
                >
                  <motion.button
                    className="px-12 py-5 bg-linear-to-r from-emerald-500 to-green-500 text-white font-bold text-lg rounded-2xl hover:shadow-3xl hover:shadow-emerald-500/40 transition-all duration-500 border-2 border-emerald-400/40"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore Our Resort
                  </motion.button>
                </motion.div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative motion-optimize"
              >
                <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-400/30 shadow-2xl shadow-emerald-500/20">
                  <Image
                    src={box1Img}
                    alt="Lavita Malam Jabba Resort"
                    width={600}
                    loading="lazy"
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                </div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="absolute -bottom-6 -left-6 bg-linear-to-br from-slate-800/90 to-slate-900/95 rounded-2xl p-6 border-2 border-emerald-400/30 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-white font-semibold">Best Mountain View</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* iFrame videos */}
      <div className="min-h-screen pt-32 flex items-center">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUpVariants}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="space-y-8 motion-optimize"
    >
      <div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
          <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Experience Lavita</span>
          <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
        >
          <span className="bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
            Visual
          </span>
          <br />
          <span className="bg-linear-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
            Journey
          </span>
        </motion.h2>
      </div>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
        transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        className="text-lg text-slate-300 leading-relaxed"
      >
        Immerse yourself in the breathtaking beauty of Lavita Malam Jabba through our curated video experiences.
        Witness the majestic landscapes, luxurious accommodations, and unforgettable moments that await you.
      </motion.p>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
        transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        className="text-lg text-slate-300 leading-relaxed"
      >
        These videos capture the essence of our resort - from the serene mountain vistas to the world-class amenities
        that make Lavita Malam Jabba the premier destination in Swat Valley.
      </motion.p>

      {/* Stats Section - Optional, remove if not needed */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        className="grid grid-cols-2 gap-8 pt-4"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleVariants}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="text-center motion-optimize"
        >
          <div className="text-3xl font-bold text-emerald-400 mb-2">
            4K+
          </div>
          <div className="text-slate-400 text-sm">Video Views</div>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleVariants}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          className="text-center motion-optimize"
        >
          <div className="text-3xl font-bold text-emerald-400 mb-2">
            98%
          </div>
          <div className="text-slate-400 text-sm">Positive Feedback</div>
        </motion.div>
      </motion.div>
    </motion.div>

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUpVariants}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="space-y-8 motion-optimize"
    >
      {/* First Video - Adjusted Size */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
        transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        className="relative rounded-3xl overflow-hidden border-2 border-emerald-400/30 shadow-2xl shadow-emerald-500/20 bg-slate-900"
      >
        <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96">
          <iframe
            src="https://www.youtube.com/embed/yc9uN372BY0?si=66QlA153fLT6_tLe"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="absolute -bottom-3 -right-3 bg-linear-to-br from-slate-800/90 to-slate-900/95 rounded-xl p-4 border-2 border-emerald-400/30 shadow-xl"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-white text-sm font-semibold">Resort Tour</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Second Video - Adjusted Size */}
      {/* <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariants}
        transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        className="relative rounded-3xl overflow-hidden border-2 border-emerald-400/30 shadow-2xl shadow-emerald-500/20 bg-slate-900"
      >
        <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96">
          <iframe
            src="https://www.youtube.com/embed/f6fb-MoLkWY?si=vmY7fyK54jxeCMQU"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="absolute -bottom-3 -left-3 bg-linear-to-br from-slate-800/90 to-slate-900/95 rounded-xl p-4 border-2 border-emerald-400/30 shadow-xl"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-white text-sm font-semibold">Mountain Views</span>
          </div>
        </motion.div>
      </motion.div> */}
    </motion.div>
  </div>
</div>

          {/* CAROUSEL SECTION */}
          <div className="min-h-screen flex flex-col justify-center py-10">
            <div className="text-center mb-16 lg:mb-12">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                className="inline-flex items-center gap-3 mb-6 motion-optimize"
              >
                <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
                <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Premium Experience</span>
                <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
              </motion.div>

              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 motion-optimize"
              >
                <span className="bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
                  Unforgettable
                </span>
                <br />
                <span className="bg-linear-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                  Moments
                </span>
              </motion.h2>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed motion-optimize"
              >
                Discover the pinnacle of luxury and comfort in the heart of Malam Jabba, where every detail is crafted for your ultimate satisfaction.
              </motion.p>
            </div>

            {/* CAROUSEL */}
            <div className="relative h-[600px] lg:h-[700px] flex items-center justify-center">
              <motion.button
                onClick={prevSlide}
                className="absolute left-4 lg:left-8 z-50 w-14 h-14 bg-black/60 border border-emerald-400/40 rounded-full flex items-center justify-center text-emerald-300 hover:bg-emerald-400/25 hover:border-emerald-400/60 hover:text-white transition-all duration-300 group shadow-2xl shadow-black/60 motion-optimize"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft />
              </motion.button>

              <motion.button
                onClick={nextSlide}
                className="absolute right-4 lg:right-8 z-50 w-14 h-14 bg-black/60 border border-emerald-400/40 rounded-full flex items-center justify-center text-emerald-300 hover:bg-emerald-400/25 hover:border-emerald-400/60 hover:text-white transition-all duration-300 group shadow-2xl shadow-black/60 motion-optimize"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight />
              </motion.button>

              <div className="relative w-full max-w-4xl mx-auto flex items-center justify-center h-full px-4">
                <ExperienceCard experience={experiences[leftIndex]} position="left" />
                <ExperienceCard experience={experiences[centerIndex]} position="center" />
                <ExperienceCard experience={experiences[rightIndex]} position="right" />
              </div>
            </div>

            <div className="flex justify-center items-center gap-4 mt-16">
              {experiences.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`relative rounded-full transition-all duration-300 ${index === carouselState.activeIndex ? 'bg-emerald-400 shadow-lg shadow-emerald-500/50' : 'bg-slate-600 hover:bg-slate-500'} motion-optimize`}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    scale: index === carouselState.activeIndex ? 1.2 : 1,
                    width: index === carouselState.activeIndex ? 16 : 12,
                    height: index === carouselState.activeIndex ? 16 : 12,
                  }}
                  transition={{ scale: { duration: 0.2, ease: "easeOut" } }}
                />
              ))}
            </div>
          </div>

          {/* TESTIMONIALS SECTION */}
          <div className="min-h-screen pt-32" id="testimonials">
            <div className="text-center mb-20">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                className="inline-flex items-center gap-3 mb-6 motion-optimize"
              >
                <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
                <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Testimonials</span>
                <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
              </motion.div>

              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 motion-optimize"
              >
                <span className="bg-linear-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent">
                  Trusted by Leaders
                </span>
              </motion.h2>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-4 motion-optimize"
              >
                from various industries
              </motion.p>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12 motion-optimize"
              >
                Learn why professionals trust our luxury resort to complete their perfect mountain getaway.
              </motion.p>

              {/* Stats with Count Animation */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
              >
                {[
                  { number: 500, suffix: "+", label: "Happy Guests" },
                  { number: 98, suffix: "%", label: "Satisfaction" },
                  { number: 50, suffix: "+", label: "5-Star Reviews" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scaleVariants}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="text-center motion-optimize"
                  >
                    <div className="text-4xl font-bold text-emerald-400 mb-2">
                      <CountUp end={stat.number} suffix={stat.suffix} duration={2.5} />
                    </div>
                    <div className="text-slate-400 text-sm uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Enhanced Testimonials Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
            >
              {[
                {
                  id: 1,
                  name: "Sarah Johnson",
                  position: "CEO, Tech Innovations",
                  comment: "The most breathtaking views combined with exceptional service. Our corporate retreat was a huge success thanks to Lavita's attention to detail.",
                  rating: 5,
                  image: box1Img,
                  industry: "Technology"
                },
                {
                  id: 2,
                  name: "Michael Chen",
                  position: "Marketing Director",
                  comment: "From the luxurious accommodations to the personalized adventure planning, every moment was perfect. Truly extraordinary hospitality.",
                  rating: 5,
                  image: box2Img,
                  industry: "Marketing"
                },
                {
                  id: 3,
                  name: "Emma Rodriguez",
                  position: "Family Travel Expert",
                  comment: "Our family had the most memorable vacation. The kids loved the activities while we enjoyed the spa and mountain views. Pure magic!",
                  rating: 5,
                  image: box3Img,
                  industry: "Hospitality"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                  className="group motion-optimize"
                >
                  <div className="bg-linear-to-br from-slate-800/40 to-slate-900/60 rounded-2xl p-8 border border-emerald-400/10 hover:border-emerald-400/30 transition-all duration-500 h-full flex flex-col">
                    {/* Rating Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.svg
                          key={i}
                          className="w-5 h-5 text-emerald-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.9 + index * 0.2 + i * 0.1 }}
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </motion.svg>
                      ))}
                    </div>

                    {/* Comment */}
                    <div className="flex-1 mb-6">
                      <p className="text-slate-300 leading-relaxed text-lg font-light group-hover:text-slate-200 transition-colors duration-300">
                        "{testimonial.comment}"
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
                      <div className="relative group/avatar">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                          className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-400/20 group-hover/avatar:border-emerald-400/40 transition-all duration-300"
                        >
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        {/* Enhanced Hover Popup */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 opacity-0 group-hover/avatar:opacity-100 pointer-events-none transition-all duration-300 z-50 scale-95 group-hover/avatar:scale-100">
                          <div className="bg-slate-800/95 backdrop-blur-md border border-emerald-400/30 rounded-xl p-4 shadow-2xl shadow-black/50 min-w-[200px]">
                            <div className="text-center space-y-2">
                              <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                              <p className="text-emerald-400 text-xs">{testimonial.position}</p>
                              <div className="flex justify-center gap-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <svg key={i} className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                              <p className="text-slate-300 text-xs italic">"{testimonial.comment.split('.').slice(0, 2).join('.')}."</p>
                            </div>
                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-slate-800 border-r border-b border-emerald-400/30" />
                          </div>
                        </div>
                      </div>

                      <div className="flex-1">
                        <p className="text-white font-semibold">{testimonial.name}</p>
                        <p className="text-slate-400 text-sm">{testimonial.position}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                            {testimonial.industry}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional Trust Indicators */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              className="text-center mt-20 motion-optimize"
            >
              <div className="inline-flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span>Verified Reviews</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span>Industry Leaders</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span>Real Experiences</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CONTACT SECTION */}
          <div className="min-h-screen pt-32 flex items-center" id="contact">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="text-center mb-16">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  className="inline-flex items-center gap-3 mb-6 motion-optimize"
                >
                  <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
                  <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Get In Touch</span>
                  <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
                </motion.div>

                <motion.h2
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  className="text-5xl md:text-6xl lg:text-6xl font-bold text-white mb-6 motion-optimize"
                >
                  <span className="bg-linear-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent">
                    Contact Us
                  </span>
                </motion.h2>

                <motion.p
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                  className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed motion-optimize"
                >
                  Ready to experience luxury in the heart of Malam Jabba? Let's start planning your unforgettable mountain getaway.
                </motion.p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {/* Contact Information - Compact */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                  className="space-y-6 motion-optimize"
                >
                  <div className="bg-linear-to-br from-slate-800/40 to-slate-900/60 rounded-2xl p-6 border border-emerald-400/20">
                    <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>

                    {/* Contact Details Grid */}
                    <div className="grid grid-cols-1 gap-4">
                      {/* Phone & Email Row */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="group cursor-pointer">
                          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 group-hover:border-emerald-400/30 transition-all duration-300">
                            <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-white font-semibold text-sm group-hover:text-emerald-300 transition-colors duration-300">
                                +92 123 456 7890
                              </p>
                              <p className="text-slate-400 text-xs">24/7 Available</p>
                            </div>
                          </div>
                        </div>

                        <div className="group cursor-pointer">
                          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 group-hover:border-emerald-400/30 transition-all duration-300">
                            <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-white font-semibold text-sm group-hover:text-emerald-300 transition-colors duration-300">
                                info@lavita.com
                              </p>
                              <p className="text-slate-400 text-xs">Quick Response</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="group">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
                          <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-white font-semibold text-sm">Malam Jabba Road</p>
                            <p className="text-slate-400 text-xs">Swat Valley, Pakistan</p>
                          </div>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="group">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
                          <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-white font-semibold text-sm">24/7 Operations</p>
                            <p className="text-slate-400 text-xs">Check-in: 2PM | Check-out: 12PM</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="pt-6 border-t border-slate-700/50 mt-6">
                      <p className="text-slate-400 text-sm mb-4 text-center">Follow Our Journey</p>
                      <div className="flex justify-center gap-3">
                        {[
                          { icon: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z", name: "Twitter" },
                          { icon: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z", name: "Facebook" },
                          { icon: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z", name: "Instagram" }
                        ].map((social, index) => (
                          <motion.a
                            key={social.name}
                            href="#"
                            className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-slate-700/50 hover:bg-emerald-400/10 hover:border-emerald-400/30 transition-all duration-300 group"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                              <path d={social.icon} />
                            </svg>
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Contact Form - Compact */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                  className="bg-linear-to-br from-slate-800/30 to-slate-900/50 rounded-2xl p-6 border border-emerald-400/20 motion-optimize"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>

                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          placeholder="First Name *"
                          required
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Last Name *"
                          required
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <input
                        type="email"
                        placeholder="Email Address *"
                        required
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                      />
                    </div>

                    <div>
                      <select
                        required
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                      >
                        <option value="">Select Inquiry Type</option>
                        <option value="booking">Room Booking</option>
                        <option value="corporate">Corporate Retreat</option>
                        <option value="wedding">Wedding & Events</option>
                        <option value="adventure">Adventure Activities</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <textarea
                        placeholder="Your Message *"
                        required
                        rows={3}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="w-full py-4 bg-linear-to-r from-emerald-500 to-green-500 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 border border-emerald-400/30"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Send Message
                    </motion.button>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Home