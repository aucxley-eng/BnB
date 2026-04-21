import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'sonner'
import { Check, ChevronRight, ChevronLeft, Upload, Home, List, DollarSign, User, Calendar, Star, Shield, Camera, Phone, Mail, MessageCircle } from 'lucide-react'

const NAIROBI_SUBURBS = [
  'Lavington', 'Kiambu Road', 'Ruaka', 'Ngong Road', 'Kilimani', 
  'Karen', 'Runda', 'Westlands', 'Kileleshwa', 'Muthaiga', 'Eastleigh', 'Other'
]

const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment', icon: '🏢' },
  { value: 'house', label: 'House', icon: '🏠' },
  { value: 'villa', label: 'Villa', icon: '🏡' },
  { value: 'studio', label: 'Studio', icon: '🏠' },
  { value: 'bungalow', label: 'Bungalow', icon: '🏖️' },
  { value: 'cottage', label: 'Cottage', icon: '🌲' },
]

const AMENITIES_LIST = [
  { id: 'wifi', name: 'WiFi', icon: '📶' },
  { id: 'parking', name: 'Parking', icon: '🚗' },
  { id: 'kitchen', name: 'Kitchen', icon: '🍳' },
  { id: 'ac', name: 'Air Conditioning', icon: '❄️' },
  { id: 'hot_water', name: 'Hot Water', icon: '🚿' },
  { id: 'tv', name: 'TV', icon: '📺' },
  { id: 'washer', name: 'Washer', icon: '🧺' },
  { id: 'pool', name: 'Pool', icon: '🏊' },
  { id: 'gym', name: 'Gym', icon: '🏋️' },
  { id: 'garden', name: 'Garden', icon: '🌳' },
  { id: 'beach_access', name: 'Beach Access', icon: '🏖️' },
  { id: 'lake_view', name: 'Lake View', icon: '🌊' },
]

const STEPS = [
  { id: 1, title: 'Property Details', icon: Home },
  { id: 2, title: 'Amenities & Media', icon: List },
  { id: 3, title: 'Pricing', icon: DollarSign },
  { id: 4, title: 'Contact Info', icon: User },
]

function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {STEPS.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center transition-all
            ${currentStep >= step.id 
              ? 'bg-primary text-white' 
              : 'bg-neutral text-gray-400'}
          `}>
            {currentStep > step.id ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
          </div>
          {index < STEPS.length - 1 && (
            <div className={`w-12 md:w-20 h-1 mx-2 ${currentStep > step.id ? 'bg-primary' : 'bg-neutral'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

function Step1({ control, errors, register }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-charcoal mb-2">Tell us about your property</h2>
        <p className="text-gray-500">Start with the basics</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Property Name *</label>
          <input
            {...register('title', { required: 'Property name is required' })}
            placeholder="e.g., Cozy Downtown Apartment"
            className="input-field"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Suburb *</label>
          <Controller
            name="suburb"
            control={control}
            rules={{ required: 'Suburb is required' }}
            render={({ field }) => (
              <select {...field} className="input-field">
                <option value="">Select suburb</option>
                {NAIROBI_SUBURBS.map(suburb => (
                  <option key={suburb} value={suburb}>{suburb}</option>
                ))}
              </select>
            )}
          />
          {errors.suburb && <p className="text-red-500 text-sm mt-1">{errors.suburb.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Full Address *</label>
          <textarea
            {...register('address', { required: 'Address is required' })}
            placeholder="Street address, apartment number, etc."
            rows={2}
            className="input-field"
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Property Type *</label>
          <Controller
            name="propertyType"
            control={control}
            rules={{ required: 'Property type is required' }}
            render={({ field }) => (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {PROPERTY_TYPES.map(type => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => field.onChange(type.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      field.value === type.value
                        ? 'border-primary bg-primary/10'
                        : 'border-neutral hover:border-primary/50'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{type.icon}</span>
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            )}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Bedrooms *</label>
            <Controller
              name="bedrooms"
              control={control}
              rules={{ required: 'Bedrooms is required' }}
              render={({ field }) => (
                <select {...field} className="input-field">
                  <option value="">Select</option>
                  {[0, 1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num === 0 ? 'Studio' : num}</option>
                  ))}
                </select>
              )}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Bathrooms *</label>
            <Controller
              name="bathrooms"
              control={control}
              rules={{ required: 'Bathrooms is required' }}
              render={({ field }) => (
                <select {...field} className="input-field">
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              )}
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Max Guests *</label>
          <Controller
            name="maxGuests"
            control={control}
            rules={{ required: 'Max guests is required' }}
            render={({ field }) => (
              <select {...field} className="input-field">
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(num => (
                  <option key={num} value={num}>{num} guests</option>
                ))}
              </select>
            )}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            {...register('description', { required: 'Description is required' })}
            placeholder="Describe your property, the space, and what makes it special..."
            rows={4}
            className="input-field"
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>
      </div>
    </div>
  )
}

function Step2({ control, register }) {
  const [selectedAmenities, setSelectedAmenities] = useState([])
  
  const toggleAmenity = (amenityId) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId) 
        ? prev.filter(a => a !== amenityId)
        : [...prev, amenityId]
    )
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-charcoal mb-2">Amenities & Media</h2>
        <p className="text-gray-500">What does your property offer?</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-3">Select Amenities</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {AMENITIES_LIST.map(amenity => (
            <button
              key={amenity.id}
              type="button"
              onClick={() => toggleAmenity(amenity.id)}
              className={`p-4 rounded-xl border-2 transition-all flex items-center space-x-3 ${
                selectedAmenities.includes(amenity.id)
                  ? 'border-primary bg-primary/10'
                  : 'border-neutral hover:border-primary/50'
              }`}
            >
              <span className="text-xl">{amenity.icon}</span>
              <span className="text-sm font-medium">{amenity.name}</span>
              {selectedAmenities.includes(amenity.id) && <Check className="w-4 h-4 text-primary ml-auto" />}
            </button>
          ))}
        </div>
        <input type="hidden" {...register('amenities')} value={selectedAmenities.join(',')} />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-3">Property Photos</label>
        <div className="border-2 border-dashed border-neutral rounded-xl p-8 text-center hover:border-primary/50 transition cursor-pointer">
          <Camera className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="font-medium text-charcoal">Drag and drop photos here</p>
          <p className="text-sm text-gray-500 mt-1">or click to browse</p>
          <input type="file" multiple accept="image/*" className="hidden" />
        </div>
        <p className="text-xs text-gray-500 mt-2">Upload at least 5 photos. First photo will be the cover.</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Airbnb Listing Link (Optional)</label>
        <input
          {...register('airbnbLink')}
          placeholder="https://airbnb.com/rooms/..."
          className="input-field"
        />
        <p className="text-xs text-gray-500 mt-1">If you have an existing Airbnb listing, we can sync your photos and details.</p>
      </div>
    </div>
  )
}

function Step3({ register }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-charcoal mb-2">Set Your Price</h2>
        <p className="text-gray-500">How much do you want to charge?</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Nightly Rate (KSh) *</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">KSh</span>
          <input
            type="number"
            {...register('nightlyRate', { required: 'Nightly rate is required' })}
            placeholder="0"
            className="input-field pl-16"
          />
        </div>
        <div className="flex space-x-3 mt-2">
          <div className="bg-secondary px-3 py-1 rounded-lg text-sm">
            Budget: 2,500-5,000
          </div>
          <div className="bg-secondary px-3 py-1 rounded-lg text-sm">
            Mid-range: 5,000-15,000
          </div>
          <div className="bg-secondary px-3 py-1 rounded-lg text-sm">
            Premium: 15,000+
          </div>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Monthly Rate (KSh) - Optional</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">KSh</span>
          <input
            type="number"
            {...register('monthlyRate')}
            placeholder="0"
            className="input-field pl-16"
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">Offer a discount for monthly bookings (typically 20-30% off)</p>
      </div>
      
      <div className="bg-secondary rounded-xl p-6">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Star className="w-5 h-5 text-primary" />
          <span>Why List with FindBnB?</span>
        </h3>
        <ul className="space-y-3">
          <li className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">24/7 Host Support - We're always here to help</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">Smart Calendar Management - Auto-sync with other platforms</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">Professional Photography - Free photo shoot for qualified hosts</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">Marketing & Promotion - Reach thousands of potential guests</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">Secure Payments - M-Pesa and card payments</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

function Step4({ register, errors }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-charcoal mb-2">Contact Information</h2>
        <p className="text-gray-500">How can guests reach you?</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name *</label>
          <input
            {...register('hostName', { required: 'Name is required' })}
            placeholder="Your full name"
            className="input-field"
          />
          {errors.hostName && <p className="text-red-500 text-sm mt-1">{errors.hostName.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Email *</label>
          <input
            type="email"
            {...register('hostEmail', { required: 'Email is required' })}
            placeholder="your@email.com"
            className="input-field"
          />
          {errors.hostEmail && <p className="text-red-500 text-sm mt-1">{errors.hostEmail.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Phone Number *</label>
          <input
            type="tel"
            {...register('hostPhone', { required: 'Phone is required' })}
            placeholder="2547..."
            className="input-field"
          />
          {errors.hostPhone && <p className="text-red-500 text-sm mt-1">{errors.hostPhone.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">WhatsApp Number</label>
          <input
            type="tel"
            {...register('hostWhatsapp')}
            placeholder="2547... (same as phone if same)"
            className="input-field"
          />
        </div>
      </div>
      
      <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-primary" />
          <span>What happens next?</span>
        </h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm flex-shrink-0">1</div>
            <div>
              <p className="font-medium">Within 24 hours</p>
              <p className="text-sm text-gray-500">We'll review your application</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm flex-shrink-0">2</div>
            <div>
              <p className="font-medium">Property Visit</p>
              <p className="text-sm text-gray-500">Our team visits to verify details</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm flex-shrink-0">3</div>
            <div>
              <p className="font-medium">Professional Photos</p>
              <p className="text-sm text-gray-500">We take stunning photos of your property</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm flex-shrink-0">4</div>
            <div>
              <p className="font-medium">Go Live!</p>
              <p className="text-sm text-gray-500">Your listing goes live and you start receiving bookings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AddProperty() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  
  const { control, register, handleSubmit, formState: { errors } } = useForm({
    mode: 'onChange',
    defaultValues: {
      title: '',
      suburb: '',
      address: '',
      propertyType: '',
      bedrooms: '',
      bathrooms: '',
      maxGuests: '',
      description: '',
      amenities: [],
      nightlyRate: '',
      monthlyRate: '',
      airbnbLink: '',
      hostName: '',
      hostEmail: '',
      hostPhone: '',
      hostWhatsapp: '',
    }
  })
  
  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }
  
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }
  
  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Application submitted successfully! We\'ll be in touch soon.')
      navigate('/')
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-beige-light py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-charcoal">Become a FindBnB Host</h1>
          <p className="text-gray-500 mt-2">Share your space and earn extra income</p>
        </div>
        
        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} />
        
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            {currentStep === 1 && <Step1 control={control} errors={errors} register={register} />}
            {currentStep === 2 && <Step2 control={control} register={register} />}
            {currentStep === 3 && <Step3 register={register} />}
            {currentStep === 4 && <Step4 register={register} errors={errors} />}
            
            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-neutral">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center space-x-2 text-gray-500 hover:text-charcoal"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
              ) : (
                <div></div>
              )}
              
              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-accent flex items-center space-x-2"
                >
                  {loading ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Check className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>
        
        {/* Support */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Questions? <a href="https://wa.me/254701829620" className="text-primary hover:underline">Chat with us</a> or call <a href="tel:0701829620" className="text-primary hover:underline">0701829620</a>
          </p>
        </div>
      </div>
    </div>
  )
}