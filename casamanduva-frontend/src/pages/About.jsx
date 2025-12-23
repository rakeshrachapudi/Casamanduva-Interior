import { motion } from 'framer-motion'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './About.css'

export default function About() {
  const phoneNumber = '919121885090'

  const teamMembers = [
    {
      name: 'Priya Sharma',
      role: 'Lead Designer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Design Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'
    },
    {
      name: 'Anjali Desai',
      role: 'Interior Architect',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop'
    },
    {
      name: 'Vikram Singh',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop'
    }
  ]

  return (
    <div className="about-page">
      {/* Hero */}
      <motion.section
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            About Casamanduva
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Redefining luxury living through timeless design and meticulous craftsmanship
          </motion.p>
        </div>
      </motion.section>

      {/* Story */}
      <section className="about-story">
        <div className="container">
          <motion.div
            className="story-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2009, Casamanduva began with a simple vision: to create spaces that
                transcend trends and stand the test of time. What started as a small design studio
                has grown into a leading interior design firm, serving over 500 satisfied clients across the country.
              </p>
              <p>
                We believe that true luxury lies not in excess, but in the thoughtful curation of
                elements that create an environment where comfort meets elegance, and functionality
                embraces beauty. Every project is a testament to our commitment to excellence.
              </p>
            </div>
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop"
                alt="Luxury Interior"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Core Values
          </motion.h2>

          <div className="values-grid">
            {[
              {
                icon: '✨',
                title: 'Excellence',
                description: 'Unwavering commitment to superior quality and attention to detail'
              },
              {
                icon: '🎨',
                title: 'Creativity',
                description: 'Bold, innovative designs that push boundaries while respecting timelessness'
              },
              {
                icon: '🤝',
                title: 'Integrity',
                description: 'Transparent communication and honest relationships with our clients'
              },
              {
                icon: '♻️',
                title: 'Sustainability',
                description: 'Eco-friendly materials and responsible design practices'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                className="value-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h2>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="team-member"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '50+', label: 'Awards Won' },
              { number: '15', label: 'Years Experience' },
              { number: '98%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container cta-box">
          <h2>Let's Create Something Extraordinary</h2>
          <p>Partner with us to transform your space into a masterpiece</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => {
              const message = 'I want to discuss my interior design project'
              window.open(createWhatsAppMessage(phoneNumber, message), '_blank')
            }}
          >
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  )
}
