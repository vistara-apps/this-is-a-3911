import React, { useState } from 'react'
import { User, Package, Settings, CreditCard, MapPin, Bell } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import LocalDeliveryStatusTracker from '../components/ui/LocalDeliveryStatusTracker'
import ProductCard from '../components/ui/ProductCard'
import { useApp } from '../contexts/AppContext'

export default function AccountPage() {
  const { state, dispatch } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock user data
  const user = {
    userId: 'user-001',
    email: 'sarah@example.com',
    name: 'Sarah Johnson',
    address: '123 Main St, Portland, OR 97201',
    phone: '(555) 123-4567'
  }

  const subscription = {
    subscriptionId: 'sub-001',
    tier: 'showcase',
    nextRenewalDate: '2024-02-15',
    isActive: true,
    preferences: {
      categories: ['Food & Beverage', 'Home & Living'],
      allergies: ['Nuts'],
      frequency: 'monthly'
    }
  }

  const recentOrders = state.orders.slice(0, 3)
  const favoriteProducts = state.products.slice(0, 4)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'preferences', label: 'Preferences', icon: Settings },
  ]

  const handlePreferenceUpdate = (key, value) => {
    dispatch({
      type: 'UPDATE_SUBSCRIPTION_PREFERENCES',
      payload: { [key]: value }
    })
  }

  return (
    <div className="py-12">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="typography-display text-text-primary mb-2">My Account</h1>
            <p className="typography-body text-text-secondary">
              Manage your LocalBox subscription and preferences
            </p>
          </div>

          {/* Mobile Tab Navigation */}
          <div className="md:hidden mb-8">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Desktop Sidebar Navigation */}
            <div className="hidden md:block">
              <Card className="p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </Card>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* Welcome Section */}
                  <Card className="p-6">
                    <h2 className="typography-heading text-text-primary mb-4">
                      Welcome back, {user.name}!
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {recentOrders.length}
                        </div>
                        <div className="typography-small text-text-secondary">Total Orders</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent mb-1">12</div>
                        <div className="typography-small text-text-secondary">Products Discovered</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                        <div className="typography-small text-text-secondary">Local Makers Supported</div>
                      </div>
                    </div>
                  </Card>

                  {/* Active Subscription */}
                  {subscription.isActive && (
                    <Card className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="typography-heading text-text-primary">Active Subscription</h3>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          Active
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="typography-small text-text-secondary mb-1">Plan</p>
                          <p className="font-medium text-text-primary capitalize">
                            {state.subscriptionTiers.find(t => t.id === subscription.tier)?.name || 'Artisan Showcase'}
                          </p>
                        </div>
                        <div>
                          <p className="typography-small text-text-secondary mb-1">Next Delivery</p>
                          <p className="font-medium text-text-primary">{subscription.nextRenewalDate}</p>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Recent Order Tracking */}
                  {recentOrders.length > 0 && (
                    <LocalDeliveryStatusTracker order={recentOrders[0]} />
                  )}

                  {/* Favorite Products */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="typography-heading text-text-primary">Your Favorites</h3>
                      <Button variant="outline" size="sm">View All</Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {favoriteProducts.map((product) => (
                        <ProductCard key={product.productId} product={product} variant="compact" />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="typography-heading text-text-primary mb-6">Order History</h2>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.orderId} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <h3 className="font-medium text-text-primary">Order #{order.orderId}</h3>
                            <p className="typography-small text-text-secondary">
                              {order.orderDate} • ${order.totalAmount}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                              order.status === 'delivered' 
                                ? 'bg-green-100 text-green-800'
                                : order.status === 'in_transit'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.status.replace('_', ' ')}
                            </span>
                            <div className="mt-2">
                              <Button variant="outline" size="sm">View Details</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {activeTab === 'subscription' && (
                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="typography-heading text-text-primary mb-6">Subscription Details</h2>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-text-primary mb-4">Current Plan</h3>
                          <div className="space-y-2">
                            <p className="font-medium text-text-primary">
                              {state.subscriptionTiers.find(t => t.id === subscription.tier)?.name || 'Artisan Showcase'}
                            </p>
                            <p className="typography-small text-text-secondary">
                              ${state.subscriptionTiers.find(t => t.id === subscription.tier)?.price || 65}/month
                            </p>
                            <p className="typography-small text-text-secondary">
                              Next billing: {subscription.nextRenewalDate}
                            </p>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-text-primary mb-4">Delivery Address</h3>
                          <div className="space-y-2">
                            <p className="typography-small text-text-secondary">{user.address}</p>
                            <Button variant="outline" size="sm">
                              <MapPin className="w-4 h-4 mr-2" />
                              Update Address
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-6">
                        <h3 className="font-semibold text-text-primary mb-4">Subscription Actions</h3>
                        <div className="flex flex-wrap gap-4">
                          <Button variant="outline">Change Plan</Button>
                          <Button variant="outline">Skip Next Box</Button>
                          <Button variant="outline">Pause Subscription</Button>
                          <Button variant="destructive">Cancel Subscription</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="typography-heading text-text-primary mb-6">Preferences</h2>
                    
                    <div className="space-y-8">
                      {/* Product Categories */}
                      <div>
                        <h3 className="font-semibold text-text-primary mb-4">Preferred Categories</h3>
                        <p className="typography-small text-text-secondary mb-4">
                          Select categories you'd like to see more of in your boxes
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {['Food & Beverage', 'Home & Living', 'Personal Care', 'Art & Decor', 'Kitchen', 'Accessories'].map((category) => (
                            <label key={category} className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={subscription.preferences.categories?.includes(category)}
                                onChange={(e) => {
                                  const current = subscription.preferences.categories || []
                                  const updated = e.target.checked
                                    ? [...current, category]
                                    : current.filter(c => c !== category)
                                  handlePreferenceUpdate('categories', updated)
                                }}
                                className="rounded border-gray-300 text-primary focus:ring-primary"
                              />
                              <span className="typography-small text-text-primary">{category}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Dietary Restrictions */}
                      <div>
                        <h3 className="font-semibold text-text-primary mb-4">Dietary Restrictions</h3>
                        <textarea
                          placeholder="Let us know about any allergies or dietary restrictions..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                          rows={3}
                        />
                      </div>

                      {/* Notification Preferences */}
                      <div>
                        <h3 className="font-semibold text-text-primary mb-4">
                          <Bell className="w-5 h-5 inline mr-2" />
                          Notifications
                        </h3>
                        <div className="space-y-3">
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="typography-small text-text-primary">Box shipment notifications</span>
                          </label>
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="typography-small text-text-primary">New maker spotlights</span>
                          </label>
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="typography-small text-text-primary">Special offers and promotions</span>
                          </label>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-gray-200">
                        <Button variant="primary">Save Preferences</Button>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}