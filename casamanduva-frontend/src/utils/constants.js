// API endpoints
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

// WhatsApp
export const WHATSAPP_PHONE = '919121885090' // Replace with your number

// Services data
export const SERVICES_DATA = [
  {
    id: 'living-room',
    title: 'Living Room Design',
    description: 'Transform your living space',
    category: 'living_room'
  },
  {
    id: 'bedroom',
    title: 'Bedroom Design',
    description: 'Create your dream bedroom',
    category: 'bedroom'
  },
  {
    id: 'kitchen',
    title: 'Modular Kitchen',
    description: 'State-of-the-art kitchens',
    category: 'modular_kitchen'
  },
  {
    id: 'wardrobe',
    title: 'Wardrobe Design',
    description: 'Customized wardrobe solutions',
    category: 'wardrobe'
  }
]
