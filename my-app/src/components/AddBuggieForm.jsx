import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Save, QrCode, MapPin } from 'lucide-react'

const AddBuggieForm = ({ onAddBuggie, onClose }) => {
    const [formData, setFormData] = useState({
        buggieId: '',
        name: '',
        licensePlate: '',
        driver: '',
        capacity: '',
        type: 'electric',
        status: 'active',
        latitude: '32.7357',
        longitude: '74.8693'
    })

    const [qrCode, setQrCode] = useState('')

    const generateBuggieId = () => {
        const prefix = 'IITJBG'
        const randomNum = Math.floor(1000 + Math.random() * 9000)
        return `${prefix}${randomNum}`
    }

    const generateQRCode = (buggieId) => {
        // In a real app, you would generate an actual QR code
        return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=IITJ-BUGGIE-${buggieId}`
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const buggieId = generateBuggieId()
        const newBuggie = {
            id: Date.now(),
            buggieId,
            ...formData,
            qrCode: generateQRCode(buggieId),
            lastUpdate: 'Just now',
            speed: 0
        }
        onAddBuggie(newBuggie)
        onClose()
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-6 w-6 text-blue-600" />
                    <span>Register New Buggie</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Buggie Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g., Campus Shuttle 01"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="licensePlate">License Plate</Label>
                            <Input
                                id="licensePlate"
                                name="licensePlate"
                                value={formData.licensePlate}
                                onChange={handleChange}
                                placeholder="e.g., JK08AB1234"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="driver">Driver Name</Label>
                            <Input
                                id="driver"
                                name="driver"
                                value={formData.driver}
                                onChange={handleChange}
                                placeholder="e.g., Rajesh Kumar"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="capacity">Passenger Capacity</Label>
                            <Input
                                id="capacity"
                                name="capacity"
                                type="number"
                                value={formData.capacity}
                                onChange={handleChange}
                                placeholder="e.g., 8"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="type">Buggie Type</Label>
                            <select
                                id="type"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                <option value="electric">Electric</option>
                                <option value="diesel">Diesel</option>
                                <option value="gas">Gas</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                <option value="active">Active</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="latitude">Latitude</Label>
                            <Input
                                id="latitude"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleChange}
                                placeholder="e.g., 32.7357"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="longitude">Longitude</Label>
                            <Input
                                id="longitude"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleChange}
                                placeholder="e.g., 74.8693"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <Button type="submit" className="flex items-center space-x-2">
                            <Save className="h-4 w-4" />
                            <span>Register Buggie</span>
                        </Button>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}

export default AddBuggieForm