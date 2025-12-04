'use client'

import { motion, Variants } from "framer-motion"

// Video from public folder
const hotelVideo = '/videos/hotel-video.mp4'
const hotelFallback = '/images/black.jpg'

const Hero = () => {
    // Animation variants
    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    }

    return (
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
                <div className="ml-8 lg:ml-16 xl:ml-24 max-w-3xl">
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
                            <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold text-white mb-4">
                                <span className="stroke-2 stroke-white font-bold md:text-8xl bg-yellow-500 drop-shadow-black bg-clip-text text-transparent logo">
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
    )
}

export default Hero
