import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster, toast } from 'sonner'
import Layout from './components/Layout'
import LoadingSpinner from './components/LoadingSpinner'

const Home = lazy(() => import('./pages/Home'))
const PropertyDetail = lazy(() => import('./pages/PropertyDetail'))
const AddProperty = lazy(() => import('./pages/AddProperty'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation'))
const Login = lazy(() => import('./pages/Login'))
const Signup = lazy(() => import('./pages/Signup'))

import './lib/supabase'
import './index.css'

function App() {
  const [user, setUser] = useState(null)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-beige-light">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Layout user={user} setUser={setUser} />}>
              <Route index element={<Home />} />
              <Route path="property/:id" element={<PropertyDetail />} />
              <Route path="add-property" element={<AddProperty />} />
              <Route path="bookings/:id" element={<BookingConfirmation />} />
              <Route path="login" element={<Login setUser={setUser} />} />
              <Route path="signup" element={<Signup setUser={setUser} />} />
              <Route path="dashboard/*" element={
                user?.role === 'admin' ? <Dashboard user={user} /> : <Navigate to="/login" />
              } />
            </Route>
          </Routes>
        </Suspense>
        <Toaster position="top-center" toastOptions={{ style: { background: '#333', color: '#fff', borderRadius: '12px' } }} />
      </div>
    </BrowserRouter>
  )
}

export default App