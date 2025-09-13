import React, { useState } from 'react'
import Card from './Card'
import Button from './Button'

const SupplierOnboardingForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactEmail: '',
    phone: '',
    address: '',
    website: '',
    productCategories: [],
    businessDescription: '',
    productSamples: '',
    yearsInBusiness: '',
    socialMedia: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = [
    'Food & Beverage',
    'Home & Living',
    'Personal Care',
    'Accessories',
    'Art & Decor',
    'Kitchen',
    'Clothing',
    'Other'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCategoryChange = (category) => {
    setFormData(prev => ({
      ...prev,
      productCategories: prev.productCategories.includes(category)
        ? prev.productCategories.filter(c => c !== category)
        : [...prev.productCategories, category]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      onSubmit(formData)
      setIsSubmitting(false)
    }, 2000)
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="p-6">
        <h2 className="typography-heading text-text-primary mb-6">Join Our Maker Community</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Business Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-text-primary">Business Information</h3>
            
            <div>
              <label className="block typography-small font-medium text-text-primary mb-2">
                Business Name *
              </label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block typography-small font-medium text-text-primary mb-2">
                  Contact Email *
                </label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block typography-small font-medium text-text-primary mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block typography-small font-medium text-text-primary mb-2">
                Business Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <label className="block typography-small font-medium text-text-primary mb-3">
              Product Categories *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {categories.map(category => (
                <label key={category} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.productCategories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="typography-small text-text-primary">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Business Description */}
          <div>
            <label className="block typography-small font-medium text-text-primary mb-2">
              Tell us about your business *
            </label>
            <textarea
              name="businessDescription"
              value={formData.businessDescription}
              onChange={handleInputChange}
              required
              rows={4}
              placeholder="What makes your products special? What's your story?"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block typography-small font-medium text-text-primary mb-2">
                Years in Business
              </label>
              <select
                name="yearsInBusiness"
                value={formData.yearsInBusiness}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select...</option>
                <option value="less-than-1">Less than 1 year</option>
                <option value="1-3">1-3 years</option>
                <option value="3-5">3-5 years</option>
                <option value="5-10">5-10 years</option>
                <option value="more-than-10">More than 10 years</option>
              </select>
            </div>
            
            <div>
              <label className="block typography-small font-medium text-text-primary mb-2">
                Website or Social Media
              </label>
              <input
                type="url"
                name="socialMedia"
                value={formData.socialMedia}
                onChange={handleInputChange}
                placeholder="https://..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
          </Button>
        </form>
      </div>
    </Card>
  )
}

export default SupplierOnboardingForm