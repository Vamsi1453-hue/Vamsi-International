import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Car,
  ChevronRight,
  CircleDot,
  CircuitBoard,
  Factory,
  Gamepad2,
  Gem,
  HeartPulse,
  Leaf,
  Menu,
  PackageOpen,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
  Sprout,
  Trees,
  Waves,
  X,
  Zap,
} from 'lucide-react'

const divisions = [
  { name: 'Vamsi Cosmetics', category: 'Beauty', icon: Sparkles, tone: 'coral', description: 'Vamsi Cosmetics develops accessible personal-care and beauty products designed for everyday confidence, consistent quality and modern lifestyles.' },
  { name: 'Vamsi Technologies', category: 'Digital', icon: CircuitBoard, tone: 'blue', description: 'Vamsi Technologies creates digital products, software solutions and technology services that help businesses operate smarter and grow faster.' },
  { name: 'Vamsi Automobiles', category: 'Mobility', icon: Car, tone: 'red', description: 'Vamsi Automobiles explores safer, efficient and innovative mobility solutions for the changing needs of people and businesses.' },
  { name: 'Vamsi Pharmaceuticals', category: 'Healthcare', icon: HeartPulse, tone: 'mint', description: 'Vamsi Pharmaceuticals focuses on dependable medicines and healthcare solutions developed with quality, safety and patient wellbeing at the centre.' },
  { name: 'Vamsi Studios', category: 'Creative', icon: Palette, tone: 'gold', description: 'Vamsi Studios brings ideas to life through visual design, branded content, production and creative experiences across media.' },
  { name: 'Vamsi Cycles', category: 'Mobility', icon: Zap, tone: 'lime', description: 'Vamsi Cycles builds practical and sustainable bicycles for commuting, recreation and healthier movement in everyday life.' },
  { name: 'Vamsi Publications', category: 'Media', icon: PackageOpen, tone: 'blue', description: 'Vamsi Publications creates, curates and distributes books and informative media that inform, inspire and encourage discovery.' },
  { name: 'Vamsi Clean Energy', category: 'Sustainability', icon: Leaf, tone: 'mint', description: 'Vamsi Clean Energy develops responsible renewable-energy initiatives designed to reduce impact and support sustainable progress.' },
  { name: 'Vamsi Tyres', category: 'Industrial', icon: CircleDot, tone: 'charcoal', description: 'Vamsi Tyres manufactures reliable tyres and mobility components engineered for performance, durability and road safety.' },
  { name: 'Vamsi Footwear', category: 'Lifestyle', icon: ShoppingBag, tone: 'coral', description: 'Vamsi Footwear combines comfort, durability and contemporary design in footwear for work, sport and everyday wear.' },
  { name: 'Vamsi Woodworks', category: 'Craft', icon: Trees, tone: 'gold', description: 'Vamsi Woodworks creates functional furniture and carefully crafted wooden products for homes, offices and commercial spaces.' },
  { name: 'Vamsi Steel', category: 'Industrial', icon: Factory, tone: 'charcoal', description: 'Vamsi Steel supplies strong, dependable steel materials and components for manufacturing, infrastructure and industrial projects.' },
  { name: 'Vamsi Jewellery', category: 'Luxury', icon: Gem, tone: 'gold', description: 'Vamsi Jewellery offers thoughtfully designed jewellery that blends traditional craftsmanship with a modern sense of style.' },
  { name: 'Vamsi Constructions', category: 'Infrastructure', icon: Building2, tone: 'red', description: 'Vamsi Constructions delivers residential and commercial building solutions with a focus on dependable planning, quality and lasting value.' },
  { name: 'Vamsi Electronics', category: 'Technology', icon: Waves, tone: 'blue', description: 'Vamsi Electronics develops consumer and industrial electronic products that bring useful, reliable technology into everyday life.' },
  { name: 'Vamsi Fashions', category: 'Lifestyle', icon: Shirt, tone: 'coral', description: 'Vamsi Fashions creates expressive, comfortable clothing collections for contemporary individuals and changing fashion needs.' },
  { name: 'Vamsi Appliances', category: 'Consumer', icon: BatteryCharging, tone: 'lime', description: 'Vamsi Appliances provides practical home and commercial appliances designed to make daily tasks simpler and more efficient.' },
  { name: 'Vamsi Spinning Mills', category: 'Manufacturing', icon: Sprout, tone: 'mint', description: 'Vamsi Spinning Mills processes quality yarn and textile materials for apparel, industrial use and growing supply chains.' },
  { name: 'Vamsi Games', category: 'Entertainment', icon: Gamepad2, tone: 'blue', description: 'Vamsi Games creates engaging digital experiences and games that combine entertaining play with thoughtful design.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedDivision, setSelectedDivision] = useState(null)

  useEffect(() => {
    if (!selectedDivision) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') setSelectedDivision(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [selectedDivision])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const SelectedDivisionIcon = selectedDivision?.icon

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span className="brand-mark">VI</span>
          <span className="brand-name">Vamsi <strong>International</strong></span>
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('divisions')}>Businesses</button>
          <button onClick={() => scrollTo('approach')}>Approach</button>
          <button className="nav-contact" onClick={() => scrollTo('contact')}>Get in touch <ArrowUpRight size={16} /></button>
        </nav>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> A multi-industry enterprise</p>
            <h1>Building what<br />the future <em>needs.</em></h1>
            <p className="hero-text">Vamsi International brings ambition, creativity and responsible business practices together across a growing family of ventures.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('divisions')}>Explore our businesses <ChevronRight size={18} /></button>
              <button className="text-button" onClick={() => scrollTo('about')}>Our story <ArrowUpRight size={17} /></button>
            </div>
          </div>

          <div className="hero-visual" aria-label="Vamsi International company sectors">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="orbit-card card-one"><CircuitBoard size={24} /><span>Technology</span></div>
            <div className="orbit-card card-two"><Leaf size={24} /><span>Clean energy</span></div>
            <div className="orbit-card card-three"><Building2 size={24} /><span>Infrastructure</span></div>
            <div className="orbit-ring"></div>
            <div className="core-mark"><span>VI</span></div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Company highlights">
          <div><strong>19</strong><span>Business verticals</span></div>
          <div><strong>1</strong><span>Shared vision</span></div>
          <div><strong>360°</strong><span>Growth mindset</span></div>
          <div><strong>Future</strong><span>Ready companies</span></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span></span> About Vamsi International</p>
            <h2>One vision.<br /><em>Many possibilities.</em></h2>
          </div>
          <div className="about-copy">
            <p>We are creating a diversified group of businesses that solve real needs, serve changing markets and build lasting value for people and communities.</p>
            <p>Each Vamsi company is independent in purpose and united by a commitment to quality, responsible growth and forward-looking ideas.</p>
            <button className="text-button dark" onClick={() => scrollTo('approach')}>How we grow <ArrowUpRight size={17} /></button>
          </div>
        </section>

        <section className="divisions-section" id="divisions">
          <div className="divisions-header">
            <div>
              <p className="eyebrow light"><span></span> Our businesses</p>
              <h2>A portfolio built<br />for <em>progress.</em></h2>
            </div>
            <p>From daily essentials to frontier technology, our ventures span the industries shaping tomorrow.</p>
          </div>

          <div className="division-grid">
            {divisions.map((division) => {
              const { name, category, icon: Icon, tone } = division
              return (
                <article
                  className="division-card"
                  key={name}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedDivision(division)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') setSelectedDivision(division)
                  }}
                >
                  <div className={`division-icon ${tone}`}><Icon size={25} strokeWidth={1.7} /></div>
                  <div className="division-info">
                    <p>{category}</p>
                    <h3>{name}</h3>
                  </div>
                  <button aria-label={`Learn more about ${name}`} onClick={(event) => { event.stopPropagation(); setSelectedDivision(division) }}><ArrowUpRight size={18} /></button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="section-heading">
            <p className="eyebrow"><span></span> Our approach</p>
            <h2>Built with purpose.<br /><em>Scaled with discipline.</em></h2>
          </div>
          <div className="principles">
            <article><span>01</span><h3>Long-term thinking</h3><p>We build durable businesses around meaningful customer needs and sustainable foundations.</p></article>
            <article><span>02</span><h3>Responsible innovation</h3><p>We pair commercial ambition with practical solutions that respect people and the environment.</p></article>
            <article><span>03</span><h3>Entrepreneurial speed</h3><p>We act decisively, learn quickly and give strong teams the independence to deliver.</p></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow light"><span></span> Start a conversation</p>
            <h2>Let’s build<br /><em>what’s next.</em></h2>
          </div>
          <button className="contact-button" onClick={() => window.location.href = 'mailto:hello@vamsiinternational.com'}>
            hello@vamsiinternational.com <ArrowUpRight size={20} />
          </button>
        </section>
      </main>

      <footer>
        <button className="brand footer-brand" onClick={() => scrollTo('home')}>
          <span className="brand-mark">VI</span>
          <span className="brand-name">Vamsi <strong>International</strong></span>
        </button>
        <p>Vamsi International</p>
        <p>© 2026. All rights reserved.</p>
      </footer>

      {selectedDivision && (
        <div className="division-modal-backdrop" role="presentation" onMouseDown={() => setSelectedDivision(null)}>
          <section className="division-modal" role="dialog" aria-modal="true" aria-labelledby="division-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close company details" onClick={() => setSelectedDivision(null)}><X size={20} /></button>
            <div className={`division-icon modal-icon ${selectedDivision.tone}`}>
              {SelectedDivisionIcon && <SelectedDivisionIcon size={27} strokeWidth={1.7} />}
            </div>
            <p className="modal-category">{selectedDivision.category}</p>
            <h2 id="division-modal-title">{selectedDivision.name}</h2>
            <p className="modal-description">{selectedDivision.description}</p>
            <button className="modal-contact" onClick={() => { setSelectedDivision(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Discuss this business <ArrowUpRight size={17} />
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
