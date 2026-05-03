'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Shield, MapPin, BarChart3 } from 'lucide-react'

export default function Home() {
  const [selectedRole, setSelectedRole] = useState(null)

  if (selectedRole === 'admin') {
    // This would typically redirect to /admin
    window.location.href = '/admin'
    return null
  } else if (selectedRole === 'user') {
    // This would typically redirect to /user
    window.location.href = '/user'
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">GPS Tracker</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            IIT Jammu Campus Buggie Tracking
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Monitor and manage campus buggies in real-time with our advanced GPS tracking system.
            Enhanced security and efficient transportation for IIT Jammu campus.
          </p>

          <p className="text-gray-600 mb-6">
            Track campus buggies, view real-time locations, and get estimated arrival times.
          </p>

          <p className="text-gray-600 mb-6">
            Manage the entire campus buggie fleet, register new vehicles, and monitor operations.
          </p>
        </div>

        {/* Role Selection */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Role</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* User Card */}
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Users className="h-12 w-12 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">User</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6">
                  Track your vehicles, view real-time locations, and monitor vehicle status.
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-green-500" />
                    <span>Real-time location tracking</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <BarChart3 className="h-4 w-4 text-green-500" />
                    <span>Speed and route monitoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>Vehicle status updates</span>
                  </li>
                </ul>
                <Button
                  onClick={() => setSelectedRole('user')}
                  className="w-full"
                >
                  Enter as User
                </Button>
              </CardContent>
            </Card>

            {/* Admin Card */}
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Shield className="h-12 w-12 text-green-600" />
                </div>
                <CardTitle className="text-2xl">Administrator</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6">
                  Manage your entire fleet, access advanced analytics, and control user permissions.
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span>Fleet management</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <BarChart3 className="h-4 w-4 text-blue-500" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-blue-500" />
                    <span>User management</span>
                  </li>
                </ul>
                <Button
                  onClick={() => setSelectedRole('admin')}
                  variant="outline"
                  className="w-full"
                >
                  Enter as Admin
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}