import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, PenTool, Star } from 'lucide-react'
import { hero } from '../data/siteData'
import { fadeDown, fadeUp, staggerContainer } from '../utils/animations'

const statIcons = [Award, PenTool, Star]

const Hero = () => {
  const [showHeroImage, setShowHeroImage] = useState(false)

  return (
    <section
      id="beranda"
      className="relative flex min-h-[590px] overflow-hidden text-white md:min-h-svh"
    >
      <div className="hero-fallback-bg absolute inset-0" />
      <img
        src={hero.image}
        alt="VortaCreative visual branding"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          showHeroImage ? 'opacity-75' : 'opacity-0'
        }`}
        loading="eager"
        onLoad={(event) => {
          const image = event.currentTarget
          setShowHeroImage(image.naturalWidth > 8 && image.naturalHeight > 8)
        }}
        onError={() => setShowHeroImage(false)}
      />
      <div className="absolute inset-0 bg-footer-ink/25" />
      <div className="hero-skyline absolute inset-x-0 bottom-0 h-52 md:h-72" />

      <motion.div
        variants={staggerContainer}
        initial="visible"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 pb-12 pt-24 text-center sm:px-6 md:pb-20 lg:px-8"
      >
        <motion.p
          variants={fadeDown}
          className="text-[10px] font-black uppercase tracking-[0.36em] text-accent-cyan md:text-xs"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          custom={0.05}
          className="mt-5 max-w-5xl text-3xl font-black leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {hero.titleStart}{' '}
          <span className="bg-gradient-to-r from-primary via-brand-indigo to-accent-cyan bg-clip-text text-transparent">
            {hero.highlight}
          </span>{' '}
          {hero.titleEnd}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={0.1}
          className="mt-5 max-w-2xl text-xs font-medium leading-relaxed text-brand-slate sm:text-sm md:text-base"
        >
          {hero.description}
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={0.18}
          className="mt-8 grid w-full max-w-4xl gap-3 sm:grid-cols-3 md:mt-10"
        >
          {hero.stats.map((stat, index) => {
            const Icon = statIcons[index] || Award

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/[0.08] px-5 py-5 text-left shadow-soft backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-2xl font-black leading-none text-white md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-slate">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
