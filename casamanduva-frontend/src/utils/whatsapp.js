/**
 * Creates a WhatsApp message URL for easy sharing
 * @param {string} phoneNumber - Phone number with country code (e.g., '919121885090')
 * @param {string} message - Message text to send
 * @returns {string} WhatsApp URL
 */
export const createWhatsAppMessage = (phoneNumber, message) => {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

/**
 * Opens WhatsApp in a new tab with the message
 * @param {string} phoneNumber - Phone number with country code
 * @param {string} message - Message text
 */
export const openWhatsApp = (phoneNumber, message) => {
  const url = createWhatsAppMessage(phoneNumber, message)
  window.open(url, '_blank', 'noopener,noreferrer')
}
