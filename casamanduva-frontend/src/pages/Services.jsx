import { motion } from 'framer-motion'
import ServiceCard from '../components/ServiceCard'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './Services.css'

export default function Services() {
  const phoneNumber = '919121885090'

  const allServices = [
    {
      title: 'Living Room Design',
      description: 'Sophisticated living spaces that blend comfort with luxury aesthetics.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      category: 'living-room'
    },
    {
      title: 'Bedroom Design',
      description: 'Serene and luxurious bedrooms designed for ultimate relaxation.',
      image: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=500&h=300&fit=crop',
      category: 'bedroom'
    },
    {
      title: 'Modular Kitchen',
      description: 'Modern kitchens with premium finishes and smart organization.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      category: 'kitchen'
    },
    {
      title: 'Wardrobe Design',
      description: 'Customized storage solutions that complement your interior design.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
      category: 'wardrobe'
    },
    {
      title: 'Sofa & Furniture',
      description: 'Premium furniture selection and custom design for your space.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=300&fit=crop',
      category: 'furniture'
    },
    {
      title: 'False Ceiling',
      description: 'Elegant false ceiling designs that add dimension and style.',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=300&fit=crop',
      category: 'ceiling'
    },
    {
      title: 'Office Interiors',
      description: 'Corporate spaces designed for productivity and professional excellence.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop',
      category: 'office'
    },
    {
      title: 'Home Automation',
      description: 'Smart home integration with seamless technology and design.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
      category: 'automation'
    }
  ]

  return (
    <div className="services-page">
      {/* Hero */}
      <motion.section
        className="services-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="services-hero-overlay"></div>
        <div className="services-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Comprehensive interior design solutions for every space in your home
          </motion.p>
        </div>
      </motion.section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {allServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container cta-box">
          <h2>Ready to Start Your Project?</h2>
          <p>Let our design experts help you create your perfect space</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => {
              const message = 'I am interested in your interior design services'
              window.open(createWhatsAppMessage(phoneNumber, message), '_blank')
            }}
          >
            Get Free Consultation
          </button>
        </div>
      </section>
    </div>
  )
}
