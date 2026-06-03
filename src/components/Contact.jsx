import { motion } from 'framer-motion'
import { Building2, Camera, Mail, MapPin, MessageCircle } from 'lucide-react'
import { brand, contactInfo } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const iconMap = {
  Email: Mail,
  WhatsApp: MessageCircle,
  Instagram: Camera,
  Behance: Building2,
  Lokasi: MapPin,
}

const Contact = () => {
  return (
    <section id="kontak" className="scroll-mt-24 bg-paper-soft py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Contact & Maps
          </p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Mulai Diskusi Proyekmu
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-slate md:text-base">
            Ceritakan kebutuhan logo atau brand identity-mu, dan kami akan bantu
            susun arah visual yang sesuai.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={staggerContainer}
            initial="visible"
            animate="visible"
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-soft backdrop-blur-xl md:p-8"
          >
            <h3 className="text-xl font-black text-white">Kontak Studio</h3>
            <div className="mt-6 space-y-4">
              {contactInfo.map((item) => {
                const Icon = iconMap[item.label] || Mail

                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan ring-1 ring-accent-cyan/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-black text-white">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm text-brand-slate transition hover:text-accent-cyan"
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-brand-slate">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <a
              href={brand.whatsappLink}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent-cyan px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:shadow-cyan"
              target="_blank"
              rel="noreferrer"
            >
              Hubungi via WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="visible"
            animate="visible"
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-soft backdrop-blur-xl"
          >
            <iframe
              title="Peta lokasi studio"
              src="https://www.google.com/maps?q=Tangerang%2C%20Banten%2C%20Indonesia&output=embed"
              className="h-full min-h-[360px] w-full rounded-2xl border-0 grayscale brightness-75 contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
