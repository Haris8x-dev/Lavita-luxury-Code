'use client'

import { motion, Variants } from "framer-motion"
import { useState } from "react"
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Image from "next/image"

// Images from public folder
const box1Img = '/images/box1.jpg'
const box2Img = '/images/box2.jpg'
const box3Img = '/images/box3.jpg'

const PremiumExperience = () => {
    const [carouselState, setCarouselState] = useState({
        activeIndex: 0,
    })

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

    // Animation variants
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
    )
}

export default PremiumExperience
