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

const MobilePartnerCard = ({ partner, isActive, onSelect }) => {
  const [showLogo, setShowLogo] = useState(false)

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      whileTap={{ scale: 0.96 }}
      aria-pressed={isActive}
      onClick={onSelect}
      className={`group flex h-28 min-w-[72%] snap-center flex-col items-center justify-center rounded-2xl border px-5 text-center shadow-soft backdrop-blur-xl transition sm:hidden ${
        isActive
          ? 'border-accent-cyan/60 bg-accent-cyan/15 shadow-cyan'
          : 'border-white/10 bg-white/[0.06]'
      }`}
    >
      {partner.logo && (
        <img
          src={partner.logo}
          alt={partner.name}
          className={`max-h-10 w-auto object-contain grayscale transition ${
            showLogo ? 'opacity-55' : 'opacity-0'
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
        <span
          className={`text-xl font-black leading-tight tracking-normal transition ${
            isActive ? 'text-white' : 'text-white/[0.4] group-hover:text-white/65'
          }`}
        >
          {partner.name}
        </span>
      )}
      <span
        className={`mt-3 h-1.5 w-8 rounded-full transition ${
          isActive ? 'bg-accent-cyan' : 'bg-white/15'
        }`}
        aria-hidden="true"
      />
    </motion.button>
  )
}

const Partners = () => {
  const [activePartner, setActivePartner] = useState(partners[0]?.name)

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
          className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {partners.map((partner) => (
            <MobilePartnerCard
              key={partner.name}
              partner={partner}
              isActive={activePartner === partner.name}
              onSelect={() => setActivePartner(partner.name)}
            />
          ))}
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
