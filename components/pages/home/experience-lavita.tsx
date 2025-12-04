'use client'

import { motion, Variants } from "framer-motion"

const ExperienceLavita = () => {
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

                    {/* Stats Section */}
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
                    {/* First Video */}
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
                </motion.div>
            </div>
        </div>
    )
}

export default ExperienceLavita
