import { useMemo } from 'react'
import { Calculator, Info, Percent, Zap, Tag } from 'lucide-react'

const PriceBreakdown = ({ 
  property, 
  nights = 1,
  guestCount = 1,
  loyaltyTier = 'bronze',
  promoCode,
  showBreakdown = true,
  compact = false
}) => {
  const pricing = useMemo(() => {
    if (!property) return null

    const basePrice = property.price_per_night * nights
    const cleaningFee = property.cleaning_fee || 0
    const serviceFeeRate = (property.service_fee || 10) / 100
    const serviceFee = basePrice * serviceFeeRate
    
    let subtotal = basePrice + cleaningFee + serviceFee
    
    // Loyalty discount
    const discountRates = { platinum: 0.20, gold: 0.15, silver: 0.10, bronze: 0.05 }
    const loyaltyDiscount = subtotal * (discountRates[loyaltyTier] || 0)
    
    // After loyalty discount
    let afterDiscount = subtotal - loyaltyDiscount
    
    // Promo code discount
    let promoDiscount = 0
    if (promoCode?.valid) {
      if (promoCode.discount_type === 'percentage') {
        promoDiscount = afterDiscount * (promoCode.discount_value / 100)
      } else {
        promoDiscount = promoCode.discount_value
      }
      afterDiscount -= promoDiscount
    }
    
    // Taxes
    const vatRate = property.vat_rate || 0.16
    const cityTaxRate = property.city_tax_rate || 0.02
    
    const vatAmount = afterDiscount * vatRate
    const cityTax = afterDiscount * cityTaxRate
    
    const totalTax = vatAmount + cityTax
    
    const total = afterDiscount + totalTax
    
    // Damage deposit (hold - not charged)
    const damageDeposit = property.damage_deposit || 0
    
    const totalWithDeposit = total + damageDeposit
    
    return {
      basePrice,
      cleaningFee,
      serviceFee,
      subtotal,
      loyaltyDiscount,
      promoDiscount,
      afterDiscount,
      vatAmount,
      cityTax,
      totalTax,
      total,
      damageDeposit,
      totalWithDeposit,
      savings: basePrice - afterDiscount
    }
  }, [property, nights, loyaltyTier, promoCode])

  if (!property || !pricing) return null

  const originalTotal = pricing.subtotal + pricing.totalTax

  if (compact) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {property.currency || 'KES'} {pricing.total.toLocaleString()}
            </span>
            {pricing.savings > 0 && (
              <span className="ml-2 text-sm text-gray-500 line-through">
                {property.currency || 'KES'} {originalTotal.toLocaleString()}
              </span>
            )}
          </div>
          <span className="text-sm text-gray-500">
            {nights} {nights === 1 ? 'night' : 'nights'}
          </span>
        </div>
        {pricing.savings > 0 && (
          <div className="flex items-center gap-1 mt-1 text-green-600 text-sm font-medium">
            <Zap className="w-4 h-4" />
            You save {property.currency || 'KES'} {pricing.savings.toLocaleString()}!
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header with original vs current */}
      <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">
                {property.currency || 'KES'} {pricing.total.toLocaleString()}
              </span>
              {loyaltyTier !== 'bronze' && (
                <span className="px-2 py-0.5 bg-yellow-500 text-yellow-900 text-xs font-bold rounded-full">
                  {discountLabels[loyaltyTier]}
                </span>
              )}
            </div>
            {pricing.savings > 0 && (
              <div className="flex items-center gap-1 text-green-200 text-sm mt-1">
                <Zap className="w-4 h-4" />
                You save {property.currency || 'KES'} {pricing.savings.toLocaleString()} with discounts
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="text-blue-200 text-sm">per {nights} {nights === 1 ? 'night' : 'nights'}</div>
            {pricing.savings > 0 && (
              <div className="line-through text-blue-300 text-sm">
                {property.currency || 'KES'} {originalTotal.toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      {showBreakdown && (
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              {property.currency || 'KES'} {property.price_per_night.toLocaleString()} x {nights} nights
            </span>
            <span className="font-medium">{property.currency || 'KES'} {pricing.basePrice.toLocaleString()}</span>
          </div>

          {pricing.cleaningFee > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Cleaning fee</span>
              <span>{property.currency || 'KES'} {pricing.cleaningFee.toLocaleString()}</span>
            </div>
          )}

          {pricing.serviceFee > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 flex items-center gap-1">
                Service fee
                <span className="text-gray-400 text-xs">(10%)</span>
              </span>
              <span>{property.currency || 'KES'} {pricing.serviceFee.toLocaleString()}</span>
            </div>
          )}

          {pricing.loyaltyDiscount > 0 && (
            <div className="flex items-center justify-between text-sm text-green-600">
              <span className="flex items-center gap-1">
                <Percent className="w-4 h-4" />
                {discountLabels[loyaltyTier]} Discount ({[discountRates][loyaltyTier] * 100}%)
              </span>
              <span>-{property.currency || 'KES'} {pricing.loyaltyDiscount.toLocaleString()}</span>
            </div>
          )}

          {pricing.promoDiscount > 0 && (
            <div className="flex items-center justify-between text-sm text-green-600">
              <span className="flex items-center gap-1">
                <Tag className="w-4 h-4" />
                Promo Discount
              </span>
              <span>-{property.currency || 'KES'} {pricing.promoDiscount.toLocaleString()}</span>
            </div>
          )}

          {pricing.subtotal !== pricing.afterDiscount && (
            <>
              <hr className="border-gray-200" />
              <div className="flex items-center justify-between font-medium">
                <span>Subtotal</span>
                <span>{property.currency || 'KES'} {pricing.afterDiscount.toLocaleString()}</span>
              </div>
            </>
          )}

          {pricing.vatAmount > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 flex items-center gap-1">
                VAT (16%)
                <span className="group relative">
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                </span>
              </span>
              <span>{property.currency || 'KES'} {pricing.vatAmount.toLocaleString()}</span>
            </div>
          )}

          {pricing.cityTax > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 flex items-center gap-1">
                City Tax (2%)
                <Info className="w-4 h-4 text-gray-400" />
              </span>
              <span>{property.currency || 'KES'} {pricing.cityTax.toLocaleString()}</span>
            </div>
          )}

          <hr className="border-gray-200" />

          <div className="flex items-center justify-between font-bold text-lg">
            <span>Total</span>
            <span>{property.currency || 'KES'} {pricing.total.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Damage Deposit Notice */}
      {pricing.damageDeposit > 0 && (
        <div className="px-4 py-3 bg-yellow-50 border-t border-yellow-200">
          <div className="flex items-center gap-2 text-sm text-yellow-800">
            <Info className="w-4 h-4 flex-shrink-0" />
            <span>
              Damage deposit: <span className="font-semibold">{property.currency || 'KES'} {pricing.damageDeposit.toLocaleString()}</span>
              <span className="text-yellow-600"> (refundable)</span>
            </span>
          </div>
        </div>
      )}

      {/* Free Cancellation Notice */}
      <div className="px-4 py-3 bg-green-50 border-t border-green-200">
        <div className="flex items-center gap-2 text-sm text-green-800">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Free cancellation up to 24 hours before check-in</span>
        </div>
      </div>
    </div>
  )
}

const discountRates = { platinum: 0.20, gold: 0.15, silver: 0.10, bronze: 0.05 }
const discountLabels = { platinum: 'Platinum', gold: 'Gold', silver: 'Silver', bronze: 'Bronze' }

export default PriceBreakdown