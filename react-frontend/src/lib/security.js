import DOMPurify from 'dompurify'

export const security = {
  sanitizeInput(input) {
    if (typeof input !== 'string') return input
    return DOMPurify.sanitize(input, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] })
  },
  
  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }
    return text.replace(/[&<>"']/g, m => map[m])
  },
  
  validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '')
    return cleaned.length >= 9 && cleaned.length <= 15
  },
  
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  },
  
  validatePrice(price) {
    const num = parseFloat(price)
    return !isNaN(num) && num >= 0 && num <= 10000000
  },
  
  validateUrl(url) {
    try {
      const parsed = new URL(url)
      return ['http:', 'https:'].includes(parsed.protocol)
    } catch {
      return false
    }
  },
  
  stripHtml(html) {
    return DOMPurify.sanitize(html, { ALLOWED_TAGS: [] })
  },
  
  validateGuestDetails(details) {
    const errors = {}
    if (!details.firstName || details.firstName.length < 2) {
      errors.firstName = 'First name must be at least 2 characters'
    }
    if (!details.lastName || details.lastName.length < 2) {
      errors.lastName = 'Last name must be at least 2 characters'
    }
    if (!details.email || !this.validateEmail(details.email)) {
      errors.email = 'Please enter a valid email'
    }
    if (!details.phone || !this.validatePhone(details.phone)) {
      errors.phone = 'Please enter a valid phone'
    }
    return { isValid: Object.keys(errors).length === 0, errors }
  },
  
  rateLimit(key, maxAttempts = 5, windowMs = 60000) {
    const now = Date.now()
    const data = sessionStorage.getItem(`rateLimit_${key}`)
    if (data) {
      const { count, resetTime } = JSON.parse(data)
      if (now > resetTime) {
        sessionStorage.removeItem(`rateLimit_${key}`)
        return { allowed: true }
      }
      if (count >= maxAttempts) {
        return { allowed: false, remaining: 0 }
      }
      sessionStorage.setItem(`rateLimit_${key}`, JSON.stringify({
        count: count + 1, resetTime
      }))
      return { allowed: true, remaining: maxAttempts - count - 1 }
    }
    sessionStorage.setItem(`rateLimit_${key}`, JSON.stringify({
      count: 1, resetTime: now + windowMs
    }))
    return { allowed: true, remaining: maxAttempts - 1 }
  },
  
  maskPhone(phone) {
    if (!phone || phone.length < 10) return phone
    return phone.slice(0, 4) + '*'.repeat(phone.length - 7) + phone.slice(-3)
  },
  
  maskEmail(email) {
    if (!email) return email
    const [local, domain] = email.split('@')
    if (!domain) return email
    const maskedLocal = local.slice(0, 2) + '*'.repeat(Math.max(0, local.length - 4)) + local.slice(-2)
    return maskedLocal + '@' + domain
  }
}

export default security