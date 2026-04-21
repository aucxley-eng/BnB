// M-Pesa Payment Integration
// Uses Daraja API for STK Push

const MPESA_CONFIG = {
  // These would come from environment variables in production
  baseUrl: import.meta.env.VITE_MPESA_BASE_URL || 'https://sandbox.safaricom.co.ke',
  shortCode: import.meta.env.VITE_MPESA_SHORT_CODE || '174379',
  consumerKey: import.meta.env.VITE_MPESA_CONSUMER_KEY || 'your_consumer_key',
  consumerSecret: import.meta.env.VITE_MPESA_CONSUMER_SECRET || 'your_consumer_secret',
  passkey: import.meta.env.VITE_MPESA_PASSKEY || 'your_passkey',
  callbackUrl: import.meta.env.VITE_MPESA_CALLBACK_URL || 'https://your-domain.com/api/mpesa/callback'
}

// Generate OAuth token
export const getAccessToken = async () => {
  try {
    const credentials = btoa(`${MPESA_CONFIG.consumerKey}:${MPESA_CONFIG.consumerSecret}`)
    
    const response = await fetch(`${MPESA_CONFIG.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      }
    })
    
    const data = await response.json()
    return data.access_token
  } catch (error) {
    console.error('Failed to get access token:', error)
    throw error
  }
}

// Initiate STK Push
export const initiateSTKPush = async (phone, amount, accountReference, transactionDesc) => {
  try {
    const token = await getAccessToken()
    
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14)
    const password = btoa(`${MPESA_CONFIG.shortCode}${MPESA_CONFIG.passkey}${timestamp}`)
    
    const requestBody = {
      BusinessShortCode: MPESA_CONFIG.shortCode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerBuyGoodsOnline',
      Amount: Math.ceil(amount),
      PartyA: phone.replace('+254', '254'),
      PartyB: MPESA_CONFIG.shortCode,
      PhoneNumber: phone.replace('+254', '254'),
      CallBackURL: MPESA_CONFIG.callbackUrl,
      AccountReference: accountReference,
      TransactionDesc: transactionDesc || 'FindBnB Booking Payment'
    }
    
    const response = await fetch(`${MPESA_CONFIG.baseUrl}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('STK Push failed:', error)
    throw error
  }
}

// Query STK Status
export const querySTKStatus = async (checkoutRequestId) => {
  try {
    const token = await getAccessToken()
    
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14)
    const password = btoa(`${MPESA_CONFIG.shortCode}${MPESA_CONFIG.passkey}${timestamp}`)
    
    const requestBody = {
      BusinessShortCode: MPESA_CONFIG.shortCode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId
    }
    
    const response = await fetch(`${MPESA_CONFIG.baseUrl}/mpesa/stkpushquery/v1/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('STK Query failed:', error)
    throw error
  }
}

// Format phone number for M-Pesa
export const formatMpesaPhone = (phone) => {
  let cleaned = phone.replace(/\D/g, '')
  
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.slice(1)
  } else if (!cleaned.startsWith('254')) {
    cleaned = '254' + cleaned
  }
  
  return cleaned
}

// Validate phone number for M-Pesa (Kenyan numbers only)
export const isValidMpesaPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '')
  const patterns = [
    /^2547[0-9]{8}$/,  // Safaricom
    /^2541[0-9]{8}$/,  // Airtel
    /^2547[7-9]{1}[0-9]{7}$/, // Telkom
  ]
  
  return patterns.some(pattern => pattern.test(cleaned))
}

// Format KES currency
export const formatKES = (amount) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}
