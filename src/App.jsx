import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */
const destinations = [
  { id: 1, name: 'Kyoto', country: 'Japan', days: '5-7', budget: '¥6,200', tag: 'Culture',
    img: 'https://picsum.photos/seed/kyoto22/800/1000', cols: 'md:col-span-2', rows: 'md:row-span-2' },
  { id: 2, name: 'Marrakech', country: 'Morocco', days: '4-5', budget: '¥3,800', tag: 'Adventure',
    img: 'https://picsum.photos/seed/marrakech9/600/600', cols: '', rows: '' },
  { id: 3, name: 'Lisbon', country: 'Portugal', days: '4-6', budget: '¥4,500', tag: 'Coastal',
    img: 'https://picsum.photos/seed/lisbon7/600/800', cols: '', rows: 'md:row-span-2' },
  { id: 4, name: 'Reykjavik', country: 'Iceland', days: '6-8', budget: '¥8,900', tag: 'Nature',
    img: 'https://picsum.photos/seed/iceland3/600/600', cols: '', rows: '' },
  { id: 5, name: 'Oaxaca', country: 'Mexico', days: '3-5', budget: '¥2,900', tag: 'Gastronomy',
    img: 'https://picsum.photos/seed/oaxaca4/600/600', cols: '', rows: '' },
]

const journals = [
  { id: 1, author: 'Elara Voss', avatar: 'https://i.pravatar.cc/48?u=elara',
    title: '48 Hours in Tbilisi: Wine, Ruins & Unexpected Kindness',
    excerpt: 'How a missed flight led me to the most underrated city in the Caucasus — and a dinner table full of strangers.',
    img: 'https://picsum.photos/seed/tbilisi5/400/260', date: '2026-05-08', likes: 847, replicas: 126 },
  { id: 2, author: 'Kaito Nakamura', avatar: 'https://i.pravatar.cc/48?u=kaito',
    title: 'The Slow Train from Hanoi to Sapa: A Photo Diary',
    excerpt: 'Six hours through mist-covered mountains in a sleeper cabin with no WiFi and too much time to think.',
    img: 'https://picsum.photos/seed/sapa8/400/260', date: '2026-05-07', likes: 632, replicas: 89 },
  { id: 3, author: 'Maren Solberg', avatar: 'https://i.pravatar.cc/48?u=maren',
    title: 'Solo Female in Muscat: What Nobody Tells You',
    excerpt: 'Three weeks in Oman taught me that solitude and loneliness are very different things. Here is what I learned.',
    img: 'https://picsum.photos/seed/muscat1/400/260', date: '2026-05-06', likes: 1203, replicas: 214 },
]

const activities = [
  { id: 1, user: 'Thierry Leclerc', action: 'just published', target: 'Backpacking the Dalmatian Coast in 12 Days', time: '12m ago', avatar: 'https://i.pravatar.cc/40?u=thierry' },
  { id: 2, user: 'Aisha Patel', action: 'replicated', target: 'Weekend in Tallinn: Medieval + Modern', time: '23m ago', avatar: 'https://i.pravatar.cc/40?u=aisha' },
  { id: 3, user: 'Lucas Moreau', action: 'updated itinerary', target: 'Patagonia Trek: El Chaltén to Torres del Paine', time: '41m ago', avatar: 'https://i.pravatar.cc/40?u=lucas' },
  { id: 4, user: 'Sora Kim', action: 'shared', target: '7 Days in Osaka on a Food Budget', time: '1h ago', avatar: 'https://i.pravatar.cc/40?u=sora' },
  { id: 5, user: 'Niamh O\'Brien', action: 'completed', target: 'Solo Through the Scottish Highlands', time: '2h ago', avatar: 'https://i.pravatar.cc/40?u=niamh' },
]

/* ─── Animations ─── */
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }
const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }
const fadeLeft = { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }
const fadeRight = { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }

/* ═══════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <motion.nav
      initial={{ y: -1 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-paper/80 backdrop-blur-xl border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 no-underline group">
          <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center transition-transform group-hover:scale-105">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </span>
          <span className="font-display font-bold text-xl tracking-tight text-ink">Wayfare</span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Explore', 'Plan', 'Journal', 'Tools'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
               className="text-sm text-muted hover:text-ink transition-colors no-underline relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-all hover:after:w-full">
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="hidden md:block text-sm text-muted hover:text-ink transition-colors bg-transparent border-none cursor-pointer">
            Sign in
          </button>
          <button className="text-sm font-body font-medium text-white bg-accent hover:bg-accent-dark transition-all duration-300 px-5 py-2.5 rounded-full border-none cursor-pointer hover:scale-[0.98] active:scale-[0.96]">
            Get started
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

/* ═══════════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════════ */
function Hero() {
  const { scrollY } = useScroll()
  const yHero = useTransform(scrollY, [0, 600], [0, -80])
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0])
  const [destination, setDestination] = useState('')
  const [days, setDays] = useState('')

  return (
    <motion.section style={{ y: yHero, opacity: opacityHero }}
      className="relative min-h-[100dvh] flex items-stretch overflow-hidden"
    >
      {/* Left — Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-16 xl:px-20 pt-28 pb-16">
        <motion.div variants={stagger} initial="hidden" animate="visible">
          {/* Eyebrow */}
          <motion.div variants={fadeLeft} className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[1.5px] bg-accent" />
            <span className="text-xs font-body font-medium tracking-[0.18em] uppercase text-accent">
              Independent Travel, Planned Beautifully
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={fadeLeft}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.95] tracking-tighter text-ink mb-6">
            Plan less.<br/>
            <span className="text-accent">Experience</span><br/>
            more.
          </motion.h1>

          {/* Subhead */}
          <motion.p variants={fadeLeft}
            className="text-lg text-muted max-w-[480px] leading-relaxed mb-10 font-body font-light">
            Build day-by-day itineraries from real travelers' routes — not generic lists. Drag, drop, and go.
          </motion.p>

          {/* Search Form */}
          <motion.div variants={fadeLeft}
            className="bg-white rounded-2xl p-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] border border-border max-w-lg">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 text-sm font-body bg-transparent text-ink placeholder:text-muted border-none outline-none rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Days"
                  value={days}
                  onChange={e => setDays(e.target.value)}
                  className="w-20 px-4 py-3.5 text-sm font-body bg-transparent text-ink placeholder:text-muted border-none outline-none rounded-xl"
                />
                <button className="px-6 py-3.5 text-sm font-body font-medium text-white bg-accent hover:bg-accent-dark rounded-xl transition-all duration-300 border-none cursor-pointer hover:scale-[0.98] active:scale-[0.96] whitespace-nowrap">
                  Plan trip
                </button>
              </div>
            </div>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadeLeft} className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/32?u=${i + 100}`} alt="" className="w-8 h-8 rounded-full border-2 border-paper" />
              ))}
            </div>
            <span className="text-xs text-muted font-body">
              <span className="font-semibold text-ink">2,847</span> itineraries created this week
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Right — Hero Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-paper via-transparent to-transparent z-10" />
        <img
          src="https://picsum.photos/seed/travel-hero-main/1200/1600"
          alt="Scenic landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Floating card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-12 left-12 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.12)] border border-white/20 max-w-xs"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-body font-medium text-accent tracking-wide uppercase">Trending now</span>
          </div>
          <p className="font-display font-semibold text-ink text-lg leading-tight">Albanian Riviera</p>
          <p className="text-xs text-muted mt-1 font-body">+340% searches this month</p>
        </motion.div>
      </div>
    </motion.section>
  )
}

/* ═══════════════════════════════════════════════════════════
   DESTINATIONS
   ═══════════════════════════════════════════════════════════ */
function DestinationCard({ dest, index }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-[1.75rem] ${dest.cols} ${dest.rows} cursor-pointer`}
    >
      <div className="aspect-square md:aspect-auto md:h-full">
        <img src={dest.img} alt={dest.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <span className="inline-block text-[10px] font-body font-semibold tracking-[0.15em] uppercase text-accent-light bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full mb-3">
          {dest.tag}
        </span>
        <h3 className="font-display font-bold text-white text-2xl md:text-3xl leading-tight">{dest.name}</h3>
        <p className="text-white/70 text-sm font-body mt-1">{dest.country}</p>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/15">
          <span className="text-xs text-white/80 font-body">
            <span className="font-semibold text-white">{dest.days}</span> days
          </span>
          <span className="text-xs text-white/80 font-body">
            from <span className="font-semibold text-white">{dest.budget}</span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function Destinations() {
  return (
    <section id="explore" className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
        {/* Header */}
        <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-accent mb-3 block">Explore</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-ink">
              Popular destinations
            </h2>
          </div>
          <a href="#" className="mt-4 md:mt-0 text-sm text-muted hover:text-accent transition-colors no-underline font-body flex items-center gap-2 group">
            View all
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </motion.div>

        {/* Grid */}
        <motion.div variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[280px]"
        >
          {destinations.map((d, i) => <DestinationCard key={d.id} dest={d} index={i} />)}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   JOURNALS
   ═══════════════════════════════════════════════════════════ */
function JournalCard({ journal }) {
  return (
    <article className="group bg-white rounded-[1.5rem] overflow-hidden border border-border hover:border-transparent transition-all duration-500 hover:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.08)]">
      <div className="overflow-hidden">
        <img src={journal.img} alt={journal.title}
          className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-6 md:p-7">
        {/* Author */}
        <div className="flex items-center gap-3 mb-4">
          <img src={journal.avatar} alt="" className="w-8 h-8 rounded-full" />
          <div>
            <span className="text-sm font-body font-medium text-ink">{journal.author}</span>
            <span className="text-xs text-muted font-body ml-2">{journal.date}</span>
          </div>
        </div>
        <h3 className="font-display font-semibold text-xl tracking-tight text-ink leading-tight group-hover:text-accent transition-colors duration-300">
          {journal.title}
        </h3>
        <p className="text-sm text-muted font-body leading-relaxed mt-3 line-clamp-2">{journal.excerpt}</p>
        <div className="flex items-center gap-4 mt-5 pt-4 border-t border-border">
          <span className="text-xs text-muted font-body flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            {journal.likes}
          </span>
          <span className="text-xs text-muted font-body flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>
            {journal.replicas} replicas
          </span>
          <button className="ml-auto text-xs font-body font-medium text-accent hover:text-accent-dark transition-colors bg-transparent border-none cursor-pointer flex items-center gap-1 group/btn">
            Use this route
            <svg className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </article>
  )
}

function Journals() {
  return (
    <section id="journal" className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
        <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-accent mb-3 block">Journal</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-ink">
              Stories from the road
            </h2>
          </div>
          <a href="#" className="mt-4 md:mt-0 text-sm text-muted hover:text-accent transition-colors no-underline font-body flex items-center gap-2 group">
            Read more
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {journals.map(j => <JournalCard key={j.id} journal={j} />)}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   ACTIVITY FEED
   ═══════════════════════════════════════════════════════════ */
function ActivityItem({ activity, index }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex items-start gap-4 py-4 border-b border-border last:border-b-0"
    >
      <img src={activity.avatar} alt="" className="w-10 h-10 rounded-full flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-body text-ink leading-relaxed">
          <span className="font-semibold">{activity.user}</span>
          <span className="text-muted"> {activity.action} </span>
          <span className="font-medium text-ink">{activity.target}</span>
        </p>
        <span className="text-xs text-muted font-body font-mono">{activity.time}</span>
      </div>
    </motion.div>
  )
}

function ActivityFeed() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 bg-paper">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left text */}
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fadeRight}>
            <span className="text-xs font-body font-semibold tracking-[0.15em] uppercase text-accent mb-3 block">Community</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight text-ink leading-[0.95]">
              A city that<br/>never sleeps.
            </h2>
            <p className="text-muted font-body text-lg leading-relaxed mt-5 max-w-md">
              Real-time updates from travelers planning, sharing, and completing itineraries around the world right now.
            </p>
          </motion.div>
          <motion.div variants={fadeRight} className="mt-8">
            <button className="text-sm font-body font-medium text-white bg-accent hover:bg-accent-dark transition-all duration-300 px-6 py-3 rounded-full border-none cursor-pointer hover:scale-[0.98] active:scale-[0.96]">
              Join the community
            </button>
          </motion.div>
        </motion.div>

        {/* Right feed */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="bg-white rounded-[1.75rem] p-6 md:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-border"
        >
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-body font-semibold tracking-[0.1em] uppercase text-ink">Live activity</span>
          </div>
          <motion.div variants={fadeUp}>
            {activities.map((a, i) => <ActivityItem key={a.id} activity={a} index={i} />)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   CTA SECTION
   ═══════════════════════════════════════════════════════════ */
function CtaSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1400px] mx-auto bg-ink rounded-[2rem] p-10 md:p-16 lg:p-20 relative overflow-hidden"
      >
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10 max-w-2xl">
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-white leading-[0.95]">
            Your next trip starts with a single search.
          </h2>
          <p className="text-white/50 font-body text-lg leading-relaxed mt-5 max-w-md">
            No account needed. Type a destination, pick your days, and get a real itinerary in seconds.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button className="px-7 py-3.5 text-sm font-body font-semibold text-ink bg-white hover:bg-white/90 rounded-full transition-all duration-300 border-none cursor-pointer hover:scale-[0.98] active:scale-[0.96]">
              Start planning
            </button>
            <button className="px-7 py-3.5 text-sm font-body font-medium text-white/70 hover:text-white border border-white/20 rounded-full transition-all duration-300 bg-transparent cursor-pointer">
              Browse destinations
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════ */
function Footer() {
  const cols = [
    { title: 'Product', links: ['Explore', 'Plan a trip', 'Travel tools', 'Pricing'] },
    { title: 'Community', links: ['Travel journal', 'Leaderboard', 'API', 'Developers'] },
    { title: 'Company', links: ['About', 'Careers', 'Press kit', 'Contact'] },
  ]

  return (
    <footer className="border-t border-border px-6 md:px-10 py-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </span>
              <span className="font-display font-bold text-lg tracking-tight text-ink">Wayfare</span>
            </div>
            <p className="text-sm text-muted font-body leading-relaxed max-w-[220px]">
              Independent travel planning, made beautiful.
            </p>
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-body font-semibold tracking-[0.12em] uppercase text-ink mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted hover:text-ink transition-colors no-underline font-body">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border gap-4">
          <span className="text-xs text-muted font-body">&copy; 2026 Wayfare. All rights reserved.</span>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" className="text-xs text-muted hover:text-ink transition-colors no-underline font-body">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════════════════ */
function App() {
  return (
    <div className="bg-paper font-body text-ink antialiased">
      <Navbar />
      <Hero />
      <Destinations />
      <Journals />
      <ActivityFeed />
      <CtaSection />
      <Footer />
    </div>
  )
}

export default App
