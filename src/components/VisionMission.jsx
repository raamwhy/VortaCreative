import { motion } from 'framer-motion'
import { CheckCircle2, Eye, Target } from 'lucide-react'
import { visionMission } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const VisionMission = () => {
  return (
    <section id="visi-misi" className="scroll-mt-24 bg-paper-soft py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Visi Misi
          </p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Arah desain yang strategis, rapi, dan berdampak.
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="visible"
          animate="visible"
          className="grid gap-6 lg:grid-cols-2"
        >
          <motion.article
            variants={fadeUp}
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-soft backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/25">
                <Eye className="h-7 w-7" />
              </span>
              <h3 className="text-2xl font-black text-white">Visi</h3>
            </div>
            <p className="mt-6 text-base leading-relaxed text-brand-slate md:text-lg">
              {visionMission.vision}
            </p>
          </motion.article>

          <motion.article
            variants={fadeUp}
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-soft backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/25">
                <Target className="h-7 w-7" />
              </span>
              <h3 className="text-2xl font-black text-white">Misi</h3>
            </div>

            <ul className="mt-6 space-y-3">
              {visionMission.mission.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-relaxed text-brand-slate"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-cyan" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}

export default VisionMission
