import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { selectTheme, toggleTheme } from '../store/slices/themeSlice'
import { selectCartTotalCount, setCartOpen } from '../store/slices/cartSlice'
import { selectAuthUser, selectIsLoggedIn, logout } from '../store/slices/authSlice'
import './Navbar.css'

// Prefixed with "/" so these still work as plain links from other routes
// (login, register, profile) — the browser will navigate to "/" and jump
// to the hash; if already on "/" it's a normal same-page anchor jump.
const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Menu', href: '/#menu' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Contact Us', href: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAccountOpen, setAccountOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const theme = useSelector(selectTheme)
  const totalCount = useSelector(selectCartTotalCount)
  const user = useSelector(selectAuthUser)
  const isLoggedIn = useSelector(selectIsLoggedIn)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setIsOpen(false)

  const handleLogout = () => {
    dispatch(logout())
    setAccountOpen(false)
    navigate('/')
  }

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__brand-mark">S</span>
          <span className="navbar__brand-text">
            SURYA
            <small>Multicuisine Restaurant</small>
          </span>
        </Link>

        <nav className={`navbar__links ${isOpen ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleLinkClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/#menu" className="btn btn-primary navbar__cta" onClick={handleLinkClick}>
            Order Now
          </a>
        </nav>

        <div className="navbar__actions">
          <button
            className="navbar__icon-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button
            className="navbar__icon-btn navbar__cart-btn"
            onClick={() => dispatch(setCartOpen(true))}
            aria-label={`Open cart, ${totalCount} items`}
          >
            🛒
            {totalCount > 0 && (
              <span className="navbar__cart-badge" key={totalCount}>
                {totalCount}
              </span>
            )}
          </button>

          <div className="navbar__account">
            {isLoggedIn ? (
              <>
                <button
                  className="navbar__icon-btn navbar__account-btn"
                  onClick={() => setAccountOpen((o) => !o)}
                  aria-label="Account menu"
                  aria-expanded={isAccountOpen}
                >
                  👤
                </button>
                {isAccountOpen && (
                  <div className="navbar__account-menu">
                    <span className="navbar__account-name">{user?.name || 'Account'}</span>
                    <NavLink to="/profile" onClick={() => setAccountOpen(false)}>
                      My Orders
                    </NavLink>
                    <button className="navbar__logout-btn" onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </>
            ) : (
              <div className="navbar__auth-links">
                <Link to="/login" className="navbar__auth-link">
                  Login
                </Link>
                <Link to="/register" className="btn btn-ghost navbar__auth-cta">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button
            className="navbar__hamburger"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
