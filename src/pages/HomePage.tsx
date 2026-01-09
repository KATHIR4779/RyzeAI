import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import TestimonialCarousel from '../components/TestimonialCarousel'
import PricingTable from '../components/PricingTable'
import { Link } from 'react-router-dom'
import './HomePage.css'

const HomePage = () => {
  const features = [
    {
      icon: '🤖',
      title: '24/7 Ad Monitoring',
      description: 'AI continuously monitors your campaigns across all platforms, making real-time optimizations to maximize performance and ROI.',
    },
    {
      icon: '🎨',
      title: 'AI-Powered Creative Generation',
      description: 'Generate high-performing ad creatives automatically using AI. Test variations and optimize based on performance data.',
      highlight: true,
    },
    {
      icon: '📊',
      title: 'Real-Time Budget Optimization',
      description: 'Intelligently allocate your ad spend across campaigns and platforms to maximize conversions and minimize wasted budget.',
    },
    {
      icon: '🔍',
      title: 'Comprehensive Account Audits',
      description: 'Regular automated audits identify optimization opportunities, potential issues, and areas for improvement in your ad accounts.',
    },
    {
      icon: '📈',
      title: 'Advanced Analytics',
      description: 'Deep insights into campaign performance with predictive analytics and actionable recommendations for growth.',
    },
    {
      icon: '🔗',
      title: 'Multi-Platform Integration',
      description: 'Seamlessly manage campaigns across Google Ads, Meta, LinkedIn, TikTok, and more from a single dashboard.',
    },
  ]

  return (
    <div className="home-page">
      <Hero />

      <section id="features" className="features section">
        <div className="container">
          <div className="features-header">
            <h2 className="features-title">Powerful Features for Modern Advertising</h2>
            <p className="features-subtitle">
              Everything you need to scale your advertising efforts with AI-powered automation
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                highlight={feature.highlight}
              />
            ))}
          </div>
          <div className="features-cta">
            <Link to="/features" className="btn btn-outline btn-lg">
              Explore All Features →
            </Link>
          </div>
        </div>
      </section>

      <section className="benefits section">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-visual">
              <div className="benefits-placeholder">
                <div className="chart-preview"></div>
              </div>
            </div>
            <div className="benefits-text">
              <h2 className="benefits-title">
                Why Choose Ryze AI?
              </h2>
              <div className="benefits-list">
                <div className="benefit-item">
                  <div className="benefit-icon">⚡</div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Save Time & Resources</h3>
                    <p className="benefit-description">
                      Automate repetitive tasks and focus on strategy. Our AI handles optimization, 
                      monitoring, and reporting so you don't have to.
                    </p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">💰</div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Increase ROI</h3>
                    <p className="benefit-description">
                      Data-driven optimizations help you get more value from every dollar spent. 
                      Average clients see 50%+ improvement in ROAS.
                    </p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🚀</div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Scale Faster</h3>
                    <p className="benefit-description">
                      Grow your advertising efforts without proportional increases in team size. 
                      Let AI handle the heavy lifting as you scale.
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TestimonialCarousel />
      <PricingTable />

      <section className="cta-section section">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-title">Ready to Transform Your Advertising?</h2>
            <p className="cta-description">
              Join hundreds of businesses using Ryze AI to scale their ad campaigns efficiently.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Start Free Trial
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

