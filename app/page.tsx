import React from 'react'
import Hero from '@/components/pages/home/hero'
import Introduction from '@/components/pages/home/introduction'
import ExperienceLavita from '@/components/pages/home/experience-lavita'
import PremiumExperience from '@/components/pages/home/premium-experience'
import Testimonials from '@/components/pages/home/testimonials'
import GetInTouch from '@/components/pages/home/get-in-touch'

const HomePage = () => {
  return (
    <div className="relative scroll-smooth-mac">
      <Hero />
      <section className="relative w-full bg-black overflow-hidden mt-[100vh] border-tr-rounded-2xl rounded-tr-4xl rounded-tl-4xl">
        {/* Background effects */}
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-300/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <Introduction />
          <ExperienceLavita />
          <PremiumExperience />
          <Testimonials />
          <GetInTouch />
        </div>
      </section>
    </div>
  )
}

export default HomePage