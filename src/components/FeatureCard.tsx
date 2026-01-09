import { ReactNode } from 'react'
import './FeatureCard.css'

interface FeatureCardProps {
  icon: string | ReactNode
  title: string
  description: string
  highlight?: boolean
}

const FeatureCard = ({ icon, title, description, highlight = false }: FeatureCardProps) => {
  return (
    <div className={`feature-card ${highlight ? 'feature-card-highlight' : ''}`}>
      <div className="feature-icon">
        {typeof icon === 'string' ? <span className="icon-emoji">{icon}</span> : icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  )
}

export default FeatureCard

