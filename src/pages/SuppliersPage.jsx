import React, { useState } from 'react'
import { Heart, TrendingUp, Users, MapPin, CheckCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import SupplierOnboardingForm from '../components/ui/SupplierOnboardingForm'
import { useApp } from '../contexts/AppContext'

export default function SuppliersPage() {
  const { state } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleFormSubmit = (formData) => {
    console.log('Supplier application submitted:', formData)
    setSubmitted(true)
    setShowForm(false)
  }

  const approvedSuppliers = state.suppliers.filter(supplier => supplier.onboardedStatus === 'APPROVED')

  return (
    <div className="py-12">
      <div className="container">
        {!showForm && !submitted ? (
          <>
            {/* Hero Section */}
            <div className="text-center mb-16">
              <h1 className="typography-display text-text-primary mb-4">
                Join Our Community of Local Makers
              </h1>
              <p className="typography-body text-text-secondary max-w-3xl mx-auto mb-8">
                Partner with LocalBox to reach new customers and grow your business. We're looking for passionate artisans and small businesses who create unique, high-quality products.
              </p>
              <Button variant="primary" size="lg" onClick={() => setShowForm(true)}>
                Apply to Become a Partner
              </Button>
            </div>

            {/* Benefits Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="typography-heading text-text-primary mb-4">Grow Your Sales</h3>
                <p className="typography-body text-text-secondary">
                  Reach hundreds of local customers every month who are excited to discover and support local businesses.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <h3 className="typography-heading text-text-primary mb-4">Share Your Story</h3>
                <p className="typography-body text-text-secondary">
                  We feature your business story, mission, and craftsmanship in our boxes and marketing materials.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="typography-heading text-text-primary mb-4">Build Community</h3>
                <p className="typography-body text-text-secondary">
                  Connect with other local makers and participate in community events and collaborations.
                </p>
              </Card>
            </div>

            {/* How It Works */}
            <div className="mb-16">
              <h2 className="typography-display text-text-primary text-center mb-12">
                How Partnership Works
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    1
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Apply</h3>
                  <p className="typography-small text-text-secondary">
                    Submit your application with business details and product samples
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    2
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Review</h3>
                  <p className="typography-small text-text-secondary">
                    Our team reviews your application and product quality
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    3
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Onboard</h3>
                  <p className="typography-small text-text-secondary">
                    Get access to our supplier portal and list your products
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    4
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Featured</h3>
                  <p className="typography-small text-text-secondary">
                    Your products are featured in themed boxes and sold to subscribers
                  </p>
                </div>
              </div>
            </div>

            {/* Partner Requirements */}
            <Card className="mb-16">
              <div className="p-8">
                <h2 className="typography-heading text-text-primary mb-6 text-center">
                  Partner Requirements
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-text-primary mb-4">What We Look For:</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Local businesses within 50 miles of delivery area
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          High-quality, handcrafted or artisanal products
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Ability to fulfill orders reliably and on time
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Commitment to sustainable and ethical practices
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary mb-4">Partnership Benefits:</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Fair wholesale pricing with prompt payments
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Marketing support and brand storytelling
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Access to customer feedback and insights
                        </span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">
                          Opportunity for exclusive product launches
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Current Partners */}
            <div className="mb-16">
              <h2 className="typography-heading text-text-primary text-center mb-8">
                Meet Some of Our Partners
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {approvedSuppliers.slice(0, 8).map((supplier) => (
                  <Card key={supplier.supplierId} className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-bold text-primary text-lg">
                        {supplier.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-text-primary mb-2">{supplier.name}</h3>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {supplier.productCategories.map((category, index) => (
                        <span 
                          key={index}
                          className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary to-accent text-white rounded-xl p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Join Our Community?</h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Take the first step towards growing your business and connecting with customers who value local craftsmanship.
              </p>
              <Button variant="secondary" size="lg" onClick={() => setShowForm(true)}>
                Start Your Application
              </Button>
            </div>
          </>
        ) : submitted ? (
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="typography-display text-text-primary mb-4">
              Application Submitted!
            </h1>
            <p className="typography-body text-text-secondary mb-8">
              Thank you for your interest in partnering with LocalBox. We've received your application and will review it within 3-5 business days. Our team will contact you at the email address you provided.
            </p>
            <div className="space-y-4">
              <h3 className="font-semibold text-text-primary">What happens next?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <Card className="p-4">
                  <h4 className="font-medium text-text-primary mb-2">1. Review</h4>
                  <p className="typography-small text-text-secondary">
                    Our team reviews your application and product samples
                  </p>
                </Card>
                <Card className="p-4">
                  <h4 className="font-medium text-text-primary mb-2">2. Interview</h4>
                  <p className="typography-small text-text-secondary">
                    If approved, we'll schedule a brief video call to discuss partnership
                  </p>
                </Card>
                <Card className="p-4">
                  <h4 className="font-medium text-text-primary mb-2">3. Onboarding</h4>
                  <p className="typography-small text-text-secondary">
                    Get access to our supplier portal and start listing products
                  </p>
                </Card>
              </div>
            </div>
            <div className="mt-8">
              <Button variant="outline" onClick={() => {setSubmitted(false); setShowForm(false)}}>
                Back to Partners Page
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-center mb-8">
              <h1 className="typography-display text-text-primary mb-4">
                Apply to Become a Partner
              </h1>
              <p className="typography-body text-text-secondary max-w-2xl mx-auto">
                Tell us about your business and products. We'll review your application and get back to you within 3-5 business days.
              </p>
            </div>
            
            <SupplierOnboardingForm onSubmit={handleFormSubmit} />
            
            <div className="text-center mt-8">
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Back to Partners Page
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}