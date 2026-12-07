import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Menu, X, MessageCircle, MapPin, Instagram, Gem, Flower2, Award, Tag } from 'lucide-react'

const WHATSAPP = 'https://wa.me/919032070000?text=Hello%20Chhaganlal%20Jewels%2C%20I%27d%20like%20to%20enquire%20about%20your%20collection.'
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=Chhaganlal+Jewels+Kokapet+Hyderabad'
const featured = [
  { name: 'Statement Necklace', detail: 'A classic occasion look', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85' },
  { name: 'Traditional Earrings', detail: 'A timeless finishing touch', image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85' },
  { name: 'Bridal Statement', detail: 'For celebrations and milestones', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85' },
  { name: 'Pearl Details', detail: 'Soft, understated elegance', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85' },
  { name: 'Classic Ring', detail: 'A piece to treasure', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85' },
  { name: 'Modern Pendant', detail: 'An everyday design idea', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85' },
]
const signature = [
  { name: 'Feather Kundan Collection', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=90', label: 'SIGNATURE CRAFT' },
  { name: 'South Sea Pearls', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=90', label: 'TIMELESS BEAUTY' },
  { name: 'Customised Jewellery', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=90', label: 'MADE FOR YOU' },
  { name: 'Bridal Collection', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=90', label: 'YOUR BIG DAY' },
]
function Brand(){return <a className="brand" href="#home"><span className="brand-symbol" aria-hidden="true">CJ</span><span className="brand-name">Chhaganlal Jewels<small>BY MUKESH</small></span></a>}
export default function App(){
 const [menu,setMenu]=useState(false)
 useEffect(()=>{
  const footer=document.querySelector('.footer')
  const floatingButton=document.querySelector('.whatsapp-float')
  if(!footer||!floatingButton||typeof IntersectionObserver==='undefined') return
  const observer=new IntersectionObserver(([entry])=>{
   floatingButton.classList.toggle('whatsapp-footer-hidden',entry.isIntersecting)
  },{threshold:0.08})
  observer.observe(footer)
  return ()=>observer.disconnect()
 },[])
 return <main>
  <header className="header">
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
   <Brand/>
   <nav className={menu?'nav nav-open':'nav'}>
    <a className="active" href="#home" onClick={()=>setMenu(false)}>Home</a><a href="#collections" onClick={()=>setMenu(false)}>Collections <span>⌄</span></a><a href="#signature" onClick={()=>setMenu(false)}>Customised</a><a href="#legacy" onClick={()=>setMenu(false)}>Our Legacy</a><a href="#visit" onClick={()=>setMenu(false)}>Visit Us</a>
   </nav>
  </header>

  <section className="hero" id="home">
   <div className="hero-media"><video autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1600&q=90"><source src="/videos/hero-film.mp4" type="video/mp4"/></video><div className="hero-media-shade"/></div>
   <div className="hero-content">
    <p className="since">SINCE 1956 <i/></p>
    <h1>A Legacy of<br/>Timeless Jewellery</h1>
    <p className="hero-sub">Exquisite Gold &amp; Imitation Jewellery Collections<br className="desktop-break"/> for Every Occasion.</p>
    <div className="hero-actions"><a className="btn-gold" href="#collections">Explore Collections <ArrowRight/></a><a className="btn-outline" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle/> Enquire Now</a></div>
   </div>
   <div className="hero-perks">
    <div><Gem/><span>Authentic<br/>Quality</span></div><div><Flower2/><span>Customised<br/>Designs</span></div><div><Award/><span>Wide Range<br/>of Designs</span></div><div><Tag/><span>Reasonable<br/>Prices</span></div>
   </div>
   <div className="hero-index"><span>CHHAGANLAL JEWELS · KOKAPET</span></div>
  </section>

  <section className="feature-banners" id="collections">
   <a className="feature gold-feature" href={WHATSAPP} target="_blank" rel="noreferrer"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1300&q=90" alt="Gold necklace"/><div className="feature-copy"><small>GOLD COLLECTION</small><h2>Gold Jewellery</h2><p>Traditional, Bridal &amp; Contemporary<br/>Designs in Pure Gold.</p><b>Explore Gold <ArrowRight/></b></div></a>
   <a className="feature imitation-feature" href={WHATSAPP} target="_blank" rel="noreferrer"><img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1300&q=90" alt="Imitation jewellery"/><div className="feature-copy"><small>IMITATION COLLECTION</small><h2>Imitation Jewellery</h2><p>Elegant &amp; Trendy Designs for<br/>Everyday Wear &amp; Occasions.</p><b>Explore Imitation <ArrowRight/></b></div></a>
  </section>

  <section className="signature" id="signature">
   <div className="section-heading"><span/><h2>Our Signature Collections</h2><span/></div>
   <div className="signature-grid">{signature.map((item,i)=><motion.a className="signature-tile" href={WHATSAPP} target="_blank" rel="noreferrer" key={item.name} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><img src={item.image} alt={item.name}/><div className="tile-text"><small>{item.label}</small><h3>{item.name}</h3></div><i><ArrowUpRight/></i></motion.a>)}</div>
  </section>


  <section className="featured" id="featured">
   <div className="featured-heading"><div><small>EXPLORE THE DETAILS</small><h2>Featured Design Inspiration</h2></div><p>Discover styles to start your conversation with our showroom team.</p></div>
   <div className="featured-grid">{featured.map((item,i)=><motion.article className="featured-card" key={item.name} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><div className="featured-image"><img src={item.image} alt={item.name}/></div><div className="featured-info"><div><h3>{item.name}</h3><p>{item.detail}</p></div><a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={`Enquire about ${item.name}`}><ArrowUpRight/></a></div></motion.article>)}</div>
   <p className="featured-note">Illustrative design references only — these are not confirmed store inventory. Ask the showroom about current designs and availability.</p>
  </section>

  <section className="lower-panels">
   <article className="legacy-panel" id="legacy">
    <div className="legacy-photo"><img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=90" alt="Jewellery heritage"/></div>
    <div className="legacy-copy"><small>OUR LEGACY</small><h2>The Chhaganlal Story</h2><p>A trusted name in jewellery, bringing together craftsmanship, thoughtful designs and pieces that celebrate generations.</p><a href="#visit">Read Our Story <ArrowRight/></a></div>
    <div className="heritage-stamp"><span>EST.</span><b>1956</b></div>
   </article>
   <article className="visit-panel" id="visit">
    <div className="visit-video"><video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=90"><source src="/videos/showroom-film.mp4" type="video/mp4"/></video></div>
    <div className="visit-copy"><small>VISIT OUR SHOWROOM</small><h2>Kokapet, Hyderabad</h2><p>Experience our complete collection in person with personalised assistance.</p><div className="visit-actions"><a href={DIRECTIONS} target="_blank" rel="noreferrer"><MapPin/> Get Directions</a><a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle/> WhatsApp Us</a></div></div>
   </article>
  </section>

  <footer className="footer"><div className="footer-main"><Brand/><p>Timeless jewellery. Meaningful moments.</p><div className="footer-nav"><a href="#collections">Collections</a><a href="#signature">Featured pieces</a><a href="#legacy">Our Legacy</a><a href="#visit">Kokapet, Hyderabad</a><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp enquiries</a><a href="https://www.instagram.com/chhaganlal_jewels/" target="_blank" rel="noreferrer"><Instagram/> Instagram</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Chhaganlal Jewels. All rights reserved.</span><span>CRAFTED WITH CARE · EST. 1956</span></div></footer>
  <a className="whatsapp-float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>
 </main>
}
