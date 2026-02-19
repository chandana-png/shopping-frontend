import './NavBar.css'

const categories = [
  'All',
  "Today's Deals",
  'Customer Service',
  'Registry',
  'Gift Cards',
  'Sell',
  'Electronics',
  'Books',
  'Home & Kitchen',
  'Fashion',
  'Toys & Games',
  'Sports & Outdoors',
]

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <button type="button" className="navbar__all">
          <span className="navbar__all-icon">☰</span>
          All
        </button>
        <ul className="navbar__links">
          {categories.map((name) => (
            <li key={name}>
              <a href={`/#${name.toLowerCase().replace(/\s+/g, '-')}`} className="navbar__link">
                {name}
              </a>
            </li>
          ))}
        </ul>
        <a href="/deals" className="navbar__deals">
          Shop deals in Electronics
        </a>
      </div>
    </nav>
  )
}
