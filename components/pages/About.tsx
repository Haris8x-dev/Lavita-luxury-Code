'use client'

import { motion, Variants } from "framer-motion"
import Image from "next/image"
import Link from 'next/link'

const heroBg = '/images/box1.jpg'
const storyImg1 = '/images/box2.jpg'
const storyImg2 = '/images/box3.jpg'
const valuesImg = '/images/box1.jpg'

const About = () => {
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const values = [
    {
      icon: "♨️",
      title: "Comfort & Wellness",
      description: "Luxury amenities designed for complete relaxation and rejuvenation in mountain serenity."
    },
    {
      icon: "⛰️",
      title: "Adventure & Exploration",
      description: "Curated experiences that connect you with the majestic Himalayan landscape."
    },
    {
      icon: "🎨",
      title: "Cultural Experience",
      description: "Authentic encounters with local traditions and Swat Valley heritage."
    },
    {
      icon: "👑",
      title: "Premium Hospitality",
      description: "Personalized service that anticipates and exceeds every expectation."
    }
  ]

  return (
    <div className="relative bg-black">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <Image
            src={heroBg}
            alt="Lavita Malam Jabba"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="inline-flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-emerald-400" />
              <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">
                About Us
              </span>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-emerald-400" />
            </motion.div>

            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            >
              <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                Lavita
              </span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                Malam Jabba
              </span>
            </motion.h1>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="text-xl text-slate-300 leading-relaxed mb-12"
            >
              A sanctuary where Himalayan majesty meets unparalleled luxury. 
              Experience the perfect harmony of nature and sophistication.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="flex items-center gap-3 text-emerald-400"
            >
              <span className="text-sm tracking-widest">SCROLL TO EXPLORE</span>
              <div className="w-6 h-6 border-r-2 border-b-2 border-emerald-400 transform rotate-45 animate-bounce" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT CONTENT */}
      <section className="bg-black py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {/* Block 1: Who We Are */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-0.5 bg-emerald-400" />
                  <span className="text-emerald-400 text-sm tracking-widest uppercase">Who We Are</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                    Born from a
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                    Vision of Excellence
                  </span>
                </h2>

                <p className="text-lg text-slate-300 leading-relaxed">
                  Lavita Malam Jabba emerged from a dream to create Pakistan&apos;s premier mountain resort. 
                  Our founders envisioned a space where luxury and nature coexist in perfect harmony.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed">
                  Today, we stand as a testament to that vision—offering an escape that combines 
                  world-class amenities with the raw beauty of the Swat Valley.
                </p>
              </div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInVariants}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden border border-emerald-400/20">
                  <Image
                    src={storyImg1}
                    alt="Who We Are"
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-slate-900/95 to-black/95 rounded-xl p-4 border border-emerald-400/20 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-white text-sm">Est. 2018</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Block 2: Our Vision */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInVariants}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden border border-emerald-400/20">
                  <Image
                    src={storyImg2}
                    alt="Our Vision"
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
                </div>
                <div className="absolute -top-4 -left-4 bg-gradient-to-br from-slate-900/95 to-black/95 rounded-xl p-4 border border-emerald-400/20 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-white text-sm">Award Winning</span>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-0.5 bg-emerald-400" />
                  <span className="text-emerald-400 text-sm tracking-widest uppercase">Our Vision</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                    Redefining
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                    Mountain Luxury
                  </span>
                </h2>

                <p className="text-lg text-slate-300 leading-relaxed">
                  We aim to set new standards for hospitality in the Himalayas, creating experiences 
                  that are both authentic and extraordinary.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed">
                  Every detail at Lavita is thoughtfully designed to enhance your connection with 
                  nature while providing uncompromising comfort and service.
                </p>

                <div className="pt-4">
                  <Link
                    href="/facilities"
                    className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Explore Our Facilities</span>
                    <div className="w-5 h-5 border-r-2 border-b-2 border-emerald-400 transform rotate-45" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Block 3: Why Lavita? */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariants}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-4 mb-8">
                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-emerald-400" />
                <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Why Lavita?</span>
                <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-emerald-400" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                  Unmatched Experience
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                {[
                  {
                    title: "Prime Location",
                    description: "Situated at 2,800 meters with panoramic Himalayan views",
                    icon: "📍"
                  },
                  {
                    title: "Luxury Amenities",
                    description: "World-class facilities blending modern comfort with natural beauty",
                    icon: "⭐"
                  },
                  {
                    title: "Personalized Service",
                    description: "Dedicated staff ensuring every moment exceeds expectations",
                    icon: "👑"
                  }
                ].map((point, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUpVariants}
                    transition={{ delay: index * 0.1 }}
                    className="space-y-4 p-6 rounded-2xl border border-emerald-400/10 bg-gradient-to-b from-slate-900/30 to-transparent"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-400/30">
                      <span className="text-2xl">{point.icon}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">{point.title}</h3>
                    <p className="text-slate-300 text-sm">{point.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VIDEO SHOWCASE */}
      <section className="bg-gradient-to-b from-black to-slate-950 py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-emerald-400" />
              <span className="text-emerald-400 text-sm tracking-widest uppercase">Visual Journey</span>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent via-emerald-400 to-emerald-400" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                Discover
              </span>
              <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                {" "}Lavita
              </span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Experience our resort through these immersive visual journeys
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Video 1 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="group relative rounded-2xl overflow-hidden border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300"
            >
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/f6fb-MoLkWY?si=yE1qSua6c3XLQTAA"
                  title="Lavita Experience"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-white font-medium">Resort Tour</span>
                </div>
              </div>
            </motion.div>

            {/* Video 2 */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ delay: 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300"
            >
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/y-tHirMt5Bc?si=e91xq9xGkuXboEHs"
                  title="Mountain Views"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-white font-medium">Mountain Majesty</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR VALUES */}
      <section className="py-32 bg-gradient-to-b from-slate-950 to-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-emerald-400" />
              <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Our Values</span>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-emerald-400" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
                What We Stand For
              </span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              The principles that guide every aspect of the Lavita experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 rounded-2xl border border-emerald-400/20 bg-gradient-to-b from-slate-900/50 to-black/50 group-hover:border-emerald-400/40 transition-all duration-300">
                  <div className="text-4xl mb-6">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="relative py-32 bg-black">
        <div className="absolute inset-0">
          <Image
            src={valuesImg}
            alt="Lavita CTA"
            fill
            className="object-cover opacity-10"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-emerald-400" />
              <span className="text-emerald-400 text-sm tracking-widest uppercase">Begin Your Journey</span>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent via-emerald-400 to-emerald-400" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                Experience
              </span>
              <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                {" "}Lavita
              </span>
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Book your stay and discover why Lavita Malam Jabba is more than just a resort—it&apos;s an experience that stays with you forever.
            </p>

            <div className="pt-8">
              <Link
                href="/contact"
                className="inline-block px-12 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300 border border-emerald-400/40"
              >
                Book Your Stay
              </Link>
            </div>

            <div className="pt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About