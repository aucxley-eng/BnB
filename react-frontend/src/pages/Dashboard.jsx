import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { 
  Home, Calendar, CreditCard, BarChart3, Plus, Search, Filter, 
  Download, Check, X, Eye, Edit, Trash2, MessageCircle, Phone,
  TrendingUp, DollarSign, Building2, Users, Star, ArrowUpRight, ArrowDownRight
} from 'lucide-react'

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'properties', label: 'Properties', icon: Home },
  { id: 'applications', label: 'Applications', icon: Plus },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
]

const MOCK_STATS = {
  revenue: { value: 597000, change: 12.5 },
  properties: { value: 24, pending: 5 },
  bookings: { value: 41, newThisWeek: 8 },
  occupancy: 80,
}

const MOCK_PROPERTIES = [
  { id: '1', name: 'Cozy Lavington Apartment', owner: 'Sarah M.', location: 'Lavington', price: 8500, bookings: 12, revenue: 102000, occupancy: 85, status: 'active' },
  { id: '2', name: 'Modern Kilimani Loft', owner: 'James K.', location: 'Kilimani', price: 6500, bookings: 8, revenue: 52000, occupancy: 72, status: 'active' },
  { id: '3', name: 'Luxurious Runda Villa', owner: 'Emily W.', location: 'Runda', price: 25000, bookings: 4, revenue: 100000, occupancy: 60, status: 'active' },
  { id: '4', name: 'Karen Garden Cottage', owner: 'David L.', location: 'Karen', price: 12000, bookings: 15, revenue: 180000, occupancy: 95, status: 'active' },
  { id: '5', name: 'Westlands Executive Suite', owner: 'Anna M.', location: 'Westlands', price: 9500, bookings: 6, revenue: 57000, occupancy: 68, status: 'pending' },
  { id: '6', name: 'Diani Beachfront Villa', owner: 'Michael B.', location: 'Mombasa', price: 45000, bookings: 3, revenue: 135000, occupancy: 55, status: 'active' },
]

const MOCK_APPLICATIONS = [
  { id: '1', property: 'Kileleshwa 3BR Apartment', host: 'Robert K.', location: 'Kileleshwa', phone: '2547...', email: 'robert@...', submittedAt: '2 hours ago', status: 'pending' },
  { id: '2', property: 'Ngong Road Studio', host: 'Lisa M.', location: 'Ngong Road', phone: '2547...', email: 'lisa@...', submittedAt: '1 day ago', status: 'pending' },
  { id: '3', property: 'Ruaka Family Home', host: 'Tom W.', location: 'Ruaka', phone: '2547...', email: 'tom@...', submittedAt: '3 days ago', status: 'pending' },
]

const MOCK_BOOKINGS = [
  { id: '1', guest: 'John D.', property: 'Cozy Lavington Apartment', checkIn: 'Apr 22', checkOut: 'Apr 25', amount: 25500, payment: 'paid', booking: 'confirmed' },
  { id: '2', guest: 'Sarah K.', property: 'Modern Kilimani Loft', checkIn: 'Apr 23', checkOut: 'Apr 26', amount: 19500, payment: 'pending', booking: 'confirmed' },
  { id: '3', guest: 'Mike R.', property: 'Luxurious Runda Villa', checkIn: 'Apr 24', checkOut: 'Apr 28', amount: 100000, payment: 'paid', booking: 'confirmed' },
  { id: '4', guest: 'Emma L.', property: 'Karen Garden Cottage', checkIn: 'Apr 25', checkOut: 'Apr 27', amount: 24000, payment: 'refunded', booking: 'cancelled' },
  { id: '5', guest: 'David M.', property: 'Diani Beachfront Villa', checkIn: 'Apr 26', checkOut: 'May 1', amount: 225000, payment: 'paid', booking: 'confirmed' },
]

const MOCK_ANALYTICS = {
  revenueBySuburb: [
    { suburb: 'Lavington', revenue: 156000, percentage: 26 },
    { suburb: 'Karen', revenue: 134000, percentage: 22 },
    { suburb: 'Kilimani', revenue: 98000, percentage: 16 },
    { suburb: 'Runda', revenue: 87000, percentage: 15 },
    { suburb: 'Other', revenue: 120000, percentage: 21 },
  ],
  topProperties: [
    { name: 'Karen Garden Cottage', revenue: 180000, bookings: 15 },
    { name: 'Cozy Lavington Apartment', revenue: 102000, bookings: 12 },
    { name: 'Diani Beachfront Villa', revenue: 135000, bookings: 3 },
  ],
}

function StatCard({ icon: Icon, label, value, change, prefix = 'KSh ' }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold mt-1">
            {label === 'Occupancy' ? `${value}%` : `${prefix}${value.toLocaleString()}`}
          </p>
          {change !== undefined && (
            <p className={`text-sm mt-1 flex items-center ${change >= 0 ? 'text-primary' : 'text-red-500'}`}>
              {change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              <span className="ml-1">{Math.abs(change)}% this month</span>
            </p>
          )}
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Total Revenue" value={MOCK_STATS.revenue.value} change={MOCK_STATS.revenue.change} />
        <StatCard icon={Building2} label="Active Properties" value={MOCK_STATS.properties.value} />
        <StatCard icon={Calendar} label="Total Bookings" value={MOCK_STATS.bookings.value} change={MOCK_STATS.bookings.newThisWeek} prefix='' />
        <StatCard icon={Users} label="Occupancy Rate" value={MOCK_STATS.occupancy} />
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/add-property" className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold">Add Property</p>
            <p className="text-sm text-gray-500">List a new property</p>
          </div>
        </Link>
        <button className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 hover:shadow-md transition text-left">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="font-semibold">Support Tickets</p>
            <p className="text-sm text-gray-500">3 pending tickets</p>
          </div>
        </button>
        <button className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 hover:shadow-md transition text-left">
          <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-[#25D366]" />
          </div>
          <div>
            <p className="font-semibold">WhatsApp Broadcast</p>
            <p className="text-sm text-gray-500">Send updates to guests</p>
          </div>
        </button>
      </div>
    </div>
  )
}

function PropertiesTab() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  
  const filtered = MOCK_PROPERTIES.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    if (filter !== 'all' && p.status !== filter) return false
    return true
  })
  
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search properties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex space-x-2">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>
      
      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Property</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Owner</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Location</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Price</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Bookings</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Revenue</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Occupancy</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral">
              {filtered.map(property => (
                <tr key={property.id} className="hover:bg-neutral/30">
                  <td className="px-6 py-4">
                    <p className="font-medium">{property.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{property.owner}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{property.location}</td>
                  <td className="px-6 py-4">KSh {property.price.toLocaleString()}</td>
                  <td className="px-6 py-4">{property.bookings}</td>
                  <td className="px-6 py-4">KSh {property.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-neutral rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${property.occupancy}%` }} />
                      </div>
                      <span className="text-sm">{property.occupancy}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      property.status === 'active' 
                        ? 'bg-primary/20 text-primary-dark'
                        : 'bg-accent/20 text-accent-dark'
                    }`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-neutral rounded-lg transition">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-neutral rounded-lg transition">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ApplicationsTab() {
  const [applications, setApplications] = useState(MOCK_APPLICATIONS)
  
  const handleApprove = (id) => {
    setApplications(applications.map(a => a.id === id ? { ...a, status: 'approved' } : a))
    toast.success('Application approved!')
  }
  
  const handleReject = (id) => {
    setApplications(applications.map(a => a.id === id ? { ...a, status: 'rejected' } : a))
    toast.info('Application rejected')
  }
  
  return (
    <div className="space-y-4 animate-fade-in">
      {applications.filter(a => a.status === 'pending').length > 0 && (
        <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-center justify-between">
          <p className="font-medium">{applications.filter(a => a.status === 'pending').length} pending applications</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {applications.map(app => (
          <div key={app.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold">{app.property}</h3>
                <p className="text-sm text-gray-500">{app.location}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                app.status === 'pending' ? 'bg-accent/20 text-accent-dark' :
                app.status === 'approved' ? 'bg-primary/20 text-primary-dark' :
                'bg-neutral text-gray-500'
              }`}>
                {app.status}
              </span>
            </div>
            
            <div className="space-y-2 text-sm mb-4">
              <p><span className="text-gray-500">Host:</span> {app.host}</p>
              <p className="flex items-center space-x-2">
                <span className="text-gray-500">Contact:</span>
                <a href={`tel:${app.phone}`} className="text-primary">{app.phone}</a>
              </p>
              <p className="text-gray-500">Submitted: {app.submittedAt}</p>
            </div>
            
            {app.status === 'pending' && (
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleApprove(app.id)}
                  className="flex-1 btn-primary text-sm py-2"
                >
                  <Check className="w-4 h-4 mr-1" /> Approve
                </button>
                <button 
                  onClick={() => handleReject(app.id)}
                  className="flex-1 btn-secondary text-sm py-2"
                >
                  <X className="w-4 h-4 mr-1" /> Reject
                </button>
              </div>
            )}
            
            <div className="flex space-x-2 mt-2">
              <a 
                href={`https://wa.me/254701829620`}
                className="flex-1 flex items-center justify-center space-x-1 py-2 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] transition text-white text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BookingsTab() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  
  const filtered = MOCK_BOOKINGS.filter(b => {
    if (search && !b.guest.toLowerCase().includes(search.toLowerCase())) return false
    if (filter !== 'all' && b.payment !== filter) return false
    return true
  })
  
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex space-x-2">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field">
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
          </select>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>
      
      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Guest</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Property</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Check-in</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Check-out</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Payment</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral">
              {filtered.map(booking => (
                <tr key={booking.id} className="hover:bg-neutral/30">
                  <td className="px-6 py-4 font-medium">{booking.guest}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{booking.property}</td>
                  <td className="px-6 py-4">{booking.checkIn}</td>
                  <td className="px-6 py-4">{booking.checkOut}</td>
                  <td className="px-6 py-4">KSh {booking.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.payment === 'paid' ? 'bg-primary/20 text-primary-dark' :
                      booking.payment === 'pending' ? 'bg-accent/20 text-accent-dark' :
                      'bg-neutral text-gray-500'
                    }`}>
                      {booking.payment}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.booking === 'confirmed' ? 'bg-primary/20 text-primary-dark' :
                      booking.booking === 'cancelled' ? 'bg-neutral text-gray-500' :
                      'bg-accent/20 text-accent-dark'
                    }`}>
                      {booking.booking}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-neutral rounded-lg transition">
                        <Eye className="w-4 h-4" />
                      </button>
                      <a 
                        href={`https://wa.me/254701829620?text=Booking inquiry for ${booking.guest}`}
                        className="p-2 hover:bg-[#25D366]/10 rounded-lg transition text-[#25D366]"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function AnalyticsTab() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Revenue by Suburb */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold mb-4">Revenue by Location</h3>
        <div className="space-y-4">
          {MOCK_ANALYTICS.revenueBySuburb.map(item => (
            <div key={item.suburb}>
              <div className="flex justify-between text-sm mb-1">
                <span>{item.suburb}</span>
                <span className="font-medium">KSh {item.revenue.toLocaleString()} ({item.percentage}%)</span>
              </div>
              <div className="h-3 bg-neutral rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${item.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Top Properties */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold mb-4">Top Performing Properties</h3>
        <div className="space-y-4">
          {MOCK_ANALYTICS.topProperties.map((property, index) => (
            <div key={property.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium">{property.name}</p>
                  <p className="text-sm text-gray-500">{property.bookings} bookings</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">KSh {property.revenue.toLocaleString()}</p>
                <p className="text-sm text-gray-500">revenue</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const user = { name: 'Admin', role: 'admin' }
  
  return (
    <div className="min-h-screen bg-beige-light">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-charcoal">Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome back, {user.name}</p>
            </div>
            <a 
              href="https://wa.me/254701829620"
              className="flex items-center space-x-2 text-[#25D366] hover:underline"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Support Chat</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="bg-white border-b border-neutral sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-2 px-4 py-4 border-b-2 transition-all whitespace-nowrap
                  ${activeTab === tab.id 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-500 hover:text-charcoal'
                  }
                `}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'applications' && MOCK_APPLICATIONS.filter(a => a.status === 'pending').length > 0 && (
                  <span className="w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                    {MOCK_APPLICATIONS.filter(a => a.status === 'pending').length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'properties' && <PropertiesTab />}
        {activeTab === 'applications' && <ApplicationsTab />}
        {activeTab === 'bookings' && <BookingsTab />}
        {activeTab === 'analytics' && <AnalyticsTab />}
      </div>
    </div>
  )
}