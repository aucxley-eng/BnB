// Google OAuth Helper Functions
import { supabase } from './supabase'

export const signInWithGoogle = async (redirectTo) => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
      redirectTo: redirectTo || `${window.location.origin}/dashboard`
    }
  })

  if (error) throw error
  return data
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Get user metadata from Google
export const getGoogleUserMetadata = (user) => {
  if (!user) return null
  
  return {
    email: user.email,
    fullName: user.user_metadata?.full_name || user.user_metadata?.name,
    avatarUrl: user.user_metadata?.avatar_url || user.user_metadata?.picture,
    provider: user.app_metadata?.provider,
    phone: user.user_metadata?.phone,
  }
}

// Check if user signed up with Google
export const isGoogleUser = (user) => {
  return user?.app_metadata?.provider === 'google'
}

// Link Google account to existing account
export const linkGoogleAccount = async () => {
  const { data, error } = await supabase.auth.linkIdentity({
    provider: 'google'
  })
  
  if (error) throw error
  return data
}

// Get all linked identities
export const getUserIdentities = async (userId) => {
  const { data, error } = await supabase
    .from('identities')
    .select('*')
    .eq('user_id', userId)
  
  if (error) throw error
  return data
}
