import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './Home.css'

export default function Home() {
  const phoneNumber = '919121885090'

  // Animation Variants
  const heroContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.4,
      },
    },
  }

  const heroItem = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const services = [
    {
      title: 'Living Room Design',
      description:
        'Transform your living space into a sophisticated sanctuary with our elegant living room designs.',
      image:
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      category: 'living-room',
    },
    {
      title: 'Bedroom Design',
      description:
        'Create your dream bedroom with luxurious furnishings and calming aesthetics.',
      image:
        'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=500&h=300&fit=crop',
      category: 'bedroom',
    },
    {
      title: 'Modular Kitchen',
      description:
        'State-of-the-art kitchens combining functionality with premium design aesthetics.',
      image:
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      category: 'kitchen',
    },
    {
      title: 'Wardrobe Design',
      description:
        'Customized wardrobe solutions that maximize space and showcase style.',
      image:
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
      category: 'wardrobe',
    },
  ]

  const testimonials = [
    {
      text:
        'Casamanduva transformed our home beyond expectations. The team was professional, timely, and delivered exceptional quality.',
      author: 'Priya Sharma',
      role: 'Homeowner',
    },
    {
      text:
        'Outstanding design sense and impeccable execution. They understood our vision perfectly and brought it to life.',
      author: 'Rajesh Kumar',
      role: 'Business Owner',
    },
    {
      text:
        'The attention to detail is remarkable. Every element was thoughtfully designed and beautifully executed.',
      author: 'Anjali Desai',
      role: 'Architect',
    },
  ]

  const handleConsultation = () => {
    const message = 'I want a free interior consultation'
    const url = createWhatsAppMessage(phoneNumber, message)
    window.open(url, '_blank')
  }

  return (
    <div className="home">
      {/* ================= HERO ================= */}
      <motion.section
        className="hero"
        variants={heroContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=600&fit=crop"
            alt="Luxury Interior"
            loading="lazy"
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-container">
          <motion.div className="hero-content" variants={heroContainer}>
            <motion.h1 variants={heroItem}>
              Elevate Your Living Space
            </motion.h1>

            <motion.p className="hero-subtitle" variants={heroItem}>
              Discover timeless luxury designs that transform houses into homes
            </motion.p>

            <motion.div className="hero-cta" variants={heroItem}>
              <button className="btn btn-primary" onClick={handleConsultation}>
                Free Consultation
              </button>
              <Link to="/portfolio" className="btn btn-outline">
                View Portfolio
              </Link>
            </motion.div>

            <motion.div className="hero-stats" variants={heroItem}>
              <div className="stat">
                <h3>500+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>Design Awards</p>
              </div>
              <div className="stat">
                <h3>15</h3>
                <p>Years Experience</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="section philosophy">
        <div className="container">
          <motion.div
            className="philosophy-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Design Philosophy</h2>
            <p>
              Luxury is not excess — it is refinement. Every space we design is
              curated to feel timeless, functional, and deeply personal.
            </p>

            <div className="philosophy-grid">
              <div className="philosophy-item">
                <h4>Timeless Elegance</h4>
                <p>Designs that remain beautiful for generations</p>
              </div>
              <div className="philosophy-item">
                <h4>Functional Beauty</h4>
                <p>Every element serves both purpose and aesthetics</p>
              </div>
              <div className="philosophy-item">
                <h4>Personal Touch</h4>
                <p>Your lifestyle reflected in every detail</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section services-section bg-light">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <motion.div
            className="services-cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p>Explore all our luxury interior solutions</p>
            <Link to="/services" className="btn btn-primary">
              Explore All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section testimonials bg-light">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Client Testimonials
          </motion.h2>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                className="testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stars">★★★★★</div>
                <p>"{t.text}"</p>
                <strong>{t.author}</strong>
                <span>{t.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <motion.section
        className="section cta"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container cta-content">
          <h2>Ready to Transform Your Space?</h2>
          <p>
            Begin your luxury interior journey with a complimentary consultation
          </p>
          <motion.button
            className="btn btn-primary btn-lg"
            onClick={handleConsultation}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Schedule Free Consultation
          </motion.button>
        </div>
      </motion.section>
    </div>
  )
}
