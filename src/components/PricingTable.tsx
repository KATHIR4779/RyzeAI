import { Link } from 'react-router-dom'
import './PricingTable.css'

interface PricingPlan {
  id: string
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
  priceValue?: number
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$499',
    period: '/month',
    description: 'Perfect for small businesses getting started',
    features: [
      'Up to $10K monthly ad spend',
      '24/7 AI monitoring',
      'Basic creative generation',
      'Monthly account audits',
      'Email support',
      'Single platform integration',
    ],
    cta: 'Get Started',
    priceValue: 499,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$1,299',
    period: '/month',
    description: 'Ideal for growing businesses and agencies',
    features: [
      'Up to $50K monthly ad spend',
      'Advanced AI optimization',
      'Unlimited creative generation',
      'Weekly account audits',
      'Priority support',
      'Multi-platform integration',
      'Custom reporting',
      'Dedicated account manager',
    ],
    cta: 'Get Started',
    popular: true,
    priceValue: 1299,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with complex needs',
    features: [
      'Unlimited ad spend',
      'White-glove service',
      'Custom AI models',
      'Real-time account audits',
      '24/7 phone & chat support',
      'All platform integrations',
      'Advanced analytics',
      'API access',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    priceValue: 0,
  },
]

const PricingTable = () => {
  return (
    <section id="pricing" className="pricing section" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="pricing-header">
          <h2 id="pricing-heading" className="pricing-title">
            Simple, Transparent Pricing
          </h2>
          <p className="pricing-subtitle">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
            >
              {plan.popular && (
                <div className="pricing-badge" aria-label="Most popular plan">
                  Most Popular
                </div>
              )}
              <div className="pricing-card-header">
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <p className="pricing-description">{plan.description}</p>
                <div className="pricing-price">
                  <span className="pricing-amount">{plan.price}</span>
                  {plan.period && <span className="pricing-period">{plan.period}</span>}
                </div>
              </div>

              <ul className="pricing-features" role="list">
                {plan.features.map((feature, index) => (
                  <li key={index} className="pricing-feature">
                    <span className="feature-check">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-lg pricing-cta`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="pricing-footer">
          <p className="pricing-note">
            All plans include a 14-day free trial. No credit card required.
            <Link to="/contact" className="pricing-link">
              {' '}Compare all features →
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default PricingTable

