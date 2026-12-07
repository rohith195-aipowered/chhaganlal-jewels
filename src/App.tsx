import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Menu, X, MessageCircle, MapPin,
  Instagram, Play, Gem, Flower2, Award, Tag
} from 'lucide-react'

const wa = 'https://wa.me/919032070000?text=Hello%20Chhaganlal%20Jewels%2C%20I%27d%20like%20to%20enquire%20about%20your%20collection.'
const maps = 'https://www.google.com/maps/search/?api=1&query=Chhaganlal+Jewels+Kokapet+Hyderabad'

const signature = [
  { name: 'Feather Kundan', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85', tag: 'TRADITIONAL CRAFT' },
  { name: 'South Sea Pearls', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85', tag: 'TIMELESS ELEGANCE' },
  { name: 'Customised Jewellery', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85', tag: 'MADE PERSONAL' },
  { name: 'Bridal Collection', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85', tag: 'FOR YOUR BIG DAY' },
]

function Brand() {
  return <a className="brand" href="#home" aria-label="Chhaganlal Jewels home">
    <span className="brand-mark">⌁</span>
    <span className="brand-copy">Chhaganlal Jewels<small>EST. 1956</small></span>
  </a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  return <main>
    <header className="topbar">
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <Brand/>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#collections" onClick={() => setMenuOpen(false)}>Collections <span>⌄</span></a>
        <a href="#signature" onClick={() => setMenuOpen(false)}>Customised</a>
        <a href="#legacy" onClick={() => setMenuOpen(false)}>Our Legacy</a>
        <a href="#visit" onClick={() => setMenuOpen(false)}>Visit Us</a>
      </nav>
      <a className="nav-enquire" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Enquire on WhatsApp</a>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">SINCE 1956 <span>—</span></p>
        <h1>A Legacy of<br/><em>Timeless Jewellery</em></h1>
        <p className="hero-description">Exquisite Gold &amp; Imitation Jewellery Collections for Every Occasion.</p>
        <div className="hero-buttons">
          <a className="gold-button" href="#collections">Explore Collections <ArrowRight size={16}/></a>
          <a className="outline-button" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Enquire Now</a>
        </div>
        <div className="trust-points">
          <span><Gem/> Authentic<br/>Quality</span>
          <span><Flower2/> Customised<br/>Designs</span>
          <span><Award/> Wide Range<br/>of Designs</span>
          <span><Tag/> Reasonable<br/>Prices</span>
        </div>
      </div>
      <div className="hero-film">
        <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85">
          <source src="/videos/hero-film.mp4" type="video/mp4"/>
        </video>
        <div className="film-caption"><span>THE CHHAGANLAL EXPERIENCE</span><span>01 / 02</span></div>
      </div>
    </section>

    <section className="collection-banners" id="collections">
      <a className="banner-card gold-banner" href={wa} target="_blank" rel="noreferrer">
        <img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85" alt="Gold jewellery collection"/>
        <div><span>GOLD COLLECTION</span><h2>Gold Jewellery</h2><p>Traditional, Bridal &amp; Contemporary<br/>Designs in Pure Gold.</p><b>Explore Gold <ArrowRight size={15}/></b></div>
      </a>
      <a className="banner-card imitation-banner" href={wa} target="_blank" rel="noreferrer">
        <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85" alt="Imitation jewellery collection"/>
        <div><span>IMITATION COLLECTION</span><h2>Imitation Jewellery</h2><p>Elegant &amp; Trendy Designs for<br/>Everyday Wear &amp; Occasions.</p><b>Explore Imitation <ArrowRight size={15}/></b></div>
      </a>
    </section>

    <section className="signature-section" id="signature">
      <div className="section-title"><i/><h2>Our Signature Collections</h2><i/></div>
      <div className="signature-grid">
        {signature.map((item, index) => <motion.a className="signature-card" href={wa} target="_blank" rel="noreferrer" key={item.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.07}}>
          <img src={item.image} alt={item.name}/>
          <div className="signature-overlay"><small>{item.tag}</small><h3>{item.name}</h3></div>
          <span className="round-arrow"><ArrowUpRight size={17}/></span>
        </motion.a>)}
      </div>
    </section>

    <section className="story-visit">
      <article className="story-panel" id="legacy">
        <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85" alt="Jewellery craftsmanship"/>
        <div className="story-copy"><span>OUR LEGACY</span><h2>The Chhaganlal Story</h2><p>A trusted name in jewellery, bringing together craftsmanship, thoughtful designs and pieces that celebrate life's special moments.</p><a href={wa} target="_blank" rel="noreferrer">Read Our Story <ArrowRight size={15}/></a></div>
        <div className="est-seal"><span>EST.</span><b>1956</b></div>
      </article>
      <article className="visit-panel" id="visit">
        <div className="visit-film">
          <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85">
            <source src="/videos/showroom-film.mp4" type="video/mp4"/>
          </video>
        </div>
        <div className="visit-copy"><span>VISIT OUR SHOWROOM</span><h2>Kokapet, Hyderabad</h2><p>Experience our collections in person with personalised assistance.</p><div><a href={maps} target="_blank" rel="noreferrer"><MapPin size={14}/> Get Directions</a><a href={wa} target="_blank" rel="noreferrer"><MessageCircle size={14}/> WhatsApp Us</a></div></div>
      </article>
    </section>

    <footer className="footer">
      <Brand/>
      <p>Timeless jewellery. Meaningful moments.</p>
      <div className="footer-links"><a href="#collections">Collections</a><a href="#legacy">Our Legacy</a><a href="#visit">Visit Us</a><a href="https://www.instagram.com/chhaganlal_jewels/" target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a></div>
      <small>© {new Date().getFullYear()} Chhaganlal Jewels. All rights reserved.</small>
    </footer>

    <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={21}/></a>
    <AnimatePresence>{showVideo && <motion.div className="video-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setShowVideo(false)}><button onClick={()=>setShowVideo(false)} aria-label="Close video"><X/></button><video src="/videos/showroom-film.mp4" controls autoPlay playsInline onClick={e=>e.stopPropagation()}/></motion.div>}</AnimatePresence>
    <button className="hidden-video-trigger" onClick={()=>setShowVideo(true)} aria-label="Open showroom video"><Play size={1}/></button>
  </main>
}
