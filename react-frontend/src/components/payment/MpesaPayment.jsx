import { useState } from 'react'
import { Phone, Loader2, CheckCircle, XCircle, AlertCircle, Send } from 'lucide-react'
import { initiateSTKPush, formatMpesaPhone, isValidMpesaPhone, formatKES } from '../../lib/mpesa'

const MpesaPayment = ({ 
  amount, 
  bookingRef, 
  onSuccess, 
  onError 
}) => {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('idle')  // idle, processing, success, error
  const [errorMessage, setErrorMessage] = useState('')
  const [customerMessage, setCustomerMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const formattedPhone = formatMpesaPhone(phone)
    
    if (!isValidMpesaPhone(formattedPhone)) {
      setErrorMessage('Please enter a valid Kenyan phone number')
      return
    }

    setLoading(true)
    setStatus('processing')
    setErrorMessage('')

    try {
      const result = await initiateSTKPush(
        formattedPhone,
        amount,
        bookingRef,
        `FindBnB Booking ${bookingRef}`
      )

      if (result.ResponseCode === '0') {
        setStatus('success')
        setCustomerMessage('STK Push sent! Please check your phone and enter your PIN to complete payment.')
        
        // In production, you'd poll for status here or wait for callback
        setTimeout(() => {
          onSuccess?.({
            checkoutRequestId: result.CheckoutRequestID,
            merchantRequestId: result.MerchantRequestID,
            phone: formattedPhone,
            amount: amount
          })
        }, 3000)
      } else {
        setStatus('error')
        setErrorMessage(result.ResponseDescription || 'Payment failed. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage(error.message || 'Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'success') {
    return (
      <div className="p-6 bg-green-50 border border-green-200 rounded-xl text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-green-800 mb-2">Payment Initiated</h3>
        <p className="text-green-700 text-sm mb-4">
          {customerMessage}
        </p>
        <p className="text-xs text-green-600">
          Booking Reference: {bookingRef}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Phone className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-semibold text-blue-900">Pay with M-Pesa</p>
            <p className="text-sm text-blue-700">You'll receive an STK push on your phone</p>
          </div>
        </div>
      </div>

      <div className="text-center py-3">
        <p className="text-sm text-gray-500">Amount to pay</p>
        <p className="text-2xl font-bold text-gray-900">{formatKES(amount)}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-400">
              <span className="text-sm">+254</span>
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/\D/g, '').slice(0, 9)
                setPhone(cleaned)
                setErrorMessage('')
              }}
              placeholder="712 345 678"
              className="w-full pl-14 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              disabled={loading}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Enter the number registered with M-Pesa
          </p>
        </div>

        {errorMessage && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || phone.length < 9}
          className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending STK Push...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Pay {formatKES(amount)}
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          By clicking Pay, you agree to receive an M-Pesa STK push prompt
        </p>
      </form>

      {/* How it works */}
      <div className="p-4 bg-gray-50 rounded-xl">
        <p className="text-sm font-semibold text-gray-700 mb-2">How it works:</p>
        <ol className="text-sm text-gray-600 space-y-1">
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
            Enter your M-Pesa phone number
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
            Check your phone for STK push
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
            Enter your PIN to confirm
          </li>
        </ol>
      </div>
    </div>
  )
}

export default MpesaPayment