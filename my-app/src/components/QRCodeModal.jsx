import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, X } from 'lucide-react'

const QRCodeModal = ({ buggie, onClose }) => {
  const downloadQRCode = () => {
    // In a real app, you would implement QR code download
    const link = document.createElement('a')
    link.href = buggie.qrCode
    link.download = `IITJ-Buggie-${buggie.buggieId}-QR.png`
    link.click()
  }

  return (
    <Dialog>
      <DialogContent onClose={onClose} className="max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Buggie QR Code</span>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="mb-4">
              <h3 className="font-semibold text-lg">{buggie.name}</h3>
              <p className="text-sm text-gray-600">ID: {buggie.buggieId}</p>
              <p className="text-xs text-gray-500">{buggie.licensePlate}</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300 mb-4">
              <img 
                src={buggie.qrCode} 
                alt={`QR Code for ${buggie.name}`}
                className="w-48 h-48 mx-auto"
              />
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              Scan this QR code to track this buggie in real-time
            </p>
            
            <Button onClick={downloadQRCode} className="flex items-center space-x-2 mx-auto">
              <Download className="h-4 w-4" />
              <span>Download QR Code</span>
            </Button>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}

export default QRCodeModal
