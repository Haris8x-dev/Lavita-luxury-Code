'use client'

import { motion, Variants } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"

// Images from public folder
const box1Img = '/images/box1.jpg'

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

const Introduction = () => {
    const stats = [
        { value: 50, suffix: "+", label: "Luxury Rooms" },
        { value: 24, suffix: "/7", label: "Premium Service" },
        { value: 5, suffix: "★", label: "Rated Resort" },
        { value: 100, suffix: "%", label: "Satisfaction" }
    ]

    // Animation variants
    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" }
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

    return (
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
    )
}

export default Introduction
