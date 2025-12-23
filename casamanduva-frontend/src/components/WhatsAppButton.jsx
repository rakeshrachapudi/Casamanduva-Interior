import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createWhatsAppMessage } from '../utils/whatsapp'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const phoneNumber = '919121885090' // Replace with actual number

  const quickMessages = [
    { text: 'Living Room Design', emoji: '🛋️' },
    { text: 'Bedroom Design', emoji: '🛏️' },
    { text: 'Kitchen Design', emoji: '🍳' },
    { text: 'Free Consultation', emoji: '💬' }
  ]

  const handleMessage = (message) => {
    const url = createWhatsAppMessage(phoneNumber, message)
    window.open(url, '_blank')
    setIsOpen(false)
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="whatsapp-menu"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <p className="menu-title">How can we help?</p>
            {quickMessages.map((item, index) => (
              <motion.button
                key={item.text}
                className="menu-item"
                onClick={() => handleMessage(item.text)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                whileHover={{ x: 5 }}
              >
                <span className="emoji">{item.emoji}</span>
                <span>{item.text}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="whatsapp-button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isOpen
            ? '0 10px 30px rgba(37, 211, 102, 0.4)'
            : '0 4px 15px rgba(37, 211, 102, 0.2)'
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.797c0 2.73.8 5.41 2.313 7.664L2.08 22.92l8.22-2.159c2.164 1.18 4.596 1.806 7.14 1.806 5.417 0 9.826-4.464 9.82-9.95 0-2.65-.54-5.177-1.597-7.606-1.058-2.428-2.58-4.605-4.48-6.266-1.9-1.661-4.14-2.97-6.52-3.786A9.9 9.9 0 0011.65 1c-5.52 0-10.002 4.41-10.002 9.829m0 0c0 2.43.556 4.76 1.611 6.857l-1.696 4.413 4.588-1.203c2.01 1.098 4.283 1.679 6.607 1.679 5.519 0 10.002-4.41 10.002-9.829 0-2.631-.528-5.148-1.56-7.58-1.032-2.432-2.517-4.615-4.357-6.35-1.84-1.735-4.01-3.1-6.3-3.99-2.29-.89-4.733-1.347-7.202-1.347-5.52 0-10.002 4.41-10.002 9.829z"/>
        </svg>
      </motion.button>
    </>
  )
}
