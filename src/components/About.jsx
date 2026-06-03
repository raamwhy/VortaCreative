import { motion } from 'framer-motion'
import { Palette, Sparkles, Target } from 'lucide-react'
import { about } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const highlightIcons = [Target, Sparkles, Palette]

const About = () => {
  return (
    <section id="profil" className="scroll-mt-24 bg-brand-navy py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="visible"
          animate="visible"
          className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-soft backdrop-blur-xl"
        >
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Profil Perusahaan
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
            Studio branding untuk visual yang kuat dan mudah diingat.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="visible"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={fadeUp}>
            <p className="text-base leading-relaxed text-brand-slate md:text-lg">
              {about.description}
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3">
            {about.highlights.map((item, index) => {
              const Icon = highlightIcons[index] || Sparkles

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-soft backdrop-blur-xl"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
