'use client'

import { motion, Variants } from "framer-motion"
import { useState, useMemo } from "react"
import Image from "next/image"
import Link from 'next/link'

// Images from public folder
const box1Img = '/images/box1.jpg'
const box2Img = '/images/box2.jpg'
const box3Img = '/images/box3.jpg'

const Services = () => {
  const [showAllServices, setShowAllServices] = useState(false)

  const extraordinaryServices = [
    {
      id: 1,
      title: "Personal Adventure Concierge",
      description: "Your dedicated adventure planner who curates personalized outdoor experiences. From arranging private skiing lessons to organizing exclusive wildlife tours, we handle every detail so you can focus on creating memories.",
      image: box1Img,
      highlight: "Tailored Experiences"
    },
    {
      id: 2,
      title: "Family Activity Coordination",
      description: "Seamless family fun with coordinated schedules for all ages. While kids enjoy supervised playground activities, adults can relax knowing every family member is engaged in age-appropriate, exciting experiences.",
      image: box2Img,
      highlight: "Multi-Generational Fun"
    },
    {
      id: 3,
      title: "Corporate Retreat Planning",
      description: "End-to-end corporate event management in our premium conference facilities. We transform business meetings into inspiring experiences with team-building activities, gourmet catering, and professional AV support.",
      image: box3Img,
      highlight: "Productive Luxury"
    },
    {
      id: 4,
      title: "Wellness Journey Guidance",
      description: "Holistic wellness programs combining gym sessions, yoga classes, and spa treatments. Our wellness coaches create personalized fitness journeys that align with your health goals and schedule.",
      image: box1Img,
      highlight: "Mind-Body Balance"
    },
    {
      id: 5,
      title: "Celebration Experience Curator",
      description: "Turn special moments into unforgettable memories with our event specialists. From intimate poolside dinners to grand wedding celebrations, we orchestrate every detail for flawless execution.",
      image: box2Img,
      highlight: "Memorable Events"
    },
    {
      id: 6,
      title: "Adventure Safety & Logistics",
      description: "Professional guidance and equipment management for all outdoor activities. Our certified experts ensure your mountain climbing, hiking, and adventure sports are both thrilling and completely safe.",
      image: box3Img,
      highlight: "Safe Exploration"
    },
    {
      id: 7,
      title: "Nature Education Programs",
      description: "Interactive learning experiences with our wildlife experts. Transform simple observation into deep understanding through guided sessions about local flora, fauna, and conservation efforts.",
      image: box1Img,
      highlight: "Educational Discovery"
    },
    {
      id: 8,
      title: "All-Weather Activity Coordination",
      description: "Seamless transition between indoor and outdoor fun regardless of weather conditions. We ensure your itinerary remains exciting with our diverse range of facilities and activities.",
      image: box2Img,
      highlight: "Weather-Proof Fun"
    }
  ]

  // Animation variants with light animations optimized for Mac OS
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  }

  // Get services to display
  const displayedServices = useMemo(() => (
    showAllServices ? extraordinaryServices : extraordinaryServices.slice(0, 6)
  ), [showAllServices, extraordinaryServices])

  // Service Card Component
  const ServiceCard = ({
    service,
    index,
    totalCount = 0
  }: {
    service: typeof extraordinaryServices[0];
    index: number;
    totalCount?: number;
  }) => {
    const isEven = index % 2 === 0

    return (
      <motion.div
        key={`${service.id}-${index}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeUpVariants}
        className={`relative group ${isEven ? 'lg:pr-8' : 'lg:pl-8'}`}
      >
        <div className={`relative flex flex-col lg:flex-row items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
          {/* Image Section */}
          <div className="relative lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden border border-emerald-400/20 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
              <Image
                src={service.image}
                alt={service.title}
                loading="lazy"
                width={600}
                height={400}
                className="w-full h-64 lg:h-80 object-cover"
              />
              <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Highlight Badge */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInVariants}
                className="absolute top-6 left-6"
              >
                <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-emerald-400/30">
                  <span className="text-emerald-300 text-sm font-medium">{service.highlight}</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInVariants}
            className="lg:w-1/2 space-y-4"
          >
            {/* Service Number */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center border border-emerald-400/40">
                <span className="text-white font-bold">{index + 1}</span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-emerald-400/40 to-transparent" />
            </div>

            {/* Title */}
            <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-slate-300 leading-relaxed">
              {service.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 pt-4">
              {service.highlight && (
                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-400/20 rounded-full text-emerald-300 text-sm">
                  {service.highlight}
                </span>
              )}
              <span className="px-3 py-1 bg-slate-700/50 border border-slate-600/30 rounded-full text-slate-300 text-sm">
                Luxury Experience
              </span>
              <span className="px-3 py-1 bg-slate-700/50 border border-slate-600/30 rounded-full text-slate-300 text-sm">
                Personalized
              </span>
            </div>
          </motion.div>
        </div>

        {/* Connecting Line (except for last item) */}
        {index < (totalCount - 1) && (
          <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-16 w-px h-16 bg-gradient-to-b from-emerald-400/20 to-transparent" />
        )}
      </motion.div>
    )
  }

  return (
    <div className="relative bg-black min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-emerald-400" />
            <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Beyond Excellence</span>
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-emerald-400" />
          </motion.div>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            <span className="bg-gradient-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent">
              Extra Ordinary Services
            </span>
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Experience services that transcend ordinary luxury, crafted with meticulous attention to detail and designed to create unforgettable moments.
          </motion.p>
        </div>

        {/* Back to Home Link */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="mb-12"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-16">
          {displayedServices.map((service, index) => (
            <ServiceCard
              key={`${service.id}-${index}`}
              service={service}
              index={index}
              totalCount={displayedServices.length}
            />
          ))}
        </div>

        {/* View More Button */}
        {extraordinaryServices.length > 6 && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="text-center mt-16"
          >
            <button
              onClick={() => setShowAllServices(!showAllServices)}
              className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300 border border-emerald-400/40"
            >
              {showAllServices ? 'Show Less Services' : 'View More Services'}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Services