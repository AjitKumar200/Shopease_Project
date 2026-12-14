import { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingBag, Menu, X, Plus, Minus, Trash2, ArrowRight,
  Star, Truck, ShieldCheck, RefreshCw, Heart, Check, SlidersHorizontal
} from "lucide-react";
import { categories, products } from "./data/products";

const money = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopease-cart")) || []; }
    catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const [liked, setLiked] = useState([]);

  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2200);
    return () => clearTimeout(timer);
  }, [notice]);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    });
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCategory, search, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { id: product.id, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
  };

  const updateQuantity = (id, change) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const toggleLike = (id) => setLiked((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);

  const scrollToProducts = () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="app-shell">
      <div className="announcement">A little something extra — free shipping on orders over ₹1,999</div>

      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu-button" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={21} /> : <Menu size={21} />}
          </button>
          <a className="logo" href="#" aria-label="ShopEase home">shop<span>ease</span><i>.</i></a>
          <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
            <a href="#products" onClick={() => setMobileMenu(false)}>Shop all</a>
            <a href="#products" onClick={() => { setActiveCategory("Home"); setMobileMenu(false); }}>Home living</a>
            <a href="#products" onClick={() => { setActiveCategory("Fashion"); setMobileMenu(false); }}>Style</a>
            <a href="#story" onClick={() => setMobileMenu(false)}>Our story</a>
          </nav>
          <div className="header-actions">
            <label className="header-search">
              <Search size={17} />
              <input value={search} onChange={(e) => { setSearch(e.target.value); scrollToProducts(); }} placeholder="Search products" aria-label="Search products" />
              {search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={14}/></button>}
            </label>
            <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}>
              <ShoppingBag size={20} /><span className="bag-label">Bag</span><span className="bag-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot"></span> THE EVERYDAY EDIT</span>
            <h1>Good things.<br/><em>Better days.</em></h1>
            <p>Thoughtful finds for the little moments that make life feel a little more you.</p>
            <button className="primary-button" onClick={scrollToProducts}>Explore the collection <ArrowRight size={17}/></button>
            <div className="hero-note"><span className="note-line"></span> Made for your everyday, picked with care.</div>
          </div>
          <div className="hero-art">
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1300&q=90" alt="Carefully curated everyday lifestyle products" />
            </div>
            <div className="floating-card"><span className="floating-spark">✳</span><div><strong>Little details,</strong><br/>big difference.</div></div>
            <div className="hero-index">01 <span>/</span> 04</div>
          </div>
        </section>

        <section className="benefits" aria-label="Shopping benefits">
          <div><Truck size={20}/><span><b>Free shipping</b><small>On orders over ₹1,999</small></span></div>
          <div><ShieldCheck size={20}/><span><b>Secure checkout</b><small>Shopping made simple</small></span></div>
          <div><RefreshCw size={20}/><span><b>Easy returns</b><small>14-day return window</small></span></div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div><span className="eyebrow">THE GOOD STUFF</span><h2>Find your <em>favourite.</em></h2></div>
            <p>Useful, lovely, and made to fit right into your day.</p>
          </div>

          <div className="shop-controls">
            <div className="category-list" role="group" aria-label="Filter by category">
              {categories.map((category) => (
                <button key={category} className={`category-chip ${activeCategory === category ? "active" : ""}`} onClick={() => setActiveCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
            <label className="sort-control"><SlidersHorizontal size={15}/><span>Sort:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          <div className="result-line">
            <span>{search ? `Results for “${search}”` : activeCategory === "All" ? "A few things we think you'll love" : activeCategory}</span>
            <span>{visibleProducts.length} products</span>
          </div>

          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className={`product-image ${product.color}`}>
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <button className={`wishlist-button ${liked.includes(product.id) ? "liked" : ""}`} onClick={() => toggleLike(product.id)} aria-label={liked.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}>
                      <Heart size={17} fill={liked.includes(product.id) ? "currentColor" : "none"}/>
                    </button>
                    <button className="quick-add" onClick={() => addToCart(product)}><Plus size={16}/> Quick add</button>
                  </div>
                  <div className="product-info">
                    <div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={12} fill="currentColor"/> {product.rating} <small>({product.reviews})</small></span></div>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="price-row"><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></div>
                    <button className="add-button" onClick={() => addToCart(product)}>Add to bag <ArrowRight size={15}/></button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results"><Search size={28}/><h3>No products found</h3><p>Try another search or choose a different category.</p><button className="text-button" onClick={() => { setSearch(""); setActiveCategory("All"); }}>Clear filters</button></div>
          )}
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85" alt="Thoughtfully arranged lifestyle store" loading="lazy"/></div>
          <div className="story-copy"><span className="eyebrow">A NOTE FROM US</span><h2>Less scrolling.<br/><em>More loving what you find.</em></h2><p>We believe the best things aren't always the loudest. ShopEase brings together everyday essentials and little discoveries that feel just right.</p><a href="#products" className="story-link">Get to know the collection <ArrowRight size={16}/></a></div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">THE GOOD MAIL CLUB</span>
          <h2>A little joy in your inbox.</h2>
          <p>New finds, thoughtful ideas and first dibs on the good stuff.</p>
          <Newsletter />
        </section>
      </main>

      <footer className="footer">
        <a className="logo footer-logo" href="#">shop<span>ease</span><i>.</i></a>
        <p>Everyday things. A little more lovely.</p>
        <div className="footer-bottom"><span>© 2025 ShopEase. Demo storefront for learning purposes.</span><span>Made with care <span className="heart">♥</span></span></div>
      </footer>

      {notice && <div className="toast"><Check size={17}/>{notice}</div>}

      {cartOpen && <div className="drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" aria-label="Shopping cart">
          <div className="drawer-header"><div><span className="eyebrow">YOUR PICKS</span><h2>Your bag <span>({cartCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
          {cart.length ? <>
            <div className="cart-items">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.id);
                if (!product) return null;
                return <div className="cart-item" key={item.id}>
                  <img src={product.image} alt={product.name}/>
                  <div className="cart-item-info"><h3>{product.name}</h3><span>{money(product.price)}</span>
                    <div className="quantity-control"><button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={13}/></button></div>
                  </div>
                  <button className="remove-button" onClick={() => removeItem(item.id)} aria-label={`Remove ${product.name}`}><Trash2 size={16}/></button>
                </div>;
              })}
            </div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-button" onClick={() => setNotice("Demo store: checkout is not connected yet.")}>Continue to checkout <ArrowRight size={17}/></button><button className="continue-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
          </> : <div className="empty-cart"><div className="empty-bag"><ShoppingBag size={28}/></div><h3>Your bag is taking a little break.</h3><p>Find something lovely to bring home.</p><button className="primary-button" onClick={() => { setCartOpen(false); scrollToProducts(); }}>Explore products <ArrowRight size={16}/></button></div>}
        </aside>
      </div>}
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  };
  return <form className="newsletter-form" onSubmit={submit}>
    <div className="newsletter-input-wrap"><input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="Your email address" aria-label="Your email address" disabled={subscribed}/><button type="submit" disabled={subscribed}>{subscribed ? "You're on the list" : "Sign me up"} <ArrowRight size={16}/></button></div>
    {error && <small className="form-error">{error}</small>}
    {subscribed && <small className="form-success"><Check size={13}/> Thanks for joining! This is a frontend demo.</small>}
  </form>;
}

export default App;
