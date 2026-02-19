import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header__row header__row--main">
        <a href="/" className="header__logo" aria-label="ShopZone Home">
          <span className="header__logo-text">shopzone</span>
          <span className="header__logo-dot">.com</span>
        </a>

        <div className="header__delivery">
          <span className="header__delivery-icon">📍</span>
          <div className="header__delivery-text">
            <span className="header__delivery-label">Deliver to</span>
            <span className="header__delivery-location">United States</span>
          </div>
        </div>

        <div className="header__search">
          <select className="header__search-dropdown" aria-label="Search category">
            <option>All</option>
            <option>Electronics</option>
            <option>Books</option>
            <option>Home & Kitchen</option>
            <option>Fashion</option>
          </select>
          <input
            type="search"
            className="header__search-input"
            placeholder="Search ShopZone"
            aria-label="Search"
          />
          <button type="button" className="header__search-btn" aria-label="Search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>

        <div className="header__locale">
          <span className="header__locale-flag">🇺🇸</span>
          <span className="header__locale-text">EN</span>
          <span className="header__locale-chevron">▼</span>
        </div>

        <div className="header__nav">
          <a href="/account" className="header__nav-link">
            <span className="header__nav-label">Hello, sign in</span>
            <span className="header__nav-title">Account & Lists</span>
          </a>
          <a href="/orders" className="header__nav-link">
            <span className="header__nav-label">Returns</span>
            <span className="header__nav-title">& Orders</span>
          </a>
          <a href="/cart" className="header__nav-cart">
            <span className="header__cart-count">0</span>
            <svg className="header__cart-icon" width="38" height="26" viewBox="0 0 38 26" fill="currentColor">
              <path d="M37.8 5.2C37.5 4.5 36.9 4 36.2 4H9.5L8.2 1.5C7.8 0.6 6.9 0 6 0H1.5C0.7 0 0 0.7 0 1.5s0.7 1.5 1.5 1.5h3.6l5.5 12.2c0.4 0.9 1.3 1.5 2.2 1.5h20.2c1 0 1.8-0.6 2.2-1.5l4.8-10.5c0.3-0.7 0.2-1.5-0.3-2.1zM22.5 22c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5zm-10 0c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>
            </svg>
            <span className="header__nav-title">Cart</span>
          </a>
        </div>
      </div>
    </header>
  )
}
