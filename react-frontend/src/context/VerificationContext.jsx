import { useContext, useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { VerificationContext, formatKenyaPhone, generateOTP } from './VerificationContextInstance'

// eslint-disable-next-line react-refresh/only-export-components
export const useVerification = () => useContext(VerificationContext)

export const VerificationProvider = ({ children, user }) => {
  const [verification, setVerification] = useState({
    level: 1,
    phoneVerified: false,
    addressVerified: false,
    idVerified: false,
    phoneNumber: null,
    loading: true
  })

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const logSecurityAction = useCallback(async (action, metadata = {}) => {
    if (!user?.id) return

    try {
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action,
        metadata: { ...metadata, timestamp: new Date().toISOString() }
      })
    } catch (error) {
      console.error('Error logging security action:', error)
    }
  }, [user?.id])

  const fetchVerification = useCallback(async (userId) => {
    if (!userId) {
      setVerification(prev => ({ ...prev, loading: false }))
      return
    }

    try {
      const { data } = await supabase
        .from('identity_verifications')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (data) {
        setVerification({
          level: data.verification_level || 1,
          phoneVerified: data.phone_verified || false,
          addressVerified: data.address_verified || false,
          idVerified: data.id_verified || false,
          phoneNumber: data.phone_number,
          loading: false
        })
      } else {
        setVerification(prev => ({ ...prev, loading: false }))
      }
    } catch (error) {
      console.error('Error fetching verification:', error)
      setVerification(prev => ({ ...prev, loading: false }))
    }
  }, [])

  useEffect(() => {
    if (user?.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchVerification(user.id)
    } else {
      setVerification(prev => ({ ...prev, loading: false }))
    }
  }, [user?.id, fetchVerification])

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const sendPhoneOTP = useCallback(async (phoneNumber) => {
    try {
      const formattedPhone = formatKenyaPhone(phoneNumber)
      const otp = generateOTP()
      
      const { error } = await supabase
        .from('identity_verifications')
        .upsert({
          user_id: user?.id,
          phone_number: formattedPhone,
          phone_otp: otp,
          phone_otp_expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
          verification_level: 1,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' })
        .select()
        .single()

      if (error) throw error

      await logSecurityAction('phone_otp_sent', { phone: formattedPhone })

      return { success: true, phone: formattedPhone }
    } catch (error) {
      console.error('Error sending OTP:', error)
      return { success: false, error: error.message }
    }
  }, [user?.id, logSecurityAction])

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const verifyPhoneOTP = useCallback(async (otp) => {
    try {
      const { data, error } = await supabase
        .from('identity_verifications')
        .select('*')
        .eq('user_id', user?.id)
        .single()

      if (error || !data) throw new Error('No verification found')

      if (new Date(data.phone_otp_expires_at) < new Date()) {
        throw new Error('OTP expired. Please request a new code.')
      }

      if (data.phone_otp !== otp) {
        await logSecurityAction('phone_otp_failed', { attempts: 1 })
        throw new Error('Invalid OTP. Please check and try again.')
      }

      await supabase
        .from('identity_verifications')
        .update({
          phone_verified: true,
          phone_verified_at: new Date().toISOString(),
          verification_level: 2,
          phone_otp: null,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user?.id)

      await supabase
        .from('profiles')
        .update({ phone_verified: true, verification_level: 2 })
        .eq('id', user?.id)

      await logSecurityAction('phone_verified', {})

      setVerification(prev => ({
        ...prev,
        level: 2,
        phoneVerified: true,
        phoneNumber: data.phone_number
      }))

      return { success: true }
    } catch (error) {
      console.error('Error verifying OTP:', error)
      return { success: false, error: error.message }
    }
  }, [user?.id, logSecurityAction])

  const value = {
    verification,
    sendPhoneOTP,
    verifyPhoneOTP,
    refresh: () => fetchVerification(user?.id)
  }

  return (
    <VerificationContext.Provider value={value}>
      {children}
    </VerificationContext.Provider>
  )
}
