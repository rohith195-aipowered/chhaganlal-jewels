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
   <div className="featured-grid">{featured.map((item,i)=><motion.article className="featured-card" key={item.name} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><div className="featured-image"><img src={item.image} alt={item.name}/></div><div className="featured-info"><div><h3>{item.name}</h3><p>{item.detail}</p></div><a className="product-enquire" href={`${WHATSAPP}%0A%0AItem%3A%20${encodeURIComponent(item.name)}`} target="_blank" rel="noreferrer"><MessageCircle/> Enquire on WhatsApp</a></div></motion.article>)}</div>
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
  <a className="whatsapp-float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat with Chhaganlal Jewels on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.65 12.65 0 0 0 5.16 22.35L3.4 28.8l6.6-1.73a12.8 12.8 0 0 0 6.02 1.5h.01A12.68 12.68 0 0 0 16.02 3.2Zm0 23.2h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.42a10.52 10.52 0 1 1 8.92 4.92Zm5.78-7.9c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.57-1.87-1.76-2.19-.18-.32-.02-.49.14-.64.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.97-2.36-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.64s1.13 3.06 1.29 3.27c.16.21 2.22 3.39 5.39 4.76.75.32 1.34.52 1.8.66.76.24 1.44.21 1.98.13.61-.09 1.87-.76 2.13-1.5.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z"/><path fill="#25D366" stroke="currentColor" strokeWidth=".7" d="M20.2 18.1c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15-.2.3-.78.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.51h-.58c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.22 1.36.19 1.87.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.58-.35Z"/></svg></a>
 </main>
}
