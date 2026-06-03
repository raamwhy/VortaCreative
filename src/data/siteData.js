import logo from '../assets/images/logo.png'
import heroBranding from '../assets/images/hero-branding.jpg'
import portfolioCoffee from '../assets/images/portfolio-coffee.jpg'
import portfolioTech from '../assets/images/portfolio-tech.jpg'
import portfolioEsports from '../assets/images/portfolio-esports.jpg'

export const brand = {
  name: 'VortaCreative',
  logo,
  tagline: 'Teman nyaman membangun brand. Logo, identitas, dan visual yang siap dipakai.',
  taglineId: 'Studio desain independen untuk logo dan brand identity yang rapi, kuat, dan mudah diingat.',
  whatsappLink:
    'https://wa.me/6281234567890?text=Halo%20VortaCreative,%20saya%20ingin%20diskusi%20proyek%20desain',
}

export const navLinks = [
  { label: 'Profil', href: '#profil' },
  { label: 'Visi Misi', href: '#visi-misi' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Contact', href: '#kontak' },
]

export const hero = {
  eyebrow: '#TEMANBRANDYANGSIAPBERKEMBANG',
  titleStart: 'Bangun brand yang kuat,',
  highlight: 'vortacreative',
  titleEnd: 'selalu nemenin!',
  description:
    'Logo, brand identity, rebranding, dan materi visual untuk bisnis, komunitas, maupun personal brand Anda.',
  image: heroBranding,
  stats: [
    { value: '120+', label: 'Brand Identity' },
    { value: '80+', label: 'Logo Project' },
    { value: '4.9/5', label: 'Client Rating' },
  ],
}

export const portfolioProjects = [
  {
    name: 'Aroma Senja',
    category: 'Minimalist Coffee Logo',
    description:
      'Desain logo untuk kedai kopi lokal dengan gaya minimalis, hangat, dan mudah diterapkan pada gelas, signage, hingga kemasan.',
    image: portfolioCoffee,
    tags: ['Logo Design', 'Coffee Brand', 'Minimalist'],
  },
  {
    name: 'AethelWorks',
    category: 'Tech Startup Identity',
    description:
      'Logo dan identitas visual untuk startup teknologi dengan pendekatan futuristik, geometris, dan profesional.',
    image: portfolioTech,
    tags: ['Brand Identity', 'Tech Startup', 'Geometric'],
  },
  {
    name: 'Kicau Mania Esports',
    category: 'Mascot Esports Logo',
    description:
      'Desain logo untuk komunitas atau tim esports dengan karakter maskot yang bold, energik, dan mudah dikenali.',
    image: portfolioEsports,
    tags: ['Mascot Logo', 'Esports', 'Bold Identity'],
  },
]

export const serviceNeeds = [
  {
    eyebrow: 'Kebutuhan',
    title: 'Bisnis',
    icon: 'building',
    description:
      'Solusi identitas visual profesional untuk operasional brand, launching produk, kampanye promosi, dan kebutuhan bisnis lainnya.',
    bullets: [
      'Logo & Identitas Brand',
      'Company Profile & Pitch Deck',
      'Packaging & Merchandise',
      'Konten Promosi Berkala',
    ],
  },
  {
    eyebrow: 'Kebutuhan',
    title: 'Pribadi',
    icon: 'users',
    description:
      'Nikmati proses desain yang nyaman untuk personal brand, komunitas, event, dan kebutuhan visual yang lebih personal.',
    bullets: [
      'Personal Logo',
      'Event & Campaign Visual',
      'Social Media Kit',
      'Merchandise Komunitas',
    ],
  },
]

export const partners = [
  { name: 'KulinaCo', logo: null },
  { name: 'Mandiri Kreatif', logo: null },
  { name: 'BNI Creative', logo: null },
  { name: 'Buildora', logo: null },
  { name: 'UrbanCraft', logo: null },
  { name: 'Localmate', logo: null },
]

export const about = {
  title: 'Profil Perusahaan',
  subtitle: 'Studio desain independen yang berfokus pada logo dan identitas merek.',
  description:
    'VortaCreative adalah studio desain independen yang berspesialisasi dalam perancangan logo dan identitas merek atau Brand Identity. Kami membantu bisnis skala kecil, komunitas, hingga organisasi untuk menerjemahkan nilai inti mereka menjadi sebuah karya visual yang kuat, berkarakter, dan mudah diingat.',
  description2: '',
  image: null,
  highlights: [
    {
      title: 'Strategic Design',
      description: 'Setiap visual dirancang berdasarkan karakter, tujuan, dan positioning brand.',
    },
    {
      title: 'Collaborative Process',
      description: 'Client dilibatkan agar hasil akhir tetap sesuai arah dan kebutuhan brand.',
    },
    {
      title: 'Timeless Identity',
      description: 'Fokus pada desain yang relevan, kuat, dan tidak mudah terlihat usang.',
    },
  ],
}

export const visionMission = {
  title: 'Visi & Misi',
  vision:
    'Menjadi studio desain andalan yang menghasilkan identitas visual yang timeless dan berdampak besar bagi pertumbuhan brand.',
  mission: [
    'Menciptakan logo yang tidak hanya estetis, tetapi juga memiliki makna dan filosofi yang kuat.',
    'Memberikan layanan desain yang kolaboratif dan transparan untuk setiap client.',
    'Membantu brand tampil lebih konsisten melalui identitas visual yang rapi dan mudah diterapkan.',
    'Menghasilkan desain yang relevan, fleksibel, dan siap digunakan di berbagai media.',
  ],
}

export const advantages = [
  {
    title: 'Meaningful Concept',
    description: 'Setiap desain dibangun dari riset singkat, konsep, dan filosofi visual yang jelas.',
  },
  {
    title: 'Clean Visual System',
    description: 'Logo dan elemen brand dibuat agar mudah diterapkan ke berbagai media.',
  },
  {
    title: 'Collaborative Workflow',
    description: 'Proses desain dilakukan secara terbuka melalui diskusi, preview, dan revisi terarah.',
  },
  {
    title: 'Ready to Use Files',
    description: 'File akhir disiapkan dalam format yang mudah digunakan untuk digital maupun cetak.',
  },
]

export const whyStats = [
  { value: '120+', label: 'Brand Identity' },
  { value: '80+', label: 'Logo Project' },
  { value: '40+', label: 'Business Partner' },
  { value: '4.9', label: 'Client Rating' },
]

export const contactInfo = [
  {
    label: 'Email',
    value: 'hello@vortacreative.com',
    href: 'mailto:hello@vortacreative.com',
  },
  {
    label: 'WhatsApp',
    value: '+62 812-3456-7890',
    href: brand.whatsappLink,
  },
  { label: 'Instagram', value: '@vortacreative', href: null },
  { label: 'Behance', value: 'behance.net/vortacreative', href: null },
  { label: 'Lokasi', value: 'Creative Hub Tangerang, Indonesia', href: null },
]

export const footerLinks = {
  navigation: [
    { label: 'Profil Perusahaan', href: '#profil' },
    { label: 'Visi Misi', href: '#visi-misi' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Why Choose Us', href: '#keunggulan' },
    { label: 'Contact & Maps', href: '#kontak' },
  ],
  services: [
    { label: 'Custom Logo Design', href: '#layanan' },
    { label: 'Brand Guidelines', href: '#layanan' },
    { label: 'Rebranding', href: '#layanan' },
    { label: 'Visual Campaign', href: '#layanan' },
  ],
  contact: [
    { label: 'hello@vortacreative.com', href: 'mailto:hello@vortacreative.com' },
    { label: '+62 812-3456-7890', href: brand.whatsappLink },
    { label: '@vortacreative', href: '#kontak' },
    { label: 'Creative Hub Tangerang', href: '#kontak' },
  ],
  social: ['Instagram', 'TikTok', 'Behance', 'Dribbble'],
}
