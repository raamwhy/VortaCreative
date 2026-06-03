import { Camera, Mail, MapPin, MessageCircle, Music2, Send, ShieldCheck } from 'lucide-react'
import { brand, footerLinks } from '../data/siteData'

const socialIcons = [Camera, Music2, Send, MessageCircle]

const Footer = () => {
  return (
    <footer className="bg-footer-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <a href="#beranda" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-2xl font-bold">
              Vorta<span className="text-accent-cyan">Creative</span>
            </span>
          </a>
          <p className="max-w-xs text-sm italic leading-relaxed text-white/60">
            {brand.tagline}
          </p>
          <div className="flex gap-3">
            {socialIcons.map((Icon, index) => (
              <a
                key={footerLinks.social[index]}
                href={brand.whatsappLink}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-white/55 transition hover:bg-accent-cyan hover:text-brand-navy"
                target="_blank"
                rel="noreferrer"
                aria-label={footerLinks.social[index]}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 rounded-lg bg-white/[0.08] px-4 py-2 text-xs font-medium text-white/55">
            <ShieldCheck className="h-4 w-4 text-accent-cyan" />
            Studio Desain Terverifikasi
          </span>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-white">
            Navigasi
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/55">
            {footerLinks.navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-accent-cyan">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-white">
            Layanan
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/55">
            {footerLinks.services.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition hover:text-accent-cyan">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-white">
            Kontak
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-white/55">
            {footerLinks.contact.map((item, index) => {
              const Icon = [Mail, MessageCircle, Camera, MapPin][index] || Mail

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center gap-2 transition hover:text-accent-cyan"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-accent-cyan" />
                    <span>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/35 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>(c) 2026 VortaCreative - All Rights Reserved</p>
          <p>Logo & brand identity studio for growing brands</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
