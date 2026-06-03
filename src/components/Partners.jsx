import { useState } from 'react'
import { motion } from 'framer-motion'
import { partners } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const PartnerCard = ({ partner }) => {
  const [showLogo, setShowLogo] = useState(false)

  return (
    <motion.div
      variants={fadeUp}
      className="flex h-20 items-center justify-center text-center"
    >
      {partner.logo && (
        <img
          src={partner.logo}
          alt={partner.name}
          className={`max-h-10 w-auto object-contain grayscale transition ${
            showLogo ? 'opacity-40' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={(event) => {
            const image = event.currentTarget
            setShowLogo(image.naturalWidth > 8 && image.naturalHeight > 8)
          }}
          onError={() => setShowLogo(false)}
        />
      )}
      {!showLogo && (
        <span className="text-2xl font-black tracking-tight text-white/[0.24]">
          {partner.name}
        </span>
      )}
    </motion.div>
  )
}

const Partners = () => {
  return (
    <section id="partner" className="scroll-mt-24 bg-brand-navy py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="visible"
          animate="visible"
        >
          <p className="text-xs font-black uppercase tracking-[0.42em] text-brand-slate">
            Dipercaya Oleh
          </p>
          <h2 className="mt-3 text-3xl font-black text-white">Mitra Kami</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="visible"
          animate="visible"
          className="mt-12 hidden grid-cols-2 items-center gap-8 sm:grid md:grid-cols-3 lg:grid-cols-6"
        >
          {partners.map((partner) => (
            <PartnerCard key={partner.name} partner={partner} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Partners
