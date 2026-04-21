import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle, MapPin, MessageCircle, Phone, Download, Share2, Home } from 'lucide-react'

// Move the impure reference generator outside or use a stable way
const generateBookingReference = () => 'FNB-' + Math.random().toString(36).substring(2, 8).toUpperCase()

export default function BookingConfirmation() {
  const { id } = useParams()
  
  const reference = useMemo(() => generateBookingReference(), [])

  const booking = {
    id,
    reference,
    property: 'Cozy Lavington Apartment',
    location: 'Lavington, Nairobi',
    checkIn: 'April 22, 2026',
    checkOut: 'April 25, 2026',
    nights: 3,
    guests: 2,
    total: 30600,
  }
  
  return (
    <div className="min-h-screen bg-beige-light py-12">
      <div className="max-w-lg mx-auto px-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-charcoal">Booking Confirmed!</h1>
          <p className="text-gray-500 mt-2">Your reservation is confirmed. Get ready for your stay!</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center pb-4 border-b border-neutral">
            <div>
              <p className="text-sm text-gray-500">Confirmation #</p>
              <p className="font-semibold text-xl">{booking.reference}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Paid</p>
              <p className="font-semibold text-xl text-primary">KSh {booking.total.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="py-4 border-b border-neutral">
            <h3 className="font-semibold text-lg">{booking.property}</h3>
            <p className="flex items-center space-x-2 text-gray-500 mt-1">
              <MapPin className="w-4 h-4" />
              <span>{booking.location}</span>
            </p>
          </div>
          
          <div className="py-4 border-b border-neutral">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Check-in</p>
                <p className="font-medium">{booking.checkIn}</p>
                <p className="text-sm text-gray-500">From 2:00 PM</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Check-out</p>
                <p className="font-medium">{booking.checkOut}</p>
                <p className="text-sm text-gray-500">By 11:00 AM</p>
              </div>
            </div>
          </div>
          
          <div className="py-4">
            <p className="text-sm text-gray-500">Guests</p>
            <p className="font-medium">{booking.guests} guest{booking.guests > 1 ? 's' : ''}, {booking.nights} night{booking.nights > 1 ? 's' : ''}</p>
          </div>
        </div>
        
        <div className="bg-accent/10 rounded-2xl p-6 mb-6">
          <h3 className="font-semibold mb-3">What's next?</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <MessageCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
              <span>Check your WhatsApp for booking details and updates</span>
            </li>
            <li className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
              <span>Host will contact you before check-in</span>
            </li>
            <li className="flex items-start space-x-2">
              <Home className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
              <span>Enjoy your stay!</span>
            </li>
          </ul>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download Receipt</span>
          </button>
          <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
        
        <a 
          href={`https://wa.me/254701829620?text=My booking ${booking.reference}`}
          className="mt-4 block w-full bg-[#25D366] text-white text-center py-3 rounded-xl font-medium hover:bg-[#20BD5A] transition"
        >
          Chat with Host on WhatsApp
        </a>
        
        <Link to="/" className="block text-center text-primary hover:underline mt-6">
          Back to Home
        </Link>
      </div>
    </div>
  )
}