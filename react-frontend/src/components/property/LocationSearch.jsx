import { useState, useEffect, useRef, useCallback } from 'react'
import { MapPin, Search, Loader2, X, MapPinned } from 'lucide-react'
import { searchLocations, extractAddressComponents } from '../../lib/mapbox'

const LocationSearch = ({ 
  value, 
  onChange, 
  onSelect,
  placeholder = 'Search for a location...',
  label = 'Location',
  required = true
}) => {
  const [query, setQuery] = useState(value || '')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState(null)
  const wrapperRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const searchTimer = setTimeout(async () => {
      if (query.length >= 2 && !selectedPlace) {
        setLoading(true)
        const data = await searchLocations(query)
        setResults(data)
        setLoading(false)
        setShowResults(true)
      }
    }, 300)

    return () => clearTimeout(searchTimer)
  }, [query, selectedPlace])

  const handleSelect = (place) => {
    const address = extractAddressComponents(place)
    setSelectedPlace(place)
    setQuery(place.place_name)
    setShowResults(false)
    setResults([])
    
    onChange?.(place.place_name)
    onSelect?.({
      ...address,
      placeId: place.id,
      coordinates: {
        lat: address.latitude,
        lng: address.longitude
      }
    })
  }

  const handleClear = () => {
    setQuery('')
    setSelectedPlace(null)
    setResults([])
    onChange?.('')
    onSelect?.(null)
    inputRef.current?.focus()
  }

  return (
    <div className="relative" ref={wrapperRef}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-400">
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : selectedPlace ? (
            <MapPinned className="w-5 h-5 text-green-500" />
          ) : (
            <MapPin className="w-5 h-5" />
          )}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelectedPlace(null)
          }}
          onFocus={() => results.length > 0 && setShowResults(true)}
          placeholder={placeholder}
          className={`w-full pl-10 pr-10 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${
            selectedPlace 
              ? 'border-green-300 bg-green-50' 
              : 'border-gray-300 focus:border-blue-500'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto">
          {results.map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => handleSelect(place)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-0 flex items-start gap-3"
            >
              <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">{place.text}</p>
                <p className="text-sm text-gray-500 line-clamp-2">{place.place_name}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedPlace && (
        <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 text-green-700 text-sm">
            <MapPinned className="w-4 h-4" />
            <span>Location verified</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default LocationSearch