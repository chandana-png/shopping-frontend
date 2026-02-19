import './Footer.css'

const footerLinks = [
  {
    title: 'Get to Know Us',
    links: ['Careers', 'Blog', 'About ShopZone', 'Investor Relations', 'ShopZone Devices', 'ShopZone Science'],
  },
  {
    title: 'Make Money with Us',
    links: ['Sell products', 'Sell on ShopZone Business', 'Sell apps', 'Become an Affiliate', 'Advertise Your Products', 'Self-Publish with Us'],
  },
  {
    title: 'ShopZone Payment Products',
    links: ['ShopZone Business Card', 'Shop with Points', 'Reload Your Balance', 'ShopZone Currency Converter'],
  },
  {
    title: 'Let Us Help You',
    links: ['ShopZone and COVID-19', 'Your Account', 'Your Orders', 'Shipping Rates & Policies', 'Returns & Replacements', 'Help'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <a href="#top" className="footer__back">Back to top</a>
      <div className="footer__links">
        {footerLinks.map((col) => (
          <div key={col.title} className="footer__col">
            <h3 className="footer__col-title">{col.title}</h3>
            <ul className="footer__col-list">
              {col.links.map((label) => (
                <li key={label}>
                  <a href={`/#${label.toLowerCase().replace(/\s+/g, '-')}`}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <div className="footer__logo">shopzone.com</div>
        <p className="footer__copy">
          &copy; 1996–{new Date().getFullYear()}, ShopZone.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  )
}
