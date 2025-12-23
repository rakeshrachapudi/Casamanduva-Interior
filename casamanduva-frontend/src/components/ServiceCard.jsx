import { motion } from 'framer-motion'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './ServiceCard.css'

export default function ServiceCard({ title, description, image, category }) {
  const phoneNumber = '919121885090'

  const handleConsultation = () => {
    const message = `I am interested in ${title}`
    const url = createWhatsAppMessage(phoneNumber, message)
    window.open(url, '_blank')
  }

  return (
    <motion.div
      className="service-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
    >
      <div className="service-image-container">
        <img src={image} alt={title} className="service-image" />
        <motion.div
          className="service-overlay"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <button
            className="service-btn"
            onClick={handleConsultation}
          >
            Discuss Design
          </button>
        </motion.div>
      </div>

      <div className="service-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <motion.a
          href="#"
          className="service-link"
          whileHover={{ x: 5 }}
          onClick={(e) => {
            e.preventDefault()
            handleConsultation()
          }}
        >
          Learn More →
        </motion.a>
      </div>
    </motion.div>
  )
}
