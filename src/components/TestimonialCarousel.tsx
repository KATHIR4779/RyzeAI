import { useState, useEffect } from 'react'
import './TestimonialCarousel.css'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  avatar?: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    company: 'TechStart Inc.',
    content: 'Ryze AI has transformed our advertising strategy. We\'ve seen a 65% increase in ROI since implementing their platform, and our team saves hours every week.',
    avatar: '👩‍💼',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CEO',
    company: 'GrowthLabs',
    content: 'The AI-powered creative generation is incredible. It produces high-performing ads faster than our team ever could. Highly recommended!',
    avatar: '👨‍💻',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Head of Digital Marketing',
    company: 'InnovateCo',
    content: '24/7 monitoring and optimization means we never miss an opportunity. Ryze AI is like having an expert ad manager working around the clock.',
    avatar: '👩‍💼',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Founder',
    company: 'ScaleUp Solutions',
    content: 'The comprehensive account audits helped us identify issues we didn\'t even know existed. Our ad spend efficiency improved dramatically.',
    avatar: '👨‍💼',
  },
]

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="testimonials" aria-label="Customer testimonials">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">What Our Clients Say</h2>
          <p className="testimonials-subtitle">
            Trusted by marketing teams and agencies worldwide
          </p>
        </div>

        <div className="testimonial-carousel">
          <button
            className="carousel-button carousel-button-prev"
            onClick={goToPrevious}
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <div className="testimonial-track">
            {testimonials.map((testimonial, index) => {
              const offset = index - currentIndex
              const isActive = index === currentIndex

              return (
                <div
                  key={testimonial.id}
                  className={`testimonial-slide ${isActive ? 'testimonial-slide-active' : ''}`}
                  style={{
                    transform: `translateX(${offset * 100}%)`,
                    opacity: Math.abs(offset) > 1 ? 0 : 1,
                  }}
                >
                  <div className="testimonial-card">
                    <div className="testimonial-content">
                      <div className="testimonial-quote">"</div>
                      <p className="testimonial-text">{testimonial.content}</p>
                    </div>
                    <div className="testimonial-author">
                      <div className="testimonial-avatar">
                        {testimonial.avatar || '👤'}
                      </div>
                      <div className="testimonial-info">
                        <div className="testimonial-name">{testimonial.name}</div>
                        <div className="testimonial-role">
                          {testimonial.role}, {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            className="carousel-button carousel-button-next"
            onClick={goToNext}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'carousel-dot-active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialCarousel

