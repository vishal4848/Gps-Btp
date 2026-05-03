'use client'
import { useState, useEffect } from 'react'
import VehicleMap from '@/components/VehicleMap'
import BuggieList from '@/components/BuggieList'
import AddBuggieForm from '@/components/AddBuggieForm'
import QRCodeModal from '@/components/QRCodeModal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Users, LogOut, RefreshCw, Settings, BarChart3, Plus, School } from 'lucide-react'

// Mock data for IIT Jammu buggies
const initialBuggies = [
  {
    id: 1,
    buggieId: 'IITJBG1001',
    name: 'Campus Shuttle 01',
    licensePlate: 'JK08AB1001',
    latitude: 32.7357,
    longitude: 74.8693,
    speed: 0,
    status: 'active',
    type: 'electric',
    driver: 'Rajesh Kumar',
    capacity: '8',
    lastUpdate: '5 min ago',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=IITJ-BUGGIE-IITJBG1001'
  },
  {
    id: 2,
    buggieId: 'IITJBG1002',
    name: 'Faculty Transport 02',
    licensePlate: 'JK08AB1002',
    latitude: 32.7360,
    longitude: 74.8685,
    speed: 25,
    status: 'active',
    type: 'electric',
    driver: 'Priya Sharma',
    capacity: '6',
    lastUpdate: '2 min ago',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=IITJ-BUGGIE-IITJBG1002'
  },
  {
    id: 3,
    buggieId: 'IITJBG1003',
    name: 'Maintenance Van 01',
    licensePlate: 'JK08AB1003',
    latitude: 32.7345,
    longitude: 74.8700,
    speed: 0,
    status: 'maintenance',
    type: 'diesel',
    driver: 'Amit Singh',
    capacity: '4',
    lastUpdate: '10 min ago',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=IITJ-BUGGIE-IITJBG1003'
  }
]

export default function AdminPage() {
  const [buggies, setBuggies] = useState(initialBuggies)
  const [selectedBuggie, setSelectedBuggie] = useState(initialBuggies[0])
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('tracking')
  const [showAddForm, setShowAddForm] = useState(false)
  const [showQRModal, setShowQRModal] = useState(false)
  const [selectedQRBuggie, setSelectedQRBuggie] = useState(null)

  const refreshData = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setBuggies(prev => prev.map(buggie => ({
        ...buggie,
        lastUpdate: 'Just now',
        speed: Math.floor(Math.random() * 40)
      })))
      setIsLoading(false)
    }, 1000)
  }

  const handleAddBuggie = (newBuggie) => {
    setBuggies(prev => [newBuggie, ...prev])
    setSelectedBuggie(newBuggie)
  }

  const handleDeleteBuggie = (buggieId) => {
    if (confirm('Are you sure you want to delete this buggie?')) {
      setBuggies(prev => prev.filter(b => b.id !== buggieId))
      if (selectedBuggie?.id === buggieId) {
        setSelectedBuggie(buggies[0] || null)
      }
    }
  }

  const handleViewQR = (buggie) => {
    setSelectedQRBuggie(buggie)
    setShowQRModal(true)
  }

  const handleEditBuggie = (buggie) => {
    // In a real app, you would open an edit form
    alert(`Edit buggie: ${buggie.name}`)
  }

  // Stats calculations
  const stats = {
    total: buggies.length,
    active: buggies.filter(b => b.status === 'active').length,
    maintenance: buggies.filter(b => b.status === 'maintenance').length,
    inactive: buggies.filter(b => b.status === 'inactive').length,
    electric: buggies.filter(b => b.type === 'electric').length,
    diesel: buggies.filter(b => b.type === 'diesel').length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <School className="h-8 w-8 text-blue-600" />
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">IIT Jammu GPS Tracker</h1>
                <p className="text-sm text-gray-500">Campus Buggie Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Button>
              <Button 
                onClick={refreshData}
                disabled={isLoading}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'tracking'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('tracking')}
            >
              Live Tracking
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'management'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('management')}
            >
              Buggie Management
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'drivers'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('drivers')}
            >
              Driver Management
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'tracking' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Campus Buggies</h2>
                <Button 
                  onClick={() => setShowAddForm(true)}
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Buggie</span>
                </Button>
              </div>
              
              <BuggieList 
                buggies={buggies}
                onBuggieSelect={setSelectedBuggie}
                onEdit={handleEditBuggie}
                onDelete={handleDeleteBuggie}
                onViewQR={handleViewQR}
              />
              
              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Campus Fleet Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Buggies</span>
                        <span className="font-semibold">{stats.total}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Active</span>
                        <span className="font-semibold text-green-600">{stats.active}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Maintenance</span>
                        <span className="font-semibold text-yellow-600">{stats.maintenance}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Electric</span>
                        <span className="font-semibold text-blue-600">{stats.electric}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Diesel</span>
                        <span className="font-semibold text-gray-600">{stats.diesel}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Inactive</span>
                        <span className="font-semibold text-red-600">{stats.inactive}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="lg:col-span-3">
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>
                      Live Campus Tracking - {selectedBuggie?.name || 'Select a buggie'}
                    </span>
                    {selectedBuggie && (
                      <span className="text-sm font-normal text-gray-500">
                        ID: {selectedBuggie.buggieId}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[calc(100%-80px)] p-0">
                  <VehicleMap 
                    vehicles={buggies}
                    center={[selectedBuggie?.latitude || 32.7357, selectedBuggie?.longitude || 74.8693]}
                    zoom={16}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'management' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Buggie Management</h2>
              <Button 
                onClick={() => setShowAddForm(true)}
                className="flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Register New Buggie</span>
              </Button>
            </div>

            {showAddForm ? (
              <AddBuggieForm 
                onAddBuggie={handleAddBuggie}
                onClose={() => setShowAddForm(false)}
              />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <BuggieList 
                    buggies={buggies}
                    onBuggieSelect={setSelectedBuggie}
                    onEdit={handleEditBuggie}
                    onDelete={handleDeleteBuggie}
                    onViewQR={handleViewQR}
                  />
                </div>
                
                <div className="space-y-6">
                  {/* Quick Stats */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
                        <div className="text-sm text-blue-600">Total Buggies</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-xl font-bold text-green-600">{stats.active}</div>
                          <div className="text-xs text-green-600">Active</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 rounded-lg">
                          <div className="text-xl font-bold text-yellow-600">{stats.maintenance}</div>
                          <div className="text-xs text-yellow-600">Maintenance</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Actions Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button 
                        onClick={() => setShowAddForm(true)}
                        className="w-full flex items-center space-x-2"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Register New Buggie</span>
                      </Button>
                      <Button variant="outline" className="w-full">
                        Generate Reports
                      </Button>
                      <Button variant="outline" className="w-full">
                        Bulk Operations
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'drivers' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Driver Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Driver management content for IIT Jammu campus...</p>
                {/* Add driver management interface here */}
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* QR Code Modal */}
      {showQRModal && selectedQRBuggie && (
        <QRCodeModal 
          buggie={selectedQRBuggie}
          onClose={() => {
            setShowQRModal(false)
            setSelectedQRBuggie(null)
          }}
        />
      )}
    </div>
  )
}