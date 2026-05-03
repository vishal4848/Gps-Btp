'use client'
import { useState, useEffect } from 'react'
import VehicleMap from '@/components/VehicleMap'
import VehicleList from '@/components/VehicleList'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, LogOut, RefreshCw } from 'lucide-react'

export default function UserPage() {
    const [vehicles, setVehicles] = useState([])
    const [selectedVehicle, setSelectedVehicle] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    // 🔵 Normalize backend response safely
    const normalizeList = (data) => {
        if (Array.isArray(data)) return data
        if (Array.isArray(data?.data)) return data.data
        if (Array.isArray(data?.buggies)) return data.buggies
        if (Array.isArray(data?.vehicles)) return data.vehicles
        return [] // fallback
    }

    // 🔵 Fetch buggies from backend
    const fetchVehicles = async () => {
        try {
            setIsLoading(true)
            const res = await fetch("http://localhost:4000/api/buggies")
            const data = await res.json()

            console.log("API response:", data)  // Debug one time

            const list = normalizeList(data)

            setVehicles(list)

            if (!selectedVehicle && list.length > 0) {
                setSelectedVehicle(list[0])
            }

        } catch (error) {
            console.error("Error fetching:", error)
        } finally {
            setIsLoading(false)
        }
    }

    // 🔵 Auto polling (every 5 seconds)
    useEffect(() => {
        fetchVehicles() // initial load

        const interval = setInterval(() => {
            fetchVehicles()
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <MapPin className="h-8 w-8 text-blue-600" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">GPS Tracker</h1>
                                <p className="text-sm text-gray-500">User Dashboard</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Button
                                onClick={fetchVehicles}
                                disabled={isLoading}
                                variant="outline"
                                className="flex items-center space-x-2"
                            >
                                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                                <span>{isLoading ? "Loading..." : "Refresh"}</span>
                            </Button>

                            <Button variant="outline" className="flex items-center space-x-2">
                                <LogOut className="h-4 w-4" />
                                <span>Logout</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <VehicleList
                            vehicles={vehicles}
                            onVehicleSelect={setSelectedVehicle}
                        />

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Fleet Overview</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">

                                <div className="flex justify-between">
                                    <span>Total Vehicles</span>
                                    <span className="font-bold">{vehicles.length}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Active</span>
                                    <span className="font-bold text-green-600">
                                        {vehicles.filter(v => v.status === 'running').length}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Idle / Inactive</span>
                                    <span className="font-bold text-yellow-600">
                                        {vehicles.filter(v => v.status !== 'running').length}
                                    </span>
                                </div>

                            </CardContent>
                        </Card>
                    </div>

                    {/* Map Section */}
                    <div className="lg:col-span-3">
                        <Card className="h-[600px]">
                            <CardHeader>
                                <CardTitle>
                                    Live Tracking – {selectedVehicle?.name || "No Vehicle Selected"}
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="h-[calc(100%-80px)] p-0">
                                {selectedVehicle && (
                                    <VehicleMap
                                        vehicles={vehicles}
                                        center={[selectedVehicle.latitude, selectedVehicle.longitude]}
                                    />
                                )}
                            </CardContent>

                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}
