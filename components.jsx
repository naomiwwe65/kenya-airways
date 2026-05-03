/* global React */
const { useState, useEffect, useRef } = React;

/* ============================================
   Shared atoms
   ============================================ */

function Placeholder({ variant = 'bone', label, style, className = '' }) {
  const variantClass = variant === 'bone' ? '' : `placeholder--${variant}`;
  return (
    <div className={`placeholder ${variantClass} ${className}`} style={style}>
      <span className="placeholder__label">{label}</span>
    </div>
  );
}

function Logo({ dark }) {
  return (
    <div className="nav__brand" onClick={() => window.go('home')}>
      <div className="nav__logo" style={{ color: dark ? '#D9684D' : '#B0432C' }}>Karibu</div>
      <div className="nav__logo-tag" style={{ color: dark ? 'rgba(245,240,232,0.55)' : undefined }}>Duty Free</div>
    </div>
  );
}

function NavIcon({ children, badge, onClick }) {
  return (
    <button className="nav__icon" onClick={onClick} aria-label="nav-icon">
      {children}
      {badge ? <span className="nav__badge">{badge}</span> : null}
    </button>
  );
}

function Nav({ active, dark, cartCount }) {
  const items = [
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'Story' },
    { id: 'home', label: 'Home' },
  ];
  return (
    <header className={`nav ${dark ? 'nav--dark' : ''}`}>
      <Logo dark={dark} />
      <nav className="nav__links">
        <a className={active === 'home' ? 'active' : ''} onClick={() => window.go('home')}>Home</a>
        <a className={active === 'shop' ? 'active' : ''} onClick={() => window.go('shop')}>Shop</a>
        <a onClick={() => window.go('shop')}>Travel</a>
        <a onClick={() => window.go('shop')}>Home & Decor</a>
        <a onClick={() => window.go('shop')}>Beauty</a>
        <a className={active === 'about' ? 'active' : ''} onClick={() => window.go('about')}>Story</a>
      </nav>
      <div className="nav__actions">
        <NavIcon onClick={() => window.go('account')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></svg>
        </NavIcon>
        <NavIcon onClick={() => window.go('cart')} badge={cartCount}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 7h14l-1.5 11a2 2 0 0 1-2 2H8.5a2 2 0 0 1-2-2L5 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>
        </NavIcon>
        <NavIcon>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </NavIcon>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <div className="footer__brand">Karibu</div>
          <p style={{ maxWidth: 320, color: 'rgba(245,240,232,0.65)', fontSize: 14, lineHeight: 1.6 }}>
            Curated objects from the continent. Shop the spirit of African craft, design, and hospitality.
          </p>
        </div>
        <div className="footer__col">
          <h4>Shop</h4>
          <ul>
            <li><a>Travel</a></li>
            <li><a>Apparel</a></li>
            <li><a>Home & Decor</a></li>
            <li><a>Beauty</a></li>
            <li><a>New Arrivals</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Karibu</h4>
          <ul>
            <li><a>Our Story</a></li>
            <li><a>Makers</a></li>
            <li><a>Sustainability</a></li>
            <li><a>Press</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Help</h4>
          <ul>
            <li><a>Shipping</a></li>
            <li><a>Returns</a></li>
            <li><a>Contact</a></li>
            <li><a>FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 Karibu Trading Co.</span>
        <span>Nairobi · Lagos · Cape Town</span>
      </div>
    </footer>
  );
}

/* ============================================
   Home — 8-tile editorial grid
   ============================================ */

function HomePage() {
  const tiles = [
    {
      n: '01', dark: false, variant: 'bone', label: 'WING / SUNRISE',
      title: <>Shop.<br />Travel.<br /><span style={{ color: 'var(--terracotta)' }}>Discover.</span></>,
      sub: 'Curated products, inspired by Africa.',
      cta: true,
      large: true,
    },
    {
      n: '02', dark: true, variant: 'terracotta', label: 'SHOPPING BAG',
      title: 'Handpicked\nfor you',
      sub: 'Quality. Style. Authenticity.',
    },
    {
      n: '03', dark: false, variant: 'bone', label: 'PREMIUM HEADPHONES',
      title: 'Travel\nin style',
      sub: 'Elevate every journey.',
    },
    {
      n: '04', dark: false, variant: 'bone', label: 'WINDOW + BLANKET',
      title: 'Comfort\nthat moves\nwith you',
      sub: '',
    },
    {
      n: '05', dark: true, variant: 'terracotta', label: 'WOVEN VESSEL',
      title: 'Celebrate\nAfrican\nexcellence',
      sub: 'Made with pride.',
    },
    {
      n: '06', dark: false, variant: 'bone', label: 'WELLNESS RANGE',
      title: 'Nourish.\nRefresh.\nRejuvenate.',
      sub: '',
    },
    {
      n: '07', dark: false, variant: 'bone', label: 'PARCEL / KRAFT',
      title: 'Delivered\nwith care',
      sub: 'Fast. Reliable. Trusted.',
    },
    {
      n: '08', dark: true, variant: 'charcoal', label: 'AIRCRAFT / DUSK',
      title: 'Be part\nof the journey',
      sub: 'Every purchase supports African dreams.',
    },
  ];

  return (
    <div className="page active" data-screen-label="01 Home">
      <Nav active="home" cartCount={2} />

      {/* Editorial grid hero */}
      <section className="editorial-grid" id="hero-grid">
        {tiles.map((t, i) => (
          <article
            key={i}
            className={`tile ${t.dark ? 'tile--dark' : ''} fade-in`}
            data-tile={i}
            onClick={() => window.go(t.n === '01' ? 'shop' : 'pdp')}
          >
            <div className="tile__media">
              <Placeholder variant={t.variant} label={t.label} />
            </div>
            <div className="tile__overlay">
              {t.n === '01' ? (
                <div style={{ marginTop: 8 }}>
                  <h1 className="display" style={{ fontSize: 'clamp(40px, 4vw, 64px)', whiteSpace: 'pre-line' }}>
                    SHOP.{'\n'}TRAVEL.{'\n'}<span style={{ color: 'var(--terracotta)' }}>DISCOVER.</span>
                  </h1>
                  <p style={{ marginTop: 20, color: 'var(--muted)', maxWidth: 240, fontSize: 14 }}>
                    Curated products,<br />inspired by Africa.
                  </p>
                  <button
                    className="btn btn--primary"
                    style={{ marginTop: 24 }}
                    onClick={(e) => { e.stopPropagation(); window.go('shop'); }}
                  >
                    Shop Now <span className="arrow">→</span>
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="tile__title" style={{ whiteSpace: 'pre-line' }}>{t.title}</h2>
                  {t.sub ? <p className="tile__sub">{t.sub}</p> : null}
                </>
              )}
            </div>
            <div className="tile__num">{t.n}</div>
          </article>
        ))}
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="section__head">
          <div>
            <span className="eyebrow">— Edit 01</span>
            <h2 className="section__title" style={{ marginTop: 12 }}>This week's<br/>obsessions</h2>
          </div>
          <p className="section__sub">Six pieces our buyers are quietly hoarding. While they last.</p>
        </div>
        <FeaturedProducts />
      </section>

      {/* Editorial split */}
      <section className="about-feature">
        <div className="about-feature__media">
          <Placeholder variant="terracotta" label="ATELIER / NAIROBI" />
        </div>
        <div className="about-feature__text fade-in">
          <span className="eyebrow">— The Story</span>
          <h2 style={{ marginTop: 16 }}>Every object<br/>carries a maker.</h2>
          <p>From a Maasai weaver's loom in Kajiado to a ceramicist's kiln in Marrakech — we partner directly with the artisans behind every piece in our collection.</p>
          <p>No middlemen. No mass production. Just objects worth carrying home.</p>
          <button className="btn btn--ghost" style={{ marginTop: 28, alignSelf: 'flex-start' }} onClick={() => window.go('about')}>
            Read the story <span className="arrow">→</span>
          </button>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

function FeaturedProducts() {
  const items = window.PRODUCTS.slice(0, 6);
  return (
    <div className="plp-grid" style={{ padding: 0 }}>
      {items.map((p, i) => (
        <ProductCard key={p.id} product={p} idx={i} />
      ))}
    </div>
  );
}

function ProductCard({ product, idx }) {
  return (
    <article className="product-card fade-in" data-product onClick={() => window.go('pdp', product.id)}>
      <div className="product-card__media">
        <Placeholder variant={product.variant} label={product.label} />
      </div>
      <div className="product-card__row">
        <h3 className="product-card__name">{product.name}</h3>
        <span className="product-card__price">${product.price}</span>
      </div>
      <div className="product-card__cat">{product.category}</div>
    </article>
  );
}

function Newsletter() {
  return (
    <section className="newsletter">
      <span className="eyebrow eyebrow--light" style={{ color: 'rgba(255,255,255,0.7)' }}>— Letters from Karibu</span>
      <h2 style={{ marginTop: 16 }}>The journal,<br/>once a month.</h2>
      <p>New arrivals, maker stories, and the occasional travel essay.</p>
      <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
        <input type="email" placeholder="your@email.com" />
        <button>Subscribe →</button>
      </form>
    </section>
  );
}

/* ============================================
   Shop / PLP
   ============================================ */

function ShopPage() {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');
  const products = window.PRODUCTS.filter(p => filter === 'all' || p.cat === filter);

  return (
    <div className="page active" data-screen-label="02 Shop">
      <Nav active="shop" cartCount={2} />

      <section className="plp-hero">
        <div>
          <span className="eyebrow">— The Collection</span>
          <h1 className="headline" style={{ marginTop: 16, fontSize: 'clamp(56px, 8vw, 96px)' }}>The Edit.</h1>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.6, paddingBottom: 8 }}>
          {products.length} objects, sourced from {new Set(window.PRODUCTS.map(p => p.origin)).size} countries across the continent.
        </p>
      </section>

      <div className="plp-toolbar">
        <div className="plp-toolbar__filters">
          {['all', 'travel', 'apparel', 'home', 'beauty'].map(f => (
            <span key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All' : f}
            </span>
          ))}
        </div>
        <div>
          Sort: <span style={{ color: 'var(--ink)', cursor: 'pointer' }}>Featured ↓</span>
        </div>
      </div>

      <section className="plp-grid">
        {products.map((p, i) => <ProductCard key={p.id} product={p} idx={i} />)}
      </section>

      <Footer />
    </div>
  );
}

/* ============================================
   PDP — Product Detail
   ============================================ */

function PdpPage({ productId }) {
  const product = window.PRODUCTS.find(p => p.id === productId) || window.PRODUCTS[2];
  const [variant, setVariant] = useState(0);
  const swatches = ['#1C1A17', '#B0432C', '#EFE7D9', '#2F4A3A'];

  return (
    <div className="page active" data-screen-label="03 Product Detail">
      <Nav active="shop" cartCount={2} />

      <section className="pdp">
        <div className="pdp__gallery">
          <Placeholder variant={product.variant} label={product.label} />
          <Placeholder variant="bone" label="DETAIL · 01" />
          <Placeholder variant="ochre" label="DETAIL · 02" />
        </div>

        <div className="pdp__info fade-in">
          <div className="pdp__cat eyebrow">— {product.category}</div>
          <h1 className="pdp__name">{product.name}</h1>
          <div className="pdp__price">${product.price}.00 USD</div>
          <p className="pdp__desc">{product.desc}</p>

          <div className="pdp__opts">
            <h4>Color · {['Charcoal','Terracotta','Bone','Forest'][variant]}</h4>
            <div className="swatches">
              {swatches.map((c, i) => (
                <button
                  key={i}
                  className={`swatch ${variant === i ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => setVariant(i)}
                  aria-label={`variant-${i}`}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn--primary" style={{ flex: 1, justifyContent: 'center', padding: 18 }} onClick={() => window.go('cart')}>
              Add to bag · ${product.price}
            </button>
            <button className="nav__icon" style={{ width: 56, height: 56, border: '1px solid var(--line)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 21s-7-5-7-11a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 6-7 11-7 11z" /></svg>
            </button>
          </div>

          <div className="pdp__details">
            {[
              ['Materials', 'Recycled aluminum, organic cotton'],
              ['Origin', product.origin],
              ['Maker', product.maker],
              ['Care', 'Wipe with damp cloth · Air dry'],
              ['Shipping', 'Free over $150 · Worldwide'],
            ].map(([k, v]) => (
              <div className="pdp__detail-row" key={k}>
                <span>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line)', paddingTop: 80 }}>
        <div className="section__head">
          <div>
            <span className="eyebrow">— You may also love</span>
            <h2 className="section__title" style={{ marginTop: 12 }}>Pairs well with.</h2>
          </div>
        </div>
        <div className="plp-grid" style={{ padding: 0, gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {window.PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} idx={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ============================================
   Cart
   ============================================ */

function CartPage() {
  const [items, setItems] = useState([
    { ...window.PRODUCTS[2], qty: 1 },
    { ...window.PRODUCTS[5], qty: 2 },
  ]);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  const updateQty = (id, delta) => {
    setItems(items.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const remove = (id) => setItems(items.filter(i => i.id !== id));

  return (
    <div className="page active" data-screen-label="04 Cart">
      <Nav cartCount={items.reduce((s,i)=>s+i.qty,0)} />

      <section className="cart-page">
        <div>
          <span className="eyebrow">— {items.length} items</span>
          <h1 className="headline" style={{ fontSize: 'clamp(48px, 7vw, 80px)', marginTop: 12, marginBottom: 40 }}>Your bag.</h1>

          <div className="cart-items">
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item__media">
                  <Placeholder variant={item.variant} label={item.label} />
                </div>
                <div>
                  <div className="cart-item__cat">{item.category}</div>
                  <h3 className="cart-item__name">{item.name}</h3>
                  <div className="cart-item__qty">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <div>
                  <div className="cart-item__price">${item.price * item.qty}.00</div>
                  <div className="cart-item__remove" onClick={() => remove(item.id)}>Remove</div>
                </div>
              </div>
            ))}
            {items.length === 0 ? (
              <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--muted)' }}>Your bag is empty.</div>
            ) : null}
          </div>
        </div>

        <aside className="cart-summary">
          <h3>Summary</h3>
          <div className="cart-summary__row"><span>Subtotal</span><span>${subtotal}.00</span></div>
          <div className="cart-summary__row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}.00`}</span></div>
          <div className="cart-summary__row"><span>Estimated tax</span><span>$0.00</span></div>
          <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>${total}.00</span></div>
          <button className="btn btn--primary btn--block" style={{ marginTop: 20 }} onClick={() => window.go('checkout')}>
            Checkout <span className="arrow">→</span>
          </button>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 16, textAlign: 'center' }}>
            Free worldwide shipping on orders over $150
          </p>
        </aside>
      </section>

      <Footer />
    </div>
  );
}

/* ============================================
   Checkout
   ============================================ */

function CheckoutPage() {
  const [step, setStep] = useState(1);
  const items = [
    { ...window.PRODUCTS[2], qty: 1 },
    { ...window.PRODUCTS[5], qty: 2 },
  ];
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="page active" data-screen-label="05 Checkout">
      <Nav cartCount={3} />

      <section className="checkout">
        <div className="fade-in">
          <div className="checkout__steps">
            {['Information', 'Shipping', 'Payment'].map((s, i) => (
              <div key={s} className={`checkout__step ${step === i + 1 ? 'active' : ''}`} onClick={() => setStep(i + 1)}>
                <span className="checkout__step-num">0{i + 1}</span><span>{s}</span>
              </div>
            ))}
          </div>

          <div className="checkout__section">
            <h3>Contact</h3>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" defaultValue="amara@example.com" />
            </div>
          </div>

          <div className="checkout__section">
            <h3>Shipping address</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First name</label>
                <input className="form-input" defaultValue="Amara" />
              </div>
              <div className="form-group">
                <label className="form-label">Last name</label>
                <input className="form-input" defaultValue="Okonkwo" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input className="form-input" defaultValue="14 Riverside Drive" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" defaultValue="Nairobi" />
              </div>
              <div className="form-group">
                <label className="form-label">Postal code</label>
                <input className="form-input" defaultValue="00100" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Country</label>
              <input className="form-input" defaultValue="Kenya" />
            </div>
          </div>

          <div className="checkout__section">
            <h3>Payment</h3>
            <div className="form-group">
              <label className="form-label">Card number</label>
              <input className="form-input" defaultValue="4242 4242 4242 4242" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Expiry</label>
                <input className="form-input" defaultValue="04 / 28" />
              </div>
              <div className="form-group">
                <label className="form-label">CVC</label>
                <input className="form-input" defaultValue="•••" />
              </div>
            </div>
          </div>

          <button className="btn btn--primary btn--block" onClick={() => window.go('account')}>
            Place order · ${subtotal}.00
          </button>
        </div>

        <aside className="order-summary">
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: 24, marginBottom: 20, fontWeight: 400 }}>Order</h3>
          {items.map(i => (
            <div className="order-line" key={i.id}>
              <div className="order-line__media">
                <Placeholder variant={i.variant} label="" />
              </div>
              <div>
                <div className="order-line__name">{i.name}</div>
                <div className="order-line__qty">Qty {i.qty}</div>
              </div>
              <div className="order-line__price">${i.price * i.qty}</div>
            </div>
          ))}
          <div className="cart-summary__row" style={{ paddingTop: 20 }}><span>Subtotal</span><span>${subtotal}.00</span></div>
          <div className="cart-summary__row"><span>Shipping</span><span>Free</span></div>
          <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>${subtotal}.00</span></div>
        </aside>
      </section>

      <Footer />
    </div>
  );
}

/* ============================================
   About / Story
   ============================================ */

function AboutPage() {
  return (
    <div className="page active" data-screen-label="06 About">
      <Nav active="about" cartCount={2} />

      <section className="about-hero">
        <span className="eyebrow">— Est. 2026 · Pan-African</span>
        <h1 className="fade-in">A house for the<br/>continent's craft.</h1>
        <p className="fade-in">Karibu is a curated marketplace gathering the work of makers from Marrakech to Maputo. We believe the future of luxury is rooted, intentional, and African.</p>
      </section>

      <section className="about-feature">
        <div className="about-feature__media">
          <Placeholder variant="terracotta" label="WEAVING / KAJIADO" />
        </div>
        <div className="about-feature__text fade-in">
          <span className="eyebrow">— Origins</span>
          <h2 style={{ marginTop: 16 }}>Started in a<br/>Nairobi atelier.</h2>
          <p>Founded by three friends who believed African design deserved a global platform built on the continent's own terms — not as exotica, but as a serious aesthetic discipline.</p>
          <p>Today we work with 84 makers across 12 countries.</p>
        </div>
      </section>

      <section className="about-stats">
        <div className="about-stat fade-in"><div className="about-stat__num">84</div><div className="about-stat__label">Independent makers</div></div>
        <div className="about-stat fade-in"><div className="about-stat__num">12</div><div className="about-stat__label">Countries sourced</div></div>
        <div className="about-stat fade-in"><div className="about-stat__num">100%</div><div className="about-stat__label">Direct to artisan</div></div>
        <div className="about-stat fade-in"><div className="about-stat__num">2026</div><div className="about-stat__label">Year founded</div></div>
      </section>

      <section className="about-feature" style={{ direction: 'rtl' }}>
        <div className="about-feature__media">
          <Placeholder variant="charcoal" label="MAKER PORTRAIT" />
        </div>
        <div className="about-feature__text fade-in" style={{ direction: 'ltr' }}>
          <span className="eyebrow">— The promise</span>
          <h2 style={{ marginTop: 16 }}>Pay artisans first.<br/>Always.</h2>
          <p>Every maker is paid before the object ships. Every story credits the hands that made it. Every purchase reinvests in the next generation of African design.</p>
          <button className="btn btn--ghost" style={{ marginTop: 20, alignSelf: 'flex-start' }} onClick={() => window.go('shop')}>
            Shop the collection <span className="arrow">→</span>
          </button>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

/* ============================================
   Account
   ============================================ */

function AccountPage() {
  const [tab, setTab] = useState('orders');

  return (
    <div className="page active" data-screen-label="07 Account">
      <Nav active="account" cartCount={2} />

      <section className="account">
        <aside className="account-nav">
          <span className="eyebrow" style={{ marginBottom: 16 }}>— Welcome, Amara</span>
          {[
            ['orders', 'Orders'],
            ['wishlist', 'Wishlist'],
            ['addresses', 'Addresses'],
            ['payment', 'Payment'],
            ['profile', 'Profile'],
            ['logout', 'Sign out'],
          ].map(([id, label]) => (
            <a key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</a>
          ))}
        </aside>

        <div className="account-content fade-in">
          {tab === 'orders' && <>
            <h1>Orders.</h1>
            <p>Track shipments, view receipts, reorder favorites.</p>
            {[
              { id: 'KAR-2904-188', name: 'Voyager Headphones · Charcoal', date: '28 Apr 2026', total: 285, status: 'shipped', variant: 'charcoal', label: 'HEADPHONES' },
              { id: 'KAR-2871-022', name: 'Karibu Lounge Robe · Bone', date: '14 Apr 2026', total: 168, status: 'delivered', variant: 'bone', label: 'ROBE' },
              { id: 'KAR-2845-417', name: 'Acacia Vessel · Small', date: '02 Apr 2026', total: 92, status: 'delivered', variant: 'ochre', label: 'VESSEL' },
            ].map(o => (
              <div className="order-card" key={o.id}>
                <div className="order-card__media">
                  <Placeholder variant={o.variant} label="" />
                </div>
                <div>
                  <div className="order-card__id">{o.id} · {o.date}</div>
                  <div className="order-card__title">{o.name}</div>
                  <div className="order-card__meta">${o.total}.00 · 1 item</div>
                </div>
                <div className={`order-card__status ${o.status === 'shipped' ? 'order-card__status--shipped' : ''}`}>{o.status}</div>
              </div>
            ))}
          </>}
          {tab === 'wishlist' && <>
            <h1>Wishlist.</h1>
            <p>Held with care for whenever the moment is right.</p>
            <div className="plp-grid" style={{ padding: 0, gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {window.PRODUCTS.slice(0, 3).map(p => <ProductCard key={p.id} product={p} idx={0} />)}
            </div>
          </>}
          {tab === 'addresses' && <>
            <h1>Addresses.</h1>
            <p>Where we send the goods.</p>
            <div style={{ border: '1px solid var(--line)', padding: 28, marginBottom: 16 }}>
              <div className="eyebrow">— Default</div>
              <p style={{ marginTop: 12, fontFamily: 'var(--serif)', fontSize: 18 }}>Amara Okonkwo</p>
              <p style={{ color: 'var(--muted)', marginTop: 4 }}>14 Riverside Drive<br/>Nairobi, 00100<br/>Kenya</p>
            </div>
            <button className="btn btn--ghost">+ Add address</button>
          </>}
          {(tab === 'payment' || tab === 'profile' || tab === 'logout') && <>
            <h1>{tab === 'payment' ? 'Payment.' : tab === 'profile' ? 'Profile.' : 'See you soon.'}</h1>
            <p>Coming together.</p>
          </>}
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* expose */
Object.assign(window, {
  Placeholder, Nav, Footer, Newsletter, ProductCard,
  HomePage, ShopPage, PdpPage, CartPage, CheckoutPage, AboutPage, AccountPage,
});
