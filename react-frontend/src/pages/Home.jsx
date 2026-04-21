import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Wifi, Car, Utensils, Waves, Flame, Filter, X } from 'lucide-react'

const NAIROBI_SUBURBS = [
  'Lavington', 'Kiambu Road', 'Ruaka', 'Ngong Road', 'Kilimani', 
  'Karen', 'Runda', 'Westlands', 'Kileleshwa', 'Muthaiga', 'Eastleigh'
]

const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🏠' },
  { id: 'beachfront', name: 'Beachfront', icon: '🏖️' },
  { id: 'cabins', name: 'Cabins', icon: '🏔️' },
  { id: 'trending', name: 'Trending', icon: '🔥' },
  { id: 'lakefront', name: 'Lakefront', icon: '🌊' },
  { id: 'pools', name: 'Amazing Pools', icon: '🏊' },
  { id: 'countryside', name: 'Countryside', icon: '🌾' },
  { id: 'modern', name: 'Modern', icon: '🏢' },
]

const MOCK_PROPERTIES = [
  {
    id: '1',
    title: 'Cozy Lavington Apartment',
    subtitle: 'Lavington, Nairobi',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    price: 8500,
    monthly: 180000,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    rating: 4.9,
    reviews: 127,
    amenities: ['WiFi', 'Kitchen', 'Parking', 'TV'],
    superhost: true,
    guestFavorite: true,
    instantBook: true,
    category: 'modern'
  },
  {
    id: '2',
    title: 'Modern Kilimani Loft',
    subtitle: 'Kilimani, Nairobi',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    price: 6500,
    monthly: 140000,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    rating: 4.7,
    reviews: 89,
    amenities: ['WiFi', 'Kitchen', 'TV', 'Air Conditioning'],
    superhost: true,
    guestFavorite: false,
    instantBook: false,
    category: 'modern'
  },
  {
    id: '3',
    title: 'Luxurious Runda Villa',
    subtitle: 'Runda, Nairobi',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    price: 25000,
    monthly: 450000,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    rating: 5.0,
    reviews: 64,
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Parking', 'Air Conditioning'],
    superhost: true,
    guestFavorite: true,
    instantBook: true,
    category: 'pools'
  },
  {
    id: '4',
    title: 'Karen Garden Cottage',
    subtitle: 'Karen, Nairobi',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&h=600&fit=crop',
    price: 12000,
    monthly: 250000,
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    rating: 4.8,
    reviews: 156,
    amenities: ['WiFi', 'Kitchen', 'Parking', 'Garden'],
    superhost: false,
    guestFavorite: true,
    instantBook: true,
    category: 'countryside'
  },
  {
    id: '5',
    title: 'Westlands Executive Suite',
    subtitle: 'Westlands, Nairobi',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    price: 9500,
    monthly: 200000,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    rating: 4.6,
    reviews: 203,
    amenities: ['WiFi', 'Kitchen', 'Gym', 'Parking'],
    superhost: true,
    guestFavorite: false,
    instantBook: true,
    category: 'modern'
  },
  {
    id: '6',
    title: 'Diani Beachfront Villa',
    subtitle: 'Diani Beach, Mombasa',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    price: 45000,
    monthly: 800000,
    bedrooms: 3,
    bathrooms: 3,
    guests: 6,
    rating: 4.9,
    reviews: 78,
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Beach Access', 'Air Conditioning'],
    superhost: true,
    guestFavorite: true,
    instantBook: true,
    category: 'beachfront'
  },
  {
    id: '7',
    title: 'Naivasha Lakeside Cabin',
    subtitle: 'Lake Naivasha, Nakuru',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop',
    price: 15000,
    monthly: 280000,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    rating: 4.8,
    reviews: 92,
    amenities: ['WiFi', 'Kitchen', 'Lake View', 'Parking', 'Fireplace'],
    superhost: false,
    guestFavorite: true,
    instantBook: false,
    category: 'lakefront'
  },
  {
    id: '8',
    title: 'Ruaka Studio Apartment',
    subtitle: 'Ruaka, Nairobi',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop',
    price: 3500,
    monthly: 75000,
    bedrooms: 0,
    bathrooms: 1,
    guests: 2,
    rating: 4.5,
    reviews: 34,
    amenities: ['WiFi', 'Kitchen', 'Parking'],
    superhost: false,
    guestFavorite: false,
    instantBook: true,
    category: 'modern'
  },
]

const AMENITIES = [
  { id: 'wifi', name: 'WiFi', icon: Wifi },
  { id: 'parking', name: 'Parking', icon: Car },
  { id: 'kitchen', name: 'Kitchen', icon: Utensils },
  { id: 'pool', name: 'Pool', icon: Waves },
  { id: 'ac', name: 'Air Conditioning', icon: Flame },
]

function AmenityIcon({ amenity }) {
  const iconMap = {
    'WiFi': Wifi,
    'Kitchen': Utensils,
    'Parking': Car,
    'Pool': Waves,
    'Air Conditioning': Flame,
  }
  const Icon = iconMap[amenity]
  if (!Icon) return null
  return <Icon className="w-4 h-4" />
}

function PropertyCard({ property, index }) {
  return (
    <div className="group animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
      <Link to={`/property/${property.id}`} className="block">
        <div className="card">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img 
              src={property.image} 
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <button 
              className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition backdrop-blur-sm z-10"
              onClick={(e) => { e.preventDefault(); }}
            >
              <HeartIcon className="w-5 h-5 text-charcoal" />
            </button>
            {property.guestFavorite && (
              <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 rounded-md text-xs font-medium backdrop-blur-sm">
                Guest Favorite
              </div>
            )}
            {property.instantBook && (
              <div className="absolute bottom-3 left-3 px-2 py-1 bg-primary text-white text-xs font-medium rounded-md">
                Instant Book
              </div>
            )}
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <Link to={`/property/${property.id}`} className="font-semibold text-charcoal hover:text-primary transition">
              {property.title}
            </Link>
            <p className="text-sm text-gray-500">{property.subtitle}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-current text-yellow-500" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-gray-400">({property.reviews})</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 text-sm text-gray-500 mb-3">
          <span>{property.bedrooms} bed</span>
          <span>•</span>
          <span>{property.bathrooms} bath</span>
          <span>•</span>
          <span>{property.guests} guests</span>
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          {property.amenities.slice(0, 3).map((amenity) => (
            <div key={amenity} className="flex items-center space-x-1 text-xs text-gray-400">
              <AmenityIcon amenity={amenity} />
              <span>{amenity}</span>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <span className="text-xl font-bold text-charcoal">KSh {property.price.toLocaleString()}</span>
            <span className="text-gray-500"> / night</span>
          </div>
          <div className="flex space-x-2">
            <a 
              href={`https://wa.me/254701829620?text=I'm interested in ${property.title}`}
              className="p-2 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] transition"
            >
              <MessageCircle className="w-4 h-4 text-white" />
            </a>
            <a 
              href={`tel:0701829620`}
              className="p-2 rounded-lg bg-primary hover:bg-primary-dark transition"
            >
              <PhoneIcon className="w-4 h-4 text-white" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function HeartIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  )
}

function MessageCircle({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function PhoneIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSuburb, setSelectedSuburb] = useState('')
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [selectedBedrooms, setSelectedBedrooms] = useState('')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  
  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter(property => {
      if (selectedCategory !== 'all' && property.category !== selectedCategory) {
        return false
      }
      if (searchQuery && !property.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !property.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (selectedSuburb && !property.subtitle.toLowerCase().includes(selectedSuburb.toLowerCase())) {
        return false
      }
      if (property.price < priceRange[0] || property.price > priceRange[1]) {
        return false
      }
      if (selectedBedrooms) {
        if (selectedBedrooms === '4+' && property.bedrooms < 4) return false
        if (parseInt(selectedBedrooms) !== property.bedrooms) return false
      }
      if (selectedAmenities.length > 0) {
        for (const amenity of selectedAmenities) {
          if (!property.amenities.includes(amenity)) return false
        }
      }
      return true
    })
  }, [selectedCategory, searchQuery, selectedSuburb, priceRange, selectedBedrooms, selectedAmenities])
  
  const toggleAmenity = (amenity) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }
  
  const clearFilters = () => {
    setSearchQuery('')
    setSelectedSuburb('')
    setPriceRange([0, 50000])
    setSelectedBedrooms('')
    setSelectedAmenities([])
    setSelectedCategory('all')
  }
  
  const hasActiveFilters = searchQuery || selectedSuburb || priceRange[0] > 0 || priceRange[1] < 50000 || selectedBedrooms || selectedAmenities.length > 0 || selectedCategory !== 'all'
  
  return (
    <div className="min-h-screen bg-beige-light">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/20 via-secondary to-accent/10 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Find Your Perfect <span className="text-primary">Stay</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover unique accommodations across Kenya. From city apartments to beachfront villas.
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="bg-white rounded-full shadow-xl p-2 max-w-4xl mx-auto flex flex-col md:flex-row items-center">
            <div className="flex-1 w-full md:w-auto px-4 py-2">
              <label className="text-xs text-gray-500 font-medium">Where</label>
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm outline-none"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-gray-200"></div>
            <div className="flex-1 w-full md:w-auto px-4 py-2">
              <label className="text-xs text-gray-500 font-medium">Check in</label>
              <input
                type="text"
                placeholder="Add dates"
                className="w-full text-sm outline-none"
                onClick={() => {}}
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-gray-200"></div>
            <div className="flex-1 w-full md:w-auto px-4 py-2">
              <label className="text-xs text-gray-500 font-medium">Check out</label>
              <input
                type="text"
                placeholder="Add dates"
                className="w-full text-sm outline-none"
                onClick={() => {}}
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-gray-200"></div>
            <div className="flex-1 w-full md:w-auto px-4 py-2">
              <label className="text-xs text-gray-500 font-medium">Guests</label>
              <input
                type="text"
                placeholder="Add guests"
                className="w-full text-sm outline-none"
                onClick={() => {}}
              />
            </div>
            <button className="btn-primary rounded-full p-3 m-1">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Category Pills */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all
                  ${selectedCategory === category.id 
                    ? 'bg-charcoal text-white' 
                    : 'bg-neutral hover:bg-primary/20 hover:text-primary'
                  }
                `}
              >
                <span>{category.icon}</span>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
            <button 
              onClick={() => setShowFilters(true)}
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-neutral hover:bg-primary/20 hover:text-primary transition-all"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
              {hasActiveFilters && <span className="w-2 h-2 bg-accent rounded-full" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            <strong>{filteredProperties.length}</strong> properties found
            {hasActiveFilters && (
              <button onClick={clearFilters} className="ml-2 text-accent hover:underline">
                Clear filters
              </button>
            )}
          </p>
        </div>
        
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-charcoal mb-2">No properties found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear all filters
            </button>
          </div>
        )}
      </div>
      
      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowFilters(false)}></div>
          <div className="relative min-h-screen flex items-end sm:items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="sticky top-0 bg-white p-4 border-b border-neutral flex justify-between items-center">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-neutral rounded-full transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Suburb */}
                <div>
                  <label className="block text-sm font-medium mb-3">Location</label>
                  <select
                    value={selectedSuburb}
                    onChange={(e) => setSelectedSuburb(e.target.value)}
                    className="input-field"
                  >
                    <option value="">All locations</option>
                    {NAIROBI_SUBURBS.map(suburb => (
                      <option key={suburb} value={suburb}>{suburb}</option>
                    ))}
                  </select>
                </div>
                
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Price range: KSh {priceRange[0].toLocaleString()} - KSh {priceRange[1].toLocaleString()}
                  </label>
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        className="input-field"
                        placeholder="Min"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 50000])}
                        className="input-field"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>KSh 0</span>
                    <span>KSh 50,000+</span>
                  </div>
                </div>
                
                {/* Bedrooms */}
                <div>
                  <label className="block text-sm font-medium mb-3">Bedrooms</label>
                  <div className="flex flex-wrap gap-2">
                    {['', '0', '1', '2', '3', '4+'].map(num => (
                      <button
                        key={num}
                        onClick={() => setSelectedBedrooms(num)}
                        className={`px-4 py-2 rounded-full border-2 transition-all ${
                          selectedBedrooms === num
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-neutral hover:border-primary/50'
                        }`}
                      >
                        {num === '' ? 'Any' : num === '0' ? 'Studio' : num}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Amenities */}
                <div>
                  <label className="block text-sm font-medium mb-3">Amenities</label>
                  <div className="flex flex-wrap gap-2">
                    {AMENITIES.map(amenity => {
                      const Icon = amenity.icon
                      return (
                        <button
                          key={amenity.id}
                          onClick={() => toggleAmenity(amenity.name)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all ${
                            selectedAmenities.includes(amenity.name)
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-neutral hover:border-primary/50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{amenity.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
              
              <div className="sticky bottom-0 bg-white p-4 border-t border-neutral flex justify-between">
                <button onClick={clearFilters} className="text-accent hover:underline">
                  Clear all
                </button>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="btn-primary"
                >
                  Show {filteredProperties.length} results
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}