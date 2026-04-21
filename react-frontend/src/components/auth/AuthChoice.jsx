import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import { Mail, ArrowRight, Loader2 } from 'lucide-react'

const AuthChoice = ({ 
  onContinueAsGuest, 
  onContinueWithGoogle,
  property,
  checkIn,
  checkOut,
  guests 
}) => {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  
  const [mode, setMode] = useState(null)  // 'google', 'email', 'guest'
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
          redirectTo: `${window.location.origin}/booking/${property?.id}?check_in=${checkIn}&check_out=${checkOut}&guests=${guests}`
        }
      })

      if (error) throw error
      
      if (onContinueWithGoogle) {
        onContinueWithGoogle()
      }
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const handleEmailContinue = async () => {
    if (!email) {
      setError('Please enter your email')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: 'guest_booking_temp_' + Date.now()
      })

      if (!signInError && data?.user) {
        navigate(`/property/${property?.id}?check_in=${checkIn}&check_out=${checkOut}&guests=${guests}&step=details`)
      } else {
        setMode('guest')
      }
    } catch (err) {
      setMode('guest')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <h2 className="text-2xl font-bold">Who's booking this stay?</h2>
        <p className="text-blue-100 mt-1">
          {property?.title || 'Selected property'}
        </p>
        <div className="flex items-center gap-4 mt-3 text-sm text-blue-100">
          <span>{checkIn} → {checkOut}</span>
          <span>•</span>
          <span>{guests} {guests === 1 ? 'guest' : 'guests'}</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {!mode ? (
          <>
            <div className="space-y-3">
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-gray-700 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </>
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button
                onClick={() => setMode('guest')}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Continue with Email
              </button>
            </div>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </>
        ) : mode === 'guest' ? (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Continue as Guest</h3>
              <p className="text-sm text-gray-500 mt-1">
                No account needed - verify your phone to book
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
              {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
              )}
            </div>

            <p className="text-xs text-gray-500">
              We'll verify your phone number before confirming the booking.
              Your account will be created automatically after booking.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => { setMode(null); setEmail(''); setError('') }}
                className="flex-1 py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => onContinueAsGuest?.({
                  email,
                  property,
                  checkIn,
                  checkOut,
                  guests
                })}
                disabled={!email}
                className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.83-8 13.444A11.964 11.964 0 0110 17.056a11.953 11.953 0 01-6.665-2.168c-4.66-3.614-8-8.22-8-13.444 0-.68.056-1.352.166-2.001zm8.422 6.866a.75.75 0 10-1.06-1.06l-2.5 2.5a.75.75 0 001.06 1.06l2.5-2.5z" clipRule="evenodd" />
          </svg>
          <span>Your data is secure with us</span>
        </div>
      </div>
    </div>
  )
}

export default AuthChoice