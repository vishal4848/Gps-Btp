import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Users, Zap, Wrench, Eye, Edit, Trash2, QrCode } from 'lucide-react'

const BuggieList = ({ buggies, onBuggieSelect, onEdit, onDelete, onViewQR }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Zap className="h-4 w-4 text-green-500" />
      case 'maintenance':
        return <Wrench className="h-4 w-4 text-yellow-500" />
      case 'inactive':
        return <Wrench className="h-4 w-4 text-red-500" />
      default:
        return <MapPin className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'maintenance':
        return 'text-yellow-600 bg-yellow-100'
      case 'inactive':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-blue-600 bg-blue-100'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'electric':
        return 'text-blue-600 bg-blue-100'
      case 'diesel':
        return 'text-gray-600 bg-gray-100'
      case 'gas':
        return 'text-orange-600 bg-orange-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Registered Buggies</span>
          <span className="text-sm font-normal text-gray-500">
            Total: {buggies.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {buggies.map((buggie) => (
          <div
            key={buggie.id}
            className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-50 rounded-full">
                  {getStatusIcon(buggie.status)}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{buggie.name}</h3>
                  <p className="text-xs text-gray-500">ID: {buggie.buggieId}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewQR(buggie)}
                  className="h-8 w-8 p-0"
                >
                  <QrCode className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onBuggieSelect(buggie)}
                  className="h-8 w-8 p-0"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(buggie)}
                  className="h-8 w-8 p-0"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(buggie.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-500">License:</span>
                  <span className="font-medium">{buggie.licensePlate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Driver:</span>
                  <span className="font-medium">{buggie.driver}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Capacity:</span>
                  <span className="font-medium flex items-center space-x-1">
                    <Users className="h-3 w-3" />
                    <span>{buggie.capacity}</span>
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(buggie.status)}`}>
                    {buggie.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Type:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(buggie.type)}`}>
                    {buggie.type}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Update:</span>
                  <span className="font-medium">{buggie.lastUpdate}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {buggies.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No buggies registered yet</p>
            <p className="text-sm">Add your first buggie to get started</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default BuggieList