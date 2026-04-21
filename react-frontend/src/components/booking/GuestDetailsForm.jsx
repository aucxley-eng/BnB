import { useState } from 'react'
import { ArrowLeft, ArrowRight, Mail, Phone, User, MapPin, Calendar, Building2, Loader2, AlertCircle, CheckCircle } from 'lucide-react'
import PhoneOTPInput from '../auth/PhoneOTPInput'

const GuestDetailsForm = ({ 
  property,
  checkIn,
  checkOut,
  nights,
  guests = 1,
  basePrice,
  loyaltyTier = 'bronze',
  onContinue,
  onBack 
}) => {
  const [step, setStep] = useState(1)  // 1: details, 2: preferences
  const [verified, setVerified] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    country: 'KE',
    
    specialRequests: '',
    arrivalTime: '',
    bookingForOther: false,
    otherGuestName: '',
    travelingForWork: false,
    houseRulesAgreed: false,
    
    promoCode: ''
  })
  
  const [errors, setErrors] = useState({})

  const validateStep1 = () => {
    const newErrors = {}
    
    if (!formData.firstName?.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName?.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email?.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePhoneVerified = (phone) => {
    setFormData(prev => ({ ...prev, phone: phone }))
    setVerified(true)
  }

  const handleContinue = async () => {
    if (step === 1) {
      if (!validateStep1()) return
      
      if (!verified) {
        setErrors({ ...errors, phone: 'Please verify your phone number' })
        return
      }
      setStep(2)
    } else {
      if (!formData.houseRulesAgreed) {
        setErrors({ ...errors, houseRules: 'Please agree to house rules' })
        return
      }
      
      setLoading(true)
      await onContinue?.(formData)
      setLoading(false)
    }
  }

  const discountRates = { platinum: 0.20, gold: 0.15, silver: 0.10, bronze: 0.05 }
  const userDiscount = discountRates[loyaltyTier] || 0

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
          <span className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
        </div>
      </div>

      {/* Step 1: Personal Details */}
      {step === 1 && (
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Your Details</h2>
            <p className="text-sm text-gray-500 mt-1">
              Please enter your details to verify your booking
            </p>
          </div>

          {/* Property Summary */}
          <div className="p-4 bg-gray-50 rounded-xl flex gap-4">
            <img 
              src={property?.image_url || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=200'}
              alt={property?.title}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{property?.title}</h3>
              <p className="text-sm text-gray-500">{property?.location}</p>
              <div className="flex gap-3 mt-2 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {checkIn} - {checkOut}
                </span>
                <span className="text-gray-600">{nights} {nights === 1 ? 'night' : 'nights'}</span>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => { setFormData({...formData, firstName: e.target.value}); setErrors({...errors, firstName: ''}) }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Ben"
                />
              </div>
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => { setFormData({...formData, lastName: e.target.value}); setErrors({...errors, lastName: ''}) }}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Aucxley"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => { setFormData({...formData, email: e.target.value}); setErrors({...errors, email: ''}) }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="ben@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <PhoneOTPInput 
              onVerified={handlePhoneVerified}
              label="Phone Number"
              required={true}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div className="text-sm text-gray-500">
            <p className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Phone verification helps hosts and guests connect easily
            </p>
          </div>

          <button
            onClick={handleContinue}
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Continue to Preferences <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Step 2: Preferences */}
      {step === 2 && (
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Preferences</h2>
            <p className="text-sm text-gray-500 mt-1">
              Tell us about your stay
            </p>
          </div>

          {/* Arrival Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Arrival Time (optional)
            </label>
            <select
              value={formData.arrivalTime}
              onChange={(e) => setFormData({...formData, arrivalTime: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select time</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="3:00 PM">3:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
              <option value="5:00 PM">5:00 PM</option>
              <option value="6:00 PM">6:00 PM</option>
              <option value="7:00 PM">7:00 PM</option>
              <option value="8:00 PM">8:00 PM</option>
              <option value="9:00 PM">9:00 PM</option>
              <option value="10:00 PM">10:00 PM</option>
              <option value="11:00 PM">11:00 PM</option>
              <option value="12:00 AM">12:00 AM</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Property check-in: 2:00 PM - 12:00 AM
            </p>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Special Requests (optional)
            </label>
            <textarea
              value={formData.specialRequests}
              onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              placeholder="Any special requests? e.g. early check-in, extra towels, dietary requirements..."
            />
            <p className="text-xs text-gray-500 mt-1">
              Special requests cannot be guaranteed but the property will do their best to meet your needs
            </p>
          </div>

          {/* Toggles */}
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.bookingForOther}
                onChange={(e) => setFormData({...formData, bookingForOther: e.target.checked})}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <span className="font-medium text-gray-900">I'm booking for someone else</span>
                {formData.bookingForOther && (
                  <input
                    type="text"
                    value={formData.otherGuestName}
                    onChange={(e) => setFormData({...formData, otherGuestName: e.target.value})}
                    placeholder="Guest's name"
                    className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                )}
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.travelingForWork}
                onChange={(e) => setFormData({...formData, travelingForWork: e.target.checked})}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-gray-900">I'm traveling for work</span>
            </label>
          </div>

          {/* Promo Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
             Promo Code (optional)
            </label>
            <input
              type="text"
              value={formData.promoCode}
              onChange={(e) => setFormData({...formData, promoCode: e.target.value.toUpperCase()})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none uppercase"
              placeholder="e.g. SAVE20"
            />
          </div>

          {/* House Rules Agreement */}
          <div className="p-4 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-2">House Rules</h3>
            <ul className="text-sm text-gray-600 space-y-1 mb-3">
              <li className="flex items-center gap-2">
                <span>🚭</span> No smoking
              </li>
              <li className="flex items-center gap-2">
                <span>🎉</span> No parties or events
              </li>
              <li className="flex items-center gap-2">
                <span>🤫</span> Quiet hours 9 PM - 6 AM
              </li>
              <li className="flex items-center gap-2">
                <span>🐕</span> No pets
              </li>
            </ul>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.houseRulesAgreed}
                onChange={(e) => { setFormData({...formData, houseRulesAgreed: e.target.checked}); setErrors({...errors, houseRules: ''}) }}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">
                By continuing, I agree to the house rules above
              </span>
            </label>
            {errors.houseRules && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.houseRules}
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-4 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={loading || !formData.houseRulesAgreed}
              className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Continue to Payment'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default GuestDetailsForm