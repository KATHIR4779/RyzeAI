import { useState } from 'react'
import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import './FeaturesPage.css'

interface Feature {
  icon: string
  title: string
  description: string
  details: string[]
  category: 'optimization' | 'automation' | 'analytics' | 'integration'
}

const FeaturesPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null)

  const categories = [
    { id: 'all', label: 'All Features' },
    { id: 'optimization', label: 'Optimization' },
    { id: 'automation', label: 'Automation' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'integration', label: 'Integration' },
  ]

  const features: Feature[] = [
    {
      icon: '🤖',
      title: '24/7 AI Ad Monitoring',
      category: 'automation',
      description: 'Continuous monitoring and optimization of your ad campaigns across all platforms.',
      details: [
        'Real-time performance tracking',
        'Automated bid adjustments',
        'Anomaly detection and alerts',
        'Multi-platform campaign synchronization',
        'Performance threshold monitoring',
      ],
    },
    {
      icon: '🎨',
      title: 'AI-Powered Creative Generation',
      category: 'automation',
      description: 'Generate, test, and optimize ad creatives automatically using advanced AI.',
      details: [
        'Text and image generation',
        'A/B testing automation',
        'Creative performance analysis',
        'Brand guideline compliance',
        'Multi-format optimization',
      ],
    },
    {
      icon: '📊',
      title: 'Real-Time Budget Optimization',
      category: 'optimization',
      description: 'Intelligently allocate ad spend to maximize ROI across campaigns and platforms.',
      details: [
        'Dynamic budget reallocation',
        'Performance-based spending',
        'Cross-platform optimization',
        'ROI prediction and forecasting',
        'Budget constraint management',
      ],
    },
    {
      icon: '🔍',
      title: 'Comprehensive Account Audits',
      category: 'optimization',
      description: 'Regular automated audits identify opportunities and issues in your ad accounts.',
      details: [
        'Monthly detailed reports',
        'Issue identification and prioritization',
        'Optimization recommendations',
        'Best practice compliance checks',
        'Performance benchmarking',
      ],
    },
    {
      icon: '📈',
      title: 'Advanced Analytics & Insights',
      category: 'analytics',
      description: 'Deep insights into campaign performance with predictive analytics.',
      details: [
        'Custom dashboard creation',
        'Predictive performance modeling',
        'Attribution analysis',
        'Cohort analysis',
        'Exportable reports',
      ],
    },
    {
      icon: '🔗',
      title: 'Multi-Platform Integration',
      category: 'integration',
      description: 'Manage campaigns across Google, Meta, LinkedIn, TikTok, and more.',
      details: [
        'Google Ads integration',
        'Meta (Facebook & Instagram)',
        'LinkedIn Ads',
        'TikTok Ads',
        'Twitter/X Ads',
        'Snapchat Ads',
      ],
    },
    {
      icon: '⚡',
      title: 'Smart Bid Management',
      category: 'optimization',
      description: 'AI-driven bid strategies that maximize conversions within your budget.',
      details: [
        'Target CPA optimization',
        'Target ROAS optimization',
        'Maximize conversions',
        'Enhanced CPC strategies',
        'Manual bid override options',
      ],
    },
    {
      icon: '🎯',
      title: 'Audience Intelligence',
      category: 'analytics',
      description: 'Discover and target high-value audiences with AI-powered insights.',
      details: [
        'Audience performance analysis',
        'Lookalike audience creation',
        'Segment recommendations',
        'Customer lifetime value prediction',
        'Retargeting optimization',
      ],
    },
    {
      icon: '📱',
      title: 'Mobile-First Optimization',
      category: 'optimization',
      description: 'Specialized optimization for mobile campaigns and creative formats.',
      details: [
        'Mobile-specific creative testing',
        'App install campaign optimization',
        'Mobile bid adjustments',
        'Device performance analysis',
        'Mobile conversion tracking',
      ],
    },
  ]

  const filteredFeatures =
    activeCategory === 'all'
      ? features
      : features.filter((f) => f.category === activeCategory)

  return (
    <div className="features-page">
      <section className="features-hero section">
        <div className="container">
          <div className="features-hero-content">
            <h1 className="page-title">Powerful Features for Modern Advertising</h1>
            <p className="page-subtitle">
              Discover how Ryze AI can transform your advertising strategy with 
              intelligent automation and optimization.
            </p>
          </div>
        </div>
      </section>

      <section className="features-filter section">
        <div className="container">
          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-tab ${activeCategory === category.id ? 'filter-tab-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="features-list section">
        <div className="container">
          <div className="features-grid-detailed">
            {filteredFeatures.map((feature, index) => (
              <div
                key={index}
                className={`feature-card-detailed ${expandedFeature === index ? 'feature-card-expanded' : ''}`}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
                <button
                  className="feature-expand-btn"
                  onClick={() =>
                    setExpandedFeature(expandedFeature === index ? null : index)
                  }
                  aria-expanded={expandedFeature === index}
                >
                  {expandedFeature === index ? 'Show Less' : 'Learn More'}
                  <span className="expand-icon">
                    {expandedFeature === index ? '↑' : '↓'}
                  </span>
                </button>
                {expandedFeature === index && (
                  <div className="feature-details">
                    <h4 className="details-title">Key Capabilities:</h4>
                    <ul className="details-list">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="details-item">
                          <span className="detail-check">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-cta section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Experience These Features?</h2>
            <p className="cta-text">
              Start your free 14-day trial today. No credit card required.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeaturesPage

