import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { portfolioProjects } from '../data/siteData'
import { fadeUp, staggerContainer } from '../utils/animations'

const PortfolioImage = ({ project }) => {
  const [showImage, setShowImage] = useState(false)

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-primary/35 via-brand-indigo/35 to-accent-cyan/25">
      {project.image && (
        <img
          src={project.image}
          alt={project.name}
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
            showImage ? 'opacity-100' : 'opacity-0'
          }`}
          loading="eager"
          onLoad={(event) => {
            const image = event.currentTarget
            setShowImage(image.naturalWidth > 8 && image.naturalHeight > 8)
          }}
          onError={() => setShowImage(false)}
        />
      )}

      {!showImage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-accent-cyan backdrop-blur">
            <ImageIcon className="h-7 w-7" />
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent-cyan/25 opacity-0 transition duration-500 group-hover:opacity-100" />
    </div>
  )
}

const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="relative scroll-mt-24 bg-brand-navy py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-accent-cyan">
            Portofolio
          </p>
          <h2 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
            Project Identitas Visual Terpilih
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-slate md:text-base">
            Beberapa arah visual yang kami kembangkan untuk brand dengan karakter,
            kebutuhan, dan media penerapan yang berbeda.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="visible"
          animate="visible"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {portfolioProjects.map((project) => (
            <motion.article
              key={project.name}
              variants={fadeUp}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-3 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-accent-cyan/35 hover:shadow-cyan"
            >
              <PortfolioImage project={project} />

              <div className="p-3 pt-5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-accent-cyan">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-black leading-tight text-white">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-xs font-bold text-brand-slate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-2 text-sm font-bold text-accent-cyan transition hover:border-accent-cyan hover:bg-accent-cyan hover:text-brand-navy"
                >
                  Lihat Detail
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
