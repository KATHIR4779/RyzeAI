import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { label: 'Features', path: '/features', id: 'features' },
      { label: 'Pricing', path: '/#pricing', id: 'pricing' },
      { label: 'How It Works', path: '/#features', id: 'how-it-works' },
    ],
    company: [
      { label: 'About Us', path: '/contact', id: 'about-us' },
      { label: 'Contact', path: '/contact', id: 'contact' },
      { label: 'Blog', path: '#', id: 'blog' },
    ],
    legal: [
      { label: 'Privacy Policy', path: '#', id: 'privacy-policy' },
      { label: 'Terms of Service', path: '#', id: 'terms-of-service' },
      { label: 'Cookie Policy', path: '#', id: 'cookie-policy' },
    ],
  }

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Facebook', icon: '📘', url: '#' },
  ]

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🚀</span>
              <span className="logo-text">Ryze AI</span>
            </Link>
            <p className="footer-description">
              AI-powered ad management platform that optimizes your campaigns across all major platforms.
            </p>
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="social-link"
                  aria-label={`Follow us on ${social.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-title">Product</h4>
              <ul className="footer-list">
                {footerLinks.product.map((link) => (
                  <li key={link.id}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Company</h4>
              <ul className="footer-list">
                {footerLinks.company.map((link) => (
                  <li key={link.id}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Legal</h4>
              <ul className="footer-list">
                {footerLinks.legal.map((link) => (
                  <li key={link.id}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-title">Stay Updated</h4>
            <p className="newsletter-description">
              Get the latest updates on AI-powered advertising.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
                aria-label="Email address for newsletter"
                required
              />
              <button type="submit" className="btn btn-primary newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Ryze AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

