import { useState, useRef, useEffect } from 'react'
import { Phone, Shield, CheckCircle, XCircle, RefreshCw, Loader2 } from 'lucide-react'
import { useVerification } from '../../context/VerificationContext'

const PhoneOTPInput = ({ 
  onVerified, 
  required = true, 
  size = 'md',
  label = 'Phone Number',
  showLabel = true 
}) => {
  const { verification, sendPhoneOTP, verifyPhoneOTP } = useVerification()
  
  const [phone, setPhone] = useState(verification?.phoneNumber || '')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [verified, setVerified] = useState(verification?.phoneVerified || false)
  
  const otpInputs = useRef([])

  useEffect(() => {
    if (verification?.phoneVerified && !verified) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVerified(true)
      if (verification.phoneNumber && phone !== verification.phoneNumber) {
        setPhone(verification.phoneNumber)
      }
    }
  }, [verification, verified, phone])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSendOTP = async () => {
    if (!phone || phone.length < 9) {
      setError('Please enter a valid phone number')
      return
    }

    setLoading(true)
    setError('')

    const result = await sendPhoneOTP(phone)
    
    setLoading(false)
    
    if (result.success) {
      setOtpSent(true)
      setCountdown(60)
      otpInputs.current[0]?.focus()
    } else {
      setError(result.error || 'Failed to send OTP')
    }
  }

  const handleVerify = async () => {
    const otpCode = otp.join('')
    
    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit code')
      return
    }

    setLoading(true)
    setError('')

    const result = await verifyPhoneOTP(otpCode)
    
    setLoading(false)
    
    if (result.success) {
      setVerified(true)
      onVerified?.(phone)
    } else {
      setError(result.error || 'Invalid OTP')
      setOtp(['', '', '', '', '', ''])
      otpInputs.current[0]?.focus()
    }
  }

  const handleOTPChange = (index, value) => {
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus()
    }

    if (newOtp.every(digit => digit) && index === 5) {
      handleVerify()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newOtp = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i]
    }
    setOtp(newOtp)
    
    const lastIndex = Math.min(pastedData.length, 5)
    otpInputs.current[lastIndex]?.focus()
  }

  const resendOTP = () => {
    if (countdown === 0) {
      setOtp(['', '', '', '', '', ''])
      handleSendOTP()
    }
  }

  const inputSizes = {
    sm: 'w-8 h-10 text-sm',
    md: 'w-10 h-12 text-lg',
    lg: 'w-12 h-14 text-xl'
  }

  if (verified) {
    return (
      <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
        <div className="flex-1">
          <p className="font-medium text-green-800">Phone verified</p>
          <p className="text-sm text-green-600">{phone}</p>
        </div>
        <button
          type="button"
          onClick={() => { setVerified(false); setOtpSent(false) }}
          className="text-sm text-green-700 hover:text-green-800 underline"
        >
          Change
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {showLabel && (
        <label className="block text-sm font-semibold text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {!otpSent ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-400">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+254</span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 9)
                  setPhone(cleaned)
                  setError('')
                }}
                placeholder="712 345 678"
                className={`w-full pl-16 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${size === 'sm' ? 'py-2' : ''}`}
              />
            </div>
            <button
              type="button"
              onClick={handleSendOTP}
              disabled={loading || !phone || phone.length < 9}
              className="px-4 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Send OTP'
              )}
            </button>
          </div>
          
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <Shield className="w-3 h-3" />
            We'll send a 6-digit code to verify your number
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-sm text-blue-800">
              Code sent to <span className="font-semibold">+254 {phone}</span>
            </p>
            <button
              type="button"
              onClick={() => { setPhone(''); setOtpSent(false) }}
              className="text-xs text-blue-600 hover:underline mt-1"
            >
              Change number
            </button>
          </div>

          <div 
            className="flex justify-center gap-2"
            onPaste={handlePaste}
          >
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => otpInputs.current[index] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOTPChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`${inputSizes[size]} text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all`}
              />
            ))}
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <XCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={resendOTP}
              disabled={countdown > 0}
              className="text-sm text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <RefreshCw className={`w-4 h-4 ${countdown > 0 ? 'animate-spin' : ''}`} />
              {countdown > 0 ? `Resend in ${countdown}s` : 'Resend code'}
            </button>

            <button
              type="button"
              onClick={handleVerify}
              disabled={loading || otp.join('').length < 6}
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Verify'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PhoneOTPInput