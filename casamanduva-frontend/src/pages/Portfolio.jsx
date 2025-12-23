import { motion } from 'framer-motion'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './Portfolio.css'

export default function Portfolio() {
  const phoneNumber = '919121885090'

  const projects = [
    {
      title: 'Luxury Penthouse - Mumbai',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop',
      description: 'Modern luxury penthouse with panoramic city views'
    },
    {
      title: 'Corporate Office - Bangalore',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=400&fit=crop',
      description: 'Premium corporate workspace designed for innovation'
    },
    {
      title: 'Heritage Villa - Delhi',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
      description: 'Blending traditional architecture with modern comforts'
    },
    {
      title: 'Boutique Hotel - Goa',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop',
      description: 'Exclusive luxury hotel with premium amenities'
    },
    {
      title: 'Smart Home - Pune',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop',
      description: 'Fully automated home with cutting-edge technology'
    },
    {
      title: 'Restaurant Interior - Hyderabad',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=400&fit=crop',
      description: 'Upscale dining space with ambient lighting'
    }
  ]

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <motion.section
        className="portfolio-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="portfolio-hero-overlay"></div>
        <div className="portfolio-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Explore our curated collection of exceptional interior design projects
          </motion.p>
        </div>
      </motion.section>

      {/* Projects Grid */}
      <section className="portfolio-grid-section">
        <div className="container">
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="portfolio-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />
                  <motion.div
                    className="portfolio-overlay"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        const message = `I'm interested in a similar project like ${project.title}`
                        window.open(createWhatsAppMessage(phoneNumber, message), '_blank')
                      }}
                    >
                      Inquire Now
                    </button>
                  </motion.div>
                </div>
                <div className="portfolio-content">
                  <span className="category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="portfolio-cta">
        <div className="container cta-box">
          <h2>Inspired by Our Work?</h2>
          <p>Let's create something equally remarkable for your space</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => {
              const message = 'I would like to discuss a custom interior design project'
              window.open(createWhatsAppMessage(phoneNumber, message), '_blank')
            }}
          >
            Start Your Project
          </button>
        </div>
      </section>
    </div>
  )
}
