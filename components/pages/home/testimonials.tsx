'use client'

import { motion, Variants } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"

// Images from public folder
const box1Img = '/images/box1.jpg'
const box2Img = '/images/box2.jpg'
const box3Img = '/images/box3.jpg'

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

        // Create Intersection Observer
        observerRef.current = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    startAnimation()
                }
            },
            {
                threshold: 0.3,
                rootMargin: '50px'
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
                amount: 0.3,
                margin: "50px"
            }}
            className="motion-optimize"
        >
            {count}{suffix}
        </motion.span>
    )
}

const Testimonials = () => {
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
                                    &quot;{testimonial.comment}&quot;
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
                                                <p className="text-slate-300 text-xs italic">&quot;{testimonial.comment.split('.').slice(0, 2).join('.')}.&quot;</p>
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
    )
}

export default Testimonials
