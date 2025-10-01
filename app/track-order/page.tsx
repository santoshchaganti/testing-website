'use client'

import { useState } from 'react'
import { useOrderStore } from '@/store/orderStore'
import { MagnifyingGlassIcon, TruckIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline'

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [order, setOrder] = useState<any>(null)
  const [error, setError] = useState('')
  const { getOrderByNumber } = useOrderStore()

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!orderNumber.trim()) {
      setError('Please enter an order number')
      return
    }

    const foundOrder = getOrderByNumber(orderNumber.trim())
    if (foundOrder) {
      setOrder(foundOrder)
    } else {
      setError('Order not found. Please check your order number and try again.')
      setOrder(null)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <ClockIcon className="h-6 w-6 text-yellow-500" />
      case 'confirmed':
        return <CheckCircleIcon className="h-6 w-6 text-blue-500" />
      case 'shipped':
        return <TruckIcon className="h-6 w-6 text-blue-500" />
      case 'delivered':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />
      default:
        return <ClockIcon className="h-6 w-6 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'shipped':
        return 'bg-blue-100 text-blue-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTrackingSteps = (status: string) => {
    const steps = [
      { name: 'Order Placed', status: 'completed' },
      { name: 'Processing', status: status === 'pending' ? 'current' : 'completed' },
      { name: 'Shipped', status: status === 'shipped' || status === 'delivered' ? 'completed' : 'upcoming' },
      { name: 'Delivered', status: status === 'delivered' ? 'completed' : 'upcoming' }
    ]
    return steps
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Track Your Order
          </h1>
          <p className="text-xl text-gray-600">
            Enter your order number to track your jewelry shipment
          </p>
        </div>

        {/* Track Order Form */}
        <div className="card p-8 mb-8">
          <form onSubmit={handleTrackOrder} className="max-w-md mx-auto">
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="orderNumber" className="sr-only">
                  Order Number
                </label>
                <input
                  type="text"
                  id="orderNumber"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="Enter your order number (e.g., LJ12345678)"
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2">
                <MagnifyingGlassIcon className="h-5 w-5" />
                Track
              </button>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </form>
        </div>

        {/* Order Details */}
        {order && (
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="card p-8">
              <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-6">
                Order #{order.orderNumber}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Order Date</h3>
                  <p className="text-lg font-semibold text-gray-900">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Total</h3>
                  <p className="text-lg font-semibold text-gray-900">
                    ${order.total.toFixed(2)}
                  </p>
                </div>
              </div>

              {order.trackingNumber && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-blue-900 mb-1">Tracking Number</h3>
                  <p className="text-blue-800 font-mono text-lg">{order.trackingNumber}</p>
                </div>
              )}
            </div>

            {/* Tracking Progress */}
            <div className="card p-8">
              <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-6">
                Tracking Progress
              </h2>
              
              <div className="flow-root">
                <ul role="list" className="-mb-8">
                  {getTrackingSteps(order.status).map((step, stepIdx) => (
                    <li key={step.name}>
                      <div className="relative pb-8">
                        {stepIdx !== getTrackingSteps(order.status).length - 1 ? (
                          <span
                            className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200"
                            aria-hidden="true"
                          />
                        ) : null}
                        <div className="relative flex space-x-3">
                          <div>
                            <span
                              className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                                step.status === 'completed'
                                  ? 'bg-green-500'
                                  : step.status === 'current'
                                  ? 'bg-blue-500'
                                  : 'bg-gray-300'
                              }`}
                            >
                              {step.status === 'completed' ? (
                                <CheckCircleIcon className="h-5 w-5 text-white" />
                              ) : step.status === 'current' ? (
                                <ClockIcon className="h-5 w-5 text-white" />
                              ) : (
                                <div className="h-2 w-2 bg-white rounded-full" />
                              )}
                            </span>
                          </div>
                          <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                            <div>
                              <p
                                className={`text-sm font-medium ${
                                  step.status === 'completed' || step.status === 'current'
                                    ? 'text-gray-900'
                                    : 'text-gray-500'
                                }`}
                              >
                                {step.name}
                              </p>
                            </div>
                            {step.status === 'completed' && (
                              <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                {step.name === 'Order Placed' && new Date(order.createdAt).toLocaleDateString()}
                                {step.name === 'Processing' && new Date(order.createdAt).toLocaleDateString()}
                                {step.name === 'Shipped' && order.trackingNumber && 'Shipped'}
                                {step.name === 'Delivered' && order.status === 'delivered' && 'Delivered'}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="card p-8">
              <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-6">
                Shipping Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h3>
                  <div className="text-gray-600">
                    <p className="font-medium">{order.userName}</p>
                    <p>{order.shippingAddress.street}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                    </p>
                    <p>{order.shippingAddress.country}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Information</h3>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      <span className="font-medium">Estimated Delivery:</span>{' '}
                      {order.estimatedDelivery 
                        ? new Date(order.estimatedDelivery).toLocaleDateString()
                        : 'TBD'
                      }
                    </p>
                    <p>
                      <span className="font-medium">Shipping Method:</span> Standard Shipping
                    </p>
                    {order.trackingNumber && (
                      <p>
                        <span className="font-medium">Tracking:</span> {order.trackingNumber}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="card p-8">
              <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-6">
                Items in This Order
              </h2>
              
              <div className="space-y-4">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="card p-8 mt-8">
          <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
            Need Help?
          </h2>
          <p className="text-gray-600 mb-4">
            If you're having trouble tracking your order or have any questions, 
            our customer service team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/contact" className="btn-primary">
              Contact Support
            </a>
            <a href="/faq" className="btn-outline">
              View FAQ
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
