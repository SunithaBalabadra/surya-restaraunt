import './Footer.css'

const QUICK_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Menu', href: '/#menu' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Contact', href: '/#contact' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: '📷' },
  { label: 'Facebook', href: 'https://facebook.com', icon: '📘' },
  { label: 'WhatsApp', href: 'https://wa.me/919876543210', icon: '💬' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-mark">S</span>
          <div>
            <p className="footer__brand-name">SURYA Multicuisine Restaurant</p>
            <p className="footer__brand-tag">Flavour without borders.</p>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li>Puzhuthivakkam, Chennai</li>
            <li>+91 98765 43210</li>
            <li>hello@suryarestaurant.in</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Follow Us</h4>
          <div className="footer__socials">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="footer__social-icon"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} SURYA Group of Companies. All rights reserved.</p>
      </div>
    </footer>
  )
}
