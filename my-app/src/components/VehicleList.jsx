import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Clock, Zap, AlertCircle } from 'lucide-react'

const VehicleList = ({ vehicles, onVehicleSelect }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'moving':
        return <Zap className="h-4 w-4 text-green-500" />
      case 'idle':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'offline':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <MapPin className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'moving':
        return 'text-green-600 bg-green-100'
      case 'idle':
        return 'text-yellow-600 bg-yellow-100'
      case 'offline':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-blue-600 bg-blue-100'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vehicles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            onClick={() => onVehicleSelect(vehicle)}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 rounded-full">
                {getStatusIcon(vehicle.status)}
              </div>
              <div>
                <h3 className="font-semibold text-sm">{vehicle.name}</h3>
                <p className="text-xs text-gray-500">{vehicle.licensePlate}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(vehicle.status)}`}>
                {vehicle.status}
              </span>
              <p className="text-xs text-gray-500 mt-1">{vehicle.speed} km/h</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default VehicleList