import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Heart, Menu, Search, ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react'
import { getProducts } from './api'

const sports = ['All', 'Football', 'Basketball', 'Baseball', 'Hockey']
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })

function CardArtwork({ product }) {
  return (
    <div className={`card-art card-art--${product.accent}`} aria-label={`${product.player} card artwork`}>
      <div className="slab">
        <div className="slab-label">
          <span>{product.grader}</span>
          <strong>{product.grade}</strong>
        </div>
        <div className="card-face">
          <span className="card-year">{product.year}</span>
          <div className="player-mark">{product.player.split(' ').map((part) => part[0]).join('')}</div>
          <div className="player-copy">
            <strong>{product.player}</strong>
            <small>{product.sport}</small>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product, onAdd }) {
  const [favorite, setFavorite] = useState(false)
  return (
    <article className="product-card">
      <div className="product-media">
        {product.newArrival && <span className="product-badge">New</span>}
        <button className={`heart ${favorite ? 'is-active' : ''}`} onClick={() => setFavorite(!favorite)} aria-label="Save card">
          <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
        </button>
        <CardArtwork product={product} />
      </div>
      <div className="product-details">
        <p>{product.year} · {product.brand}</p>
        <h3>{product.player}</h3>
        <span>{product.name}</span>
        <div className="product-meta">
          <strong>{money.format(product.price)}</strong>
          <small>{product.grader} {product.grade}</small>
        </div>
        <button className="buy-button" onClick={() => onAdd(product)}>
          Add to bag <ArrowRight size={16} />
        </button>
      </div>
    </article>
  )
}

function CartDrawer({ cart, open, onClose, onRemove }) {
  const total = useMemo(() => cart.reduce((sum, item) => sum + Number(item.price), 0), [cart])
  return (
    <>
      <button className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} aria-label="Close bag" />
      <aside className={`cart-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <div><span>Your bag</span><h2>{cart.length} {cart.length === 1 ? 'card' : 'cards'}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close bag"><X /></button>
        </div>
        <div className="drawer-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={34} />
              <h3>Your next favorite card is waiting.</h3>
              <p>Explore the collection and add a card to your bag.</p>
              <button className="primary-button" onClick={onClose}>Browse cards</button>
            </div>
          ) : cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className={`cart-thumb card-art--${item.accent}`}><span>{item.player.split(' ').map((part) => part[0]).join('')}</span></div>
              <div><strong>{item.player}</strong><span>{item.year} {item.name}</span><small>{item.grader} {item.grade}</small></div>
              <div><strong>{money.format(item.price)}</strong><button onClick={() => onRemove(item.id)}>Remove</button></div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div><span>Subtotal</span><strong>{money.format(total)}</strong></div>
            <p>Shipping and taxes calculated at checkout.</p>
            <button className="checkout-button">Secure checkout <ArrowRight size={17} /></button>
          </div>
        )}
      </aside>
    </>
  )
}

export default function App() {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [sport, setSport] = useState('All')
  const [sort, setSort] = useState('featured')
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!cartOpen && !menuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [cartOpen, menuOpen])

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => {
      setLoading(true)
      getProducts({ query, sport, sort }, controller.signal)
        .then(setProducts)
        .finally(() => setLoading(false))
    }, 180)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, sport, sort])

  const addToCart = (product) => {
    if (!cart.some((item) => item.id === product.id)) setCart([...cart, product])
    setToast(`${product.player} added to your bag`)
    setTimeout(() => setToast(''), 2400)
  }

  return (
    <div className="app">
      <div className="announcement">Complimentary insured shipping on orders over $500 <ArrowRight size={14} /></div>
      <header>
        <a className="brand" href="#"><span>PC</span><strong>Premier Card Co.</strong></a>
        <nav className={menuOpen ? 'is-open' : ''}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Shop all</a>
          <a href="#collection" onClick={() => { setSport('Football'); setMenuOpen(false) }}>Football</a>
          <a href="#collection" onClick={() => { setSport('Basketball'); setMenuOpen(false) }}>Basketball</a>
          <a href="#collection" onClick={() => { setSport('Baseball'); setMenuOpen(false) }}>Baseball</a>
          <a href="#promise" onClick={() => setMenuOpen(false)}>Our promise</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          <button className="bag-button" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Bag</span><b>{cart.length}</b></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow">Curated. Authenticated. Ready to own.</span>
            <h1>Cards worth<br />collecting.</h1>
            <p>Exceptional sports cards, hand-selected for collectors who know the difference.</p>
            <a className="primary-button" href="#collection">Explore the collection <ArrowRight size={17} /></a>
          </div>
          <div className="hero-proof"><ShieldCheck /><div><strong>Authenticity guaranteed</strong><span>Every graded card verified</span></div></div>
        </section>

        <section className="discovery" id="collection">
          <div className="section-heading">
            <div><span className="eyebrow">The collection</span><h2>Find your next centerpiece.</h2></div>
            <p>One-of-one inventory. When it’s gone, it’s gone.</p>
          </div>
          <div className="search-row">
            <label className="search-box"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search player, set, year, or grade" /><kbd>⌘ K</kbd></label>
            <label className="select-box"><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><ChevronDown size={16} /></label>
          </div>
          <div className="sport-tabs">
            {sports.map((item) => <button className={sport === item ? 'is-active' : ''} key={item} onClick={() => setSport(item)}>{item}</button>)}
          </div>
          <div className={`product-grid ${loading ? 'is-loading' : ''}`}>
            {!loading && products.length === 0 && <div className="no-results"><h3>No cards found.</h3><p>Try another player or category.</p><button onClick={() => { setQuery(''); setSport('All') }}>Clear filters</button></div>}
            {products.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
          </div>
        </section>

        <section className="promise" id="promise">
          <div><span className="eyebrow">Collect with confidence</span><h2>The card you see is the card you get.</h2></div>
          <div className="promise-grid">
            <article><ShieldCheck /><h3>Verified authentic</h3><p>Every graded slab is inspected before it reaches our collection.</p></article>
            <article><Truck /><h3>Insured delivery</h3><p>Secure packaging, full tracking, and insurance from our door to yours.</p></article>
            <article><Check /><h3>Collector care</h3><p>Real support from people who understand cards and the hobby.</p></article>
          </div>
        </section>
      </main>

      <footer><a className="brand" href="#"><span>PC</span><strong>Premier Card Co.</strong></a><p>Built for the hobby. Curated for you.</p><small>© 2026 Premier Card Co.</small></footer>
      <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={(id) => setCart(cart.filter((item) => item.id !== id))} />
      <div className={`toast ${toast ? 'is-visible' : ''}`}><Check size={16} />{toast}</div>
    </div>
  )
}
