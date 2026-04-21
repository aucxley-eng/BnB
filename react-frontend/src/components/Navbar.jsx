import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Search, User, Plus, Bell, Phone } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const WHATSAPP = '254701829620'
const PHONE = '0701829620'

export default function Navbar({ user, setUser }) {
  const [isOpen, setIsOpen] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path ? 'text-primary' : 'text-charcoal hover:text-primary'
  
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/bnblogo.ico" alt="FindBnB" className="w-10 h-10" />
              <span className="text-xl font-bold text-primary hidden sm:block">FindBnB</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className={isActive('/')}>Explore</Link>
              <Link to="/add-property" className={isActive('/add-property')}>Become a Host</Link>
              {user?.role === 'admin' && (
                <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <a 
              href={`https://wa.me/${WHATSAPP}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-2 text-sm text-charcoal hover:text-primary transition"
            >
              <Phone className="w-4 h-4" />
              <span>{PHONE}</span>
            </a>
            
            <WhatsAppButton size="sm" />
            
            {user ? (
              <div className="flex items-center space-x-2">
                <button className="p-2 rounded-full hover:bg-neutral transition relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
                </button>
                <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                  <span className="text-sm font-medium">{user.name?.charAt(0) || 'U'}</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 rounded-full hover:bg-neutral transition text-sm font-medium">
                  Log in
                </Link>
                <Link to="/signup" className="btn-primary text-sm py-2 px-4">
                  Sign up
                </Link>
              </div>
            )}
            
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 rounded-lg hover:bg-neutral transition"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {showMobileMenu && (
        <div className="md:hidden bg-white border-t border-neutral animate-slide-up">
          <div className="px-4 py-4 space-y-3">
            <Link 
              to="/" 
              className="block py-2 text-charcoal hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              Explore
            </Link>
            <Link 
              to="/add-property" 
              className="block py-2 text-charcoal hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              Become a Host
            </Link>
            {user?.role === 'admin' && (
              <Link 
                to="/dashboard" 
                className="block py-2 text-charcoal hover:text-primary"
                onClick={() => setShowMobileMenu(false)}
              >
                Dashboard
              </Link>
            )}
            <div className="pt-3 border-t border-neutral">
              {user ? (
                <button 
                  onClick={() => { setUser(null); setShowMobileMenu(false) }}
                  className="w-full text-left py-2 text-accent"
                >
                  Log out
                </button>
              ) : (
                <div className="space-y-3">
                  <Link 
                    to="/login" 
                    className="block py-2 text-charcoal"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Log in
                  </Link>
                  <Link 
                    to="/signup" 
                    className="btn-primary block text-center"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}