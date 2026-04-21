import { createContext } from 'react'

export const VerificationContext = createContext({})

export function formatKenyaPhone(phone) {
  let cleaned = phone.replace(/\D/g, '')
  
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.slice(1)
  } else if (!cleaned.startsWith('254')) {
    cleaned = '254' + cleaned
  }
  
  return '+' + cleaned
}

export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}
