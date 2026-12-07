import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Search, Instagram,
  MapPin, Phone, MessageCircle, Sparkles, Play, ChevronLeft, ChevronRight
} from 'lucide-react'

const wa = 'https://wa.me/919032070000?text=Hello%20Chhaganlal%20Jewels%2C%20I%27d%20like%20to%20enquire%20about%20your%20collection.'
const maps = 'https://www.google.com/maps/search/?api=1&query=Chhaganlal+Jewels+Kokapet+Hyderabad'

const collections = [
  { name: 'Gold Jewellery', note: 'Tradition, crafted to last', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85', tag: 'TIMELESS CLASSICS' },
  { name: 'Diamond Jewellery', note: 'A little brilliance, every day', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85', tag: 'MODERN ELEGANCE' },
  { name: 'Kundan & Polki', note: 'Heritage in every detail', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85', tag: 'ARTISANAL BEAUTY' },
  { name: 'Imitation Jewellery', note: 'Statement looks, made effortless', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85', tag: 'EVERYDAY OCCASIONS' },
]

const products = [
  { name: 'Emerald Kundan Necklace', category: 'Kundan & Polki', detail: 'A statement inspired by timeless Indian artistry.', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85' },
  { name: 'Diamond Floral Set', category: 'Diamond', detail: 'Delicate brilliance with an elegant silhouette.', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85' },
  { name: 'Traditional Gold Haram', category: 'Gold', detail: 'A classic expression of celebration and craft.', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85' },
  { name: 'Occasion Jhumkas', category: 'Imitation', detail: 'An expressive finishing touch for every occasion.', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85' },
]

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }

function BrandMark() {
  return <a href="#home" className="brand" aria-label="Chhaganlal Jewels home">
    <span className="brand-symbol">〰</span>
    <span className="brand-name">CHHAGANLAL <b>JEWELS</b><small>EST. 1956</small></span>
  </a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null)
  const [showVideo, setShowVideo] = useState(false)
  const filters = ['All', 'Gold', 'Diamond', 'Kundan & Polki', 'Imitation']
  const visibleProducts = useMemo(() => activeFilter === 'All' ? products : products.filter(p => p.category === activeFilter), [activeFilter])

  return <main>
    <div className="announcement"><span>A LEGACY OF CRAFTSMANSHIP</span><i /> <span>VISIT OUR KOKAPET SHOWROOM</span></div>
    <header className="site-header">
      <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      <BrandMark />
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
        <a href="#featured" onClick={() => setMenuOpen(false)}>Discover</a>
        <a href="#legacy" onClick={() => setMenuOpen(false)}>Our Legacy</a>
        <a href="#showroom" onClick={() => setMenuOpen(false)}>Visit Us</a>
      </nav>
      <a className="header-cta" href={wa} target="_blank" rel="noreferrer">Enquire <ArrowUpRight size={15}/></a>
    </header>

    <section className="hero" id="home">
      <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1800&q=85">
        <source src="/videos/hero-film.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content">
        <motion.p className="eyebrow light" initial="hidden" animate="visible" variants={fadeUp}>CHHAGANLAL JEWELS · KOKAPET, HYDERABAD</motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .12 }}>A legacy of beauty.<br/><em>Made to be treasured.</em></motion.h1>
        <motion.p className="hero-copy" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .22 }}>Discover distinctive jewellery, timeless craftsmanship and pieces for every meaningful moment.</motion.p>
        <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: .32 }}>
          <a className="button button-gold" href="#collections">Explore collections <ArrowRight size={16}/></a>
          <a className="button button-outline" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Enquire on WhatsApp</a>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>ESTABLISHED 1956</span><span>01 — 04</span><a href="#collections">SCROLL TO DISCOVER <ArrowDown size={14}/></a></div>
    </section>

    <section className="intro section-pad">
      <div className="intro-mark">✳</div>
      <p className="eyebrow">THE ART OF ADORNMENT</p>
      <h2>Jewellery for the moments<br/><em>that become memories.</em></h2>
      <p className="section-copy">From enduring gold classics to expressive statement designs, discover a considered collection for celebrations, milestones and everyday elegance.</p>
    </section>

    <section className="collections section-pad" id="collections">
      <div className="section-heading"><div><p className="eyebrow">FIND YOUR FOREVER PIECE</p><h2>Explore our <em>collections</em></h2></div><a className="text-link" href={wa} target="_blank" rel="noreferrer">Ask about a design <ArrowUpRight size={16}/></a></div>
      <div className="collection-grid">
        {collections.map((item, i) => <motion.a href="#featured" className="collection-card" key={item.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={fadeUp} transition={{ delay: i * .08 }}>
          <img src={item.image} alt={item.name} loading="lazy"/><div className="collection-overlay"/><div className="collection-info"><span>{item.tag}</span><h3>{item.name}</h3><p>{item.note}</p><b>Discover <ArrowUpRight size={15}/></b></div>
        </motion.a>)}
      </div>
    </section>

    <section className="featured section-pad" id="featured">
      <div className="section-heading"><div><p className="eyebrow">A FEW THINGS TO FALL FOR</p><h2>Featured <em>pieces</em></h2></div><p className="muted-note">A glimpse into our world of detail and design.</p></div>
      <div className="filter-row">{filters.map(f => <button key={f} className={activeFilter === f ? 'filter active' : 'filter'} onClick={() => setActiveFilter(f)}>{f}</button>)}</div>
      <div className="product-grid">
        {visibleProducts.map((p, i) => <motion.button layout className="product-card" key={p.name} onClick={() => setSelectedProduct(p)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .05 }}>
          <div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/><span className="product-view">View piece <ArrowUpRight size={14}/></span></div>
          <div className="product-meta"><span>{p.category}</span><h3>{p.name}</h3><p>Enquire for details</p></div>
        </motion.button>)}
      </div>
      <p className="catalogue-note"><Sparkles size={15}/> Our online gallery is a preview. Visit us or enquire for current availability and details.</p>
    </section>

    <section className="showroom" id="showroom">
      <div className="showroom-media">
        <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1800&q=85">
          <source src="/videos/showroom-film.mp4" type="video/mp4"/>
        </video>
        <button className="play-button" onClick={() => setShowVideo(true)} aria-label="Play showroom film"><Play fill="currentColor" size={19}/></button>
      </div>
      <div className="showroom-copy"><p className="eyebrow">A WARM WELCOME AWAITS</p><h2>See the beauty<br/><em>in person.</em></h2><p>Step into our Kokapet showroom and explore our collections with personalised assistance from our team.</p><div className="showroom-details"><span><MapPin size={16}/> Kokapet, Hyderabad, Telangana</span><span><Phone size={16}/> +91 90320 70000</span></div><a className="button button-dark" href={maps} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="legacy section-pad" id="legacy">
      <div className="legacy-stamp"><span>CHHAGANLAL</span><b>1956</b><span>JEWELS</span></div>
      <div className="legacy-copy"><p className="eyebrow">ROOTED IN HERITAGE</p><h2>Since 1956.<br/><em>And every day, anew.</em></h2><p>For generations, the joy of jewellery has been about more than what we wear. It is about the people, traditions and memories we carry with us. Discover the Chhaganlal experience in Kokapet.</p><a className="text-link" href={maps} target="_blank" rel="noreferrer">Find our showroom <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="contact-band"><div><p className="eyebrow light">YOUR NEXT TREASURE IS WAITING</p><h2>Let's find something <em>beautiful.</em></h2></div><a className="button button-gold" href={wa} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16}/></a></section>

    <footer className="footer">
      <div className="footer-main"><div><BrandMark/><p>Timeless designs. Meaningful moments.<br/>A legacy since 1956.</p></div><div className="footer-links"><span>EXPLORE</span><a href="#collections">Collections</a><a href="#featured">Featured pieces</a><a href="#legacy">Our legacy</a></div><div className="footer-links"><span>VISIT</span><a href={maps} target="_blank" rel="noreferrer">Kokapet, Hyderabad</a><a href={wa} target="_blank" rel="noreferrer">WhatsApp enquiries</a><a href="https://www.instagram.com/chhaganlal_jewels/" target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Chhaganlal Jewels. All rights reserved.</span><span>CRAFTED WITH CARE · EST. 1956</span></div>
    </footer>

    <a className="whatsapp-float" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={21}/></a>

    <AnimatePresence>{selectedProduct && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProduct(null)}><motion.div className="product-modal" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProduct(null)}><X/></button><img src={selectedProduct.image} alt={selectedProduct.name}/><div><p className="eyebrow">{selectedProduct.category}</p><h2>{selectedProduct.name}</h2><p>{selectedProduct.detail}</p><a className="button button-dark" href={wa} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16}/></a></div></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{showVideo && <motion.div className="modal-backdrop video-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowVideo(false)}><button className="modal-close video-close" onClick={() => setShowVideo(false)}><X/></button><video src="/videos/showroom-film.mp4" controls autoPlay playsInline onClick={e => e.stopPropagation()}/></motion.div>}</AnimatePresence>
  </main>
}

export default App
