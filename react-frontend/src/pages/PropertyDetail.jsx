import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Star, MapPin, Wifi, Car, Utensils, Waves, Flame, ChevronLeft, ChevronRight, Calendar, Users, ArrowLeft, MessageCircle, Phone, Shield, Clock, CreditCard } from 'lucide-react'
import { toast } from 'sonner'

const MOCK_PROPERTIES = {
  '1': {
    id: '1',
    title: 'Cozy Lavington Apartment',
    location: 'Lavington, Nairobi',
    description: 'Modern apartment in the heart of Lavington with stunning views. Perfect for business travelers and couples. Features high-speed WiFi, fully equipped kitchen, and secure parking. Walking distance to shopping malls and restaurants.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&h=800&fit=crop',
    ],
    price: 8500,
    monthly: 180000,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    propertySize: 85,
    rating: 4.9,
    reviews: 127,
    amenities: ['WiFi', 'Kitchen', 'Parking', 'TV', 'Air Conditioning', 'Water Heater'],
    host: {
      name: 'Sarah M.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      responseTime: 'within an hour',
      responseRate: '100%',
    },
    houseRules: ['No smoking', 'No parties', 'Quiet hours after 9 PM', 'No pets'],
    cancellation: 'Flexible - Full refund until 24 hours before check-in',
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
    instantBook: true,
  },
}

const BOOKING_FEE_RATE = 0.12
const CLEANING_FEE = 1500

export default function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = MOCK_PROPERTIES[id] || MOCK_PROPERTIES['1']
  
  const [currentImage, setCurrentImage] = useState(0)
  const [showGallery, setShowGallery] = useState(false)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [showGuestPicker, setShowGuestPicker] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [datePickerMode, setDatePickerMode] = useState('checkin')
  const [guestDetails, setGuestDetails] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [step, setStep] = useState('dates') // dates, details, payment
  const [loading, setLoading] = useState(false)
  
  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) : 0
  const subtotal = property.price * (nights || 1)
  const cleaningFee = nights > 3 ? CLEANING_FEE : 0
  const serviceFee = Math.round(subtotal * BOOKING_FEE_RATE)
  const total = subtotal + cleaningFee + serviceFee
  
  const openDatePicker = (mode) => {
    setDatePickerMode(mode)
    setShowDatePicker(true)
  }
  
  const selectDate = (date) => {
    if (datePickerMode === 'checkin') {
      setCheckIn(date)
      setDatePickerMode('checkout')
    } else {
      setCheckOut(date)
      setShowDatePicker(false)
    }
  }
  
  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 60; i++) {
      const d = new Date(today)
      d.setDate(today.getDate() + i)
      dates.push(d.toISOString().split('T')[0])
    }
    return dates
  }
  
  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      toast.error('Please select check-in and check-out dates')
      return
    }
    setStep('details')
  }
  
  const handleSubmitDetails = () => {
    if (!guestDetails.firstName || !guestDetails.lastName || !guestDetails.email || !guestDetails.phone) {
      toast.error('Please fill in all guest details')
      return
    }
    setStep('payment')
  }
  
  const handlePayment = async () => {
    setLoading(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    const bookingId = Math.random().toString(36).substring(7)
    navigate(`/bookings/${bookingId}`)
    toast.success('Booking confirmed! Check your WhatsApp for details.')
  }
  
  const amenityIcons = {
    'WiFi': Wifi,
    'Kitchen': Utensils,
    'Parking': Car,
    'Pool': Waves,
    'Air Conditioning': Flame,
  }
  
  return (
    <div className="min-h-screen bg-beige-light">
      {/* Image Gallery */}
      <div className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button onClick={() => navigate(-1)} className="mb-4 flex items-center space-x-2 text-charcoal hover:text-primary">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to search</span>
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
            <div className="md:col-span-2 md:row-span-2 relative cursor-pointer" onClick={() => setShowGallery(true)}>
              <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover hover:opacity-95 transition" />
            </div>
            {property.images.slice(1, 5).map((img, idx) => (
              <div key={idx} className="hidden md:block relative cursor-pointer" onClick={() => setShowGallery(true)}>
                <img src={img} alt={`${property.title} ${idx + 2}`} className="w-full h-full object-cover hover:opacity-95 transition" />
              </div>
            ))}
            <button 
              onClick={() => setShowGallery(true)}
              className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg font-medium shadow-lg hover:bg-neutral transition"
            >
              Show all photos
            </button>
          </div>
        </div>
      </div>
      
      {/* Property Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-charcoal">{property.title}</h1>
                  <p className="flex items-center space-x-2 text-gray-500 mt-2">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  <img src={property.host.image} alt={property.host.name} className="w-12 h-12 rounded-full" />
                  <div className="text-right">
                    <p className="font-semibold">Host: {property.host.name}</p>
                    <p className="text-xs text-gray-500">Superhost</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Info */}
            <div className="flex items-center space-x-6 py-4 border-y border-neutral">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>{property.guests} guests</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xl">🛏️</span>
                <span>{property.bedrooms} bedrooms</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🛁</span>
                <span>{property.bathrooms} baths</span>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 fill-current text-yellow-500" />
              <span className="font-semibold">{property.rating}</span>
              <span className="text-gray-500">({property.reviews} reviews)</span>
            </div>
            
            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold mb-4">About this place</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>
            
            {/* Amenities */}
            <div>
              <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map(amenity => {
                  const Icon = amenityIcons[amenity]
                  return (
                    <div key={amenity} className="flex items-center space-x-3">
                      {Icon && <Icon className="w-5 h-5 text-primary" />}
                      <span>{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* House Rules */}
            <div>
              <h2 className="text-xl font-semibold mb-4">House rules</h2>
              <ul className="space-y-2">
                {property.houseRules.map(rule => (
                  <li key={rule} className="flex items-center space-x-2">
                    <span>•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Policies */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Policies</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">Cancellation</p>
                    <p className="text-sm text-gray-500">{property.cancellation}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">Check-in</p>
                    <p className="text-sm text-gray-500">{property.checkIn}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">Check-out</p>
                    <p className="text-sm text-gray-500">{property.checkOut}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl shadow-xl p-6">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="text-2xl font-bold">KSh {property.price.toLocaleString()}</span>
                  <span className="text-gray-500"> / night</span>
                </div>
                {property.instantBook && (
                  <span className="bg-primary/20 text-primary text-sm px-3 py-1 rounded-full">Instant Book</span>
                )}
              </div>
              
              {step === 'dates' && (
                <>
                  {/* Date Selection */}
                  <div className="border-2 border-charcoal rounded-xl overflow-hidden mb-4">
                    <div className="flex">
                      <div className="flex-1 p-3 border-r border-charcoal cursor-pointer hover:bg-neutral/50" onClick={() => openDatePicker('checkin')}>
                        <p className="text-xs text-gray-500">CHECK-IN</p>
                        <p className="font-medium">{checkIn || 'Add date'}</p>
                      </div>
                      <div className="flex-1 p-3 cursor-pointer hover:bg-neutral/50" onClick={() => openDatePicker('checkout')}>
                        <p className="text-xs text-gray-500">CHECKOUT</p>
                        <p className="font-medium">{checkOut || 'Add date'}</p>
                      </div>
                    </div>
                    <div className="border-t border-charcoal p-3 cursor-pointer hover:bg-neutral/50" onClick={() => setShowGuestPicker(true)}>
                      <p className="text-xs text-gray-500">GUESTS</p>
                      <p className="font-medium">{guests} guest{guests > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  
                  {/* Date Picker Modal */}
                  {showDatePicker && (
                    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-slide-up">
                        <h3 className="text-lg font-semibold mb-4">
                          Select {datePickerMode === 'checkin' ? 'check-in' : 'check-out'} date
                        </h3>
                        <div className="grid grid-cols-5 gap-2 max-h-64 overflow-y-auto">
                          {getAvailableDates().map(date => (
                            <button
                              key={date}
                              onClick={() => selectDate(date)}
                              className={`p-2 rounded-lg text-sm transition ${
                                datePickerMode === 'checkin' && date === checkIn
                                  ? 'bg-primary text-white'
                                  : datePickerMode === 'checkout' && date === checkOut
                                  ? 'bg-accent text-white'
                                  : checkIn && new Date(date) <= new Date(checkIn)
                                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                  : 'hover:bg-primary/20'
                              }`}
                              disabled={checkIn && new Date(date) <= new Date(checkIn)}
                            >
                              {new Date(date).getDate()}
                            </button>
                          ))}
                        </div>
                        <button onClick={() => setShowDatePicker(false)} className="mt-4 w-full btn-secondary">
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* Guest Picker Modal */}
                  {showGuestPicker && (
                    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-slide-up">
                        <h3 className="text-lg font-semibold mb-4">Select guests</h3>
                        <div className="flex items-center justify-between mb-4">
                          <button
                            onClick={() => setGuests(Math.max(1, guests - 1))}
                            className="w-10 h-10 rounded-full bg-neutral hover:bg-primary/20 transition text-xl font-bold"
                          >
                            -
                          </button>
                          <span className="text-2xl font-bold">{guests}</span>
                          <button
                            onClick={() => setGuests(Math.min(property.guests, guests + 1))}
                            className="w-10 h-10 rounded-full bg-neutral hover:bg-primary/20 transition text-xl font-bold"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">Max {property.guests} guests</p>
                        <button onClick={() => setShowGuestPicker(false)} className="w-full btn-primary">
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <button 
                    onClick={handleReserve}
                    disabled={!checkIn || !checkOut}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {checkIn && checkOut ? 'Reserve' : 'Select dates'}
                  </button>
                </>
              )}
              
              {step === 'details' && (
                <div className="space-y-4">
                  <h3 className="font-semibold">Who's coming?</h3>
                  <input
                    type="text"
                    placeholder="First name"
                    value={guestDetails.firstName}
                    onChange={(e) => setGuestDetails({...guestDetails, firstName: e.target.value})}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    value={guestDetails.lastName}
                    onChange={(e) => setGuestDetails({...guestDetails, lastName: e.target.value})}
                    className="input-field"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={guestDetails.email}
                    onChange={(e) => setGuestDetails({...guestDetails, email: e.target.value})}
                    className="input-field"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (e.g., 2547...)"
                    value={guestDetails.phone}
                    onChange={(e) => setGuestDetails({...guestDetails, phone: e.target.value})}
                    className="input-field"
                  />
                  <button onClick={handleSubmitDetails} className="btn-primary w-full">
                    Continue to payment
                  </button>
                  <button onClick={() => setStep('dates')} className="text-sm text-gray-500 w-full text-center">
                    Back
                  </button>
                </div>
              )}
              
              {step === 'payment' && (
                <div className="space-y-4">
                  <h3 className="font-semibold">Price details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>KSh {property.price.toLocaleString()} x {nights} night{nights > 1 ? 's' : ''}</span>
                      <span>KSh {subtotal.toLocaleString()}</span>
                    </div>
                    {cleaningFee > 0 && (
                      <div className="flex justify-between">
                        <span>Cleaning fee</span>
                        <span>KSh {cleaningFee.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Service fee</span>
                      <span>KSh {serviceFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-neutral">
                      <span>Total</span>
                      <span>KSh {total.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <button onClick={handlePayment} disabled={loading} className="btn-accent w-full flex items-center justify-center space-x-2">
                      {loading ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5" />
                          <span>Pay with M-Pesa</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-gray-500 text-center">You'll receive an M-Pesa prompt on your phone</p>
                  </div>
                  
                  <a 
                    href={`https://wa.me/254701829620?text=I want to book ${property.title} for ${nights} nights`}
                    className="block w-full bg-[#25D366] text-white text-center py-3 rounded-xl font-medium hover:bg-[#20BD5A] transition"
                  >
                    Chat on WhatsApp
                  </a>
                  
                  <button onClick={() => setStep('details')} className="text-sm text-gray-500 w-full text-center">
                    Back
                  </button>
                </div>
              )}
              
              {/* Contact Options */}
              <div className="mt-6 pt-6 border-t border-neutral">
                <p className="text-sm text-gray-500 mb-3">Have questions? Chat with us</p>
                <div className="flex space-x-2">
                  <a 
                    href={`https://wa.me/254701829620?text=I'm interested in ${property.title}`}
                    className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] transition"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">WhatsApp</span>
                  </a>
                  <a 
                    href="tel:0701829620"
                    className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg bg-primary hover:bg-primary-dark transition"
                  >
                    <Phone className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 bg-black">
          <button onClick={() => setShowGallery(false)} className="absolute top-4 right-4 text-white p-2">
            <X className="w-8 h-8" />
          </button>
          <div className="h-full flex items-center justify-center">
            <button onClick={() => setCurrentImage(Math.max(0, currentImage - 1))} className="absolute left-4 text-white p-2">
              <ChevronLeft className="w-8 h-8" />
            </button>
            <img src={property.images[currentImage]} alt={property.title} className="max-h-full max-w-full" />
            <button onClick={() => setCurrentImage(Math.min(property.images.length - 1, currentImage + 1))} className="absolute right-4 text-white p-2">
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function X({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}