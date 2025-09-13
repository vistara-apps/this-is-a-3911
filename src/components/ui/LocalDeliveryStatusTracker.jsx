import React from 'react'
import Card from './Card'
import { Package, Truck, CheckCircle, Clock } from 'lucide-react'

const LocalDeliveryStatusTracker = ({ order }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5" />
      case 'picked_up':
        return <Package className="w-5 h-5" />
      case 'in_transit':
        return <Truck className="w-5 h-5" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5" />
      default:
        return <Clock className="w-5 h-5" />
    }
  }

  const getStatusColor = (status, isActive) => {
    if (!isActive) return 'text-gray-400'
    
    switch (status) {
      case 'processing':
        return 'text-yellow-600'
      case 'picked_up':
        return 'text-blue-600'
      case 'in_transit':
        return 'text-purple-600'
      case 'delivered':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  const steps = [
    { id: 'processing', label: 'Processing', description: 'Your box is being prepared' },
    { id: 'picked_up', label: 'Picked Up', description: 'Package collected from suppliers' },
    { id: 'in_transit', label: 'In Transit', description: 'On the way to you' },
    { id: 'delivered', label: 'Delivered', description: 'Enjoy your local treasures!' }
  ]

  const currentStepIndex = steps.findIndex(step => step.id === order.status)

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="typography-heading text-text-primary">Delivery Status</h3>
          <span className="typography-small text-text-secondary">Order #{order.orderId}</span>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isActive = index <= currentStepIndex
            const isCurrent = index === currentStepIndex
            
            return (
              <div key={step.id} className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isActive 
                    ? 'border-primary bg-primary text-white' 
                    : 'border-gray-300 bg-gray-100 text-gray-400'
                }`}>
                  {getStatusIcon(step.id)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className={`font-medium ${isActive ? 'text-text-primary' : 'text-gray-400'}`}>
                      {step.label}
                    </h4>
                    {isCurrent && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                        Current
                      </span>
                    )}
                  </div>
                  <p className={`typography-small mt-1 ${isActive ? 'text-text-secondary' : 'text-gray-400'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <h4 className="font-medium text-text-primary mb-2">Delivery Information</h4>
          <p className="typography-small text-text-secondary">
            <strong>Address:</strong> {order.deliveryAddress}
          </p>
          <p className="typography-small text-text-secondary mt-1">
            <strong>Estimated Delivery:</strong> Today by 8 PM
          </p>
        </div>
      </div>
    </Card>
  )
}

export default LocalDeliveryStatusTracker