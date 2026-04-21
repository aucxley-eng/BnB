// Mapbox configuration and helpers

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || 'pk.demo_token_replace_this'

export const searchLocations = async (query) => {
  if (!query || query.length < 2) return []
  
  try {
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?country=KE&types=address,poi,place,neighborhood,locality&access_token=${MAPBOX_TOKEN}`
    )
    
    const data = await response.json()
    return data.features || []
  } catch (error) {
    console.error('Mapbox search error:', error)
    return []
  }
}

export const reverseGeocode = async (longitude, latitude) => {
  try {
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${MAPBOX_TOKEN}`
    )
    
    const data = await response.json()
    return data.features?.[0] || null
  } catch (error) {
    console.error('Mapbox reverse geocode error:', error)
    return null
  }
}

export const getPlaceDetails = async (placeId) => {
  try {
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${placeId}.json?access_token=${MAPBOX_TOKEN}`
    )
    
    const data = await response.json()
    return data.features?.[0] || null
  } catch (error) {
    console.error('Mapbox place details error:', error)
    return null
  }
}

export const extractAddressComponents = (feature) => {
  const context = feature.context || []
  
  return {
    fullAddress: feature.place_name,
    street: feature.text,
    neighborhood: context.find(c => c.id.startsWith('neighborhood'))?.text || '',
    locality: context.find(c => c.id.startsWith('locality'))?.text || '',
    place: context.find(c => c.id.startsWith('place'))?.text || '',
    region: context.find(c => c.id.startsWith('region'))?.text || '',
    zip: context.find(c => c.id.startsWith('postcode'))?.text || '',
    country: context.find(c => c.id.startsWith('country'))?.text || 'Kenya',
    latitude: feature.center?.[1],
    longitude: feature.center?.[0]
  }
}

export const kenyaPlaces = [
  { name: 'Nairobi', type: 'city' },
  { name: 'Mombasa', type: 'city' },
  { name: 'Kisumu', type: 'city' },
  { name: 'Nakuru', type: 'city' },
  { name: 'Eldoret', type: 'city' },
  { name: 'Malindi', type: 'town' },
  { name: 'Naivasha', type: 'town' },
  { name: 'Diani Beach', type: 'beach' },
  { name: 'Watamu', type: 'beach' },
  { name: 'Lamu', type: 'town' },
  { name: 'Westlands', type: 'area', city: 'Nairobi' },
  { name: 'Kilimani', type: 'area', city: 'Nairobi' },
  { name: 'Karen', type: 'area', city: 'Nairobi' },
  { name: 'Runda', type: 'area', city: 'Nairobi' },
  { name: 'Gigiri', type: 'area', city: 'Nairobi' },
  { name: 'Kasarani', type: 'area', city: 'Nairobi' },
  { name: 'Upper Hill', type: 'area', city: 'Nairobi' },
  { name: 'CBD', type: 'area', city: 'Nairobi' }
]
