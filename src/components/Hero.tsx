import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 id="hero-heading" className="hero-title">
              Let AI Manage Your Ads Across{' '}
              <span className="gradient-text">All Major Platforms</span>
            </h1>
            <p className="hero-description">
              Optimize campaigns, generate creatives, and boost ROI with Ryze AI. 
              Our intelligent platform automates your advertising across Google, Meta, 
              and more—saving time while maximizing performance.
            </p>
            <div className="hero-cta">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Book a Demo
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">50%+</div>
                <div className="stat-label">ROI Increase</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Monitoring</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Uptime</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-gradient"></div>
              <div className="hero-placeholder">
                <div className="dashboard-preview">
                  <div className="dashboard-header"></div>
                  <div className="dashboard-content">
                    <div className="metric-card"></div>
                    <div className="metric-card"></div>
                    <div className="metric-card"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero

