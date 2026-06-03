import { motion } from 'framer-motion'
import { BadgeCheck, Boxes, FileCheck2, Handshake } from 'lucide-react'
import { advantages, whyStats } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const icons = [BadgeCheck, Boxes, Handshake, FileCheck2]

const WhyChooseUs = () => {
  return (
    <section id="keunggulan" className="scroll-mt-24 bg-brand-navy py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Why Choose Us
          </p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Kenapa Memilih VortaCreative?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-slate md:text-base">
            Kami tidak hanya membuat logo yang terlihat bagus, tetapi juga
            identitas visual yang memiliki arah, makna, dan sistem.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            variants={staggerContainer}
            initial="visible"
            animate="visible"
            className="grid gap-4 sm:grid-cols-2"
          >
            {advantages.map((item, index) => {
              const Icon = icons[index] || BadgeCheck

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 shadow-soft backdrop-blur-xl transition hover:border-accent-cyan/35 hover:shadow-cyan"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/25">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                </motion.article>
              )
            })}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="visible"
            animate="visible"
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-soft backdrop-blur-xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
              Brand System Snapshot
            </p>
            <h3 className="mt-2 text-2xl font-black leading-tight text-white">
              Sistem visual yang rapi dan konsisten.
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {whyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4"
                >
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-slate">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
