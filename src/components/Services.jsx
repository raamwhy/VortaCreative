import { motion } from 'framer-motion'
import { ArrowRight, Building2, Users } from 'lucide-react'
import { serviceNeeds } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const iconMap = {
  building: Building2,
  users: Users,
}

const Services = () => {
  return (
    <section id="layanan" className="scroll-mt-24 bg-paper-soft py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Layanan Kami
          </p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Desain Untuk Semua Kebutuhan Brand
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-brand-slate md:text-base">
            Kami paham setiap bisnis dan pribadi punya kebutuhan visual yang
            beragam. Maka dari itu, VortaCreative menawarkan berbagai layanan
            desain sebagai solusi untuk memenuhi kebutuhan brand yang dapat
            disesuaikan dengan berbagai kebutuhan.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="visible"
          animate="visible"
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {serviceNeeds.map((item) => {
            const Icon = iconMap[item.icon] || Building2

            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-accent-cyan/40 hover:shadow-cyan"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/20">
                    <Icon className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-accent-cyan">
                      {item.eyebrow}
                    </p>
                    <h3 className="text-2xl font-black text-white">{item.title}</h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-brand-slate">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#kontak"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-cyan"
                >
                  Pelajari lebih lanjut
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
