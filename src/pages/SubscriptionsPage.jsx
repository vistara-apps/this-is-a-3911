import React, { useState } from 'react'
import { Check, Star, Gift } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import SubscriptionTierCard from '../components/ui/SubscriptionTierCard'
import { useApp } from '../contexts/AppContext'

export default function SubscriptionsPage() {
  const { state, dispatch } = useApp()
  const [selectedTier, setSelectedTier] = useState(null)
  const [billingCycle, setBillingCycle] = useState('monthly')

  const handleTierSelect = (tier) => {
    setSelectedTier(tier)
  }

  const handleSubscribe = () => {
    if (selectedTier) {
      const subscription = {
        subscriptionId: `sub-${Date.now()}`,
        userId: 'user-001',
        tier: selectedTier.id,
        startDate: new Date().toISOString().split('T')[0],
        nextRenewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        isActive: true,
        preferences: {}
      }
      
      dispatch({ type: 'SET_SUBSCRIPTION', payload: subscription })
      alert(`Successfully subscribed to ${selectedTier.name}!`)
    }
  }

  const adjustedTiers = state.subscriptionTiers.map(tier => ({
    ...tier,
    price: billingCycle === 'quarterly' ? Math.round(tier.price * 3 * 0.9) : tier.price
  }))

  return (
    <div className="py-12">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="typography-display text-text-primary mb-4">
            Choose Your LocalBox Experience
          </h1>
          <p className="typography-body text-text-secondary max-w-2xl mx-auto mb-8">
            Select the perfect subscription plan to start discovering amazing local products. All plans include free local delivery and can be paused or cancelled anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
                billingCycle === 'quarterly'
                  ? 'bg-white text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Quarterly
              <span className="absolute -top-2 -right-1 bg-accent text-white text-xs px-1.5 py-0.5 rounded-full">
                10% off
              </span>
            </button>
          </div>
        </div>

        {/* Subscription Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {adjustedTiers.map((tier) => (
            <SubscriptionTierCard
              key={tier.id}
              tier={tier}
              onSelect={handleTierSelect}
              selected={selectedTier?.id === tier.id}
            />
          ))}
        </div>

        {/* Selected Plan Summary */}
        {selectedTier && (
          <Card className="max-w-2xl mx-auto mb-16" variant="featured">
            <div className="p-8">
              <div className="text-center mb-6">
                <h3 className="typography-heading text-text-primary mb-2">
                  Ready to start with {selectedTier.name}?
                </h3>
                <p className="typography-body text-text-secondary">
                  Your first box will be delivered within 5-7 business days
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-3">
                  <h4 className="font-semibold text-text-primary">What you'll get:</h4>
                  <ul className="space-y-2">
                    {selectedTier.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span className="typography-small text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-text-primary">Plan details:</h4>
                  <div className="space-y-2 typography-small text-text-secondary">
                    <div className="flex justify-between">
                      <span>Plan:</span>
                      <span className="font-medium">{selectedTier.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="font-medium">
                        ${selectedTier.price}{billingCycle === 'quarterly' ? '/quarter' : '/month'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Billing:</span>
                      <span className="font-medium capitalize">{billingCycle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery:</span>
                      <span className="font-medium">Free local delivery</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button variant="primary" size="lg" className="w-full" onClick={handleSubscribe}>
                Start My Subscription - ${selectedTier.price}{billingCycle === 'quarterly' ? '/quarter' : '/month'}
              </Button>
            </div>
          </Card>
        )}

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Curated Quality</h3>
            <p className="typography-small text-text-secondary">
              Every product is personally tested and approved by our curation team
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Surprise & Delight</h3>
            <p className="typography-small text-text-secondary">
              Discover new favorites with carefully themed boxes that tell a story
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Flexible Plans</h3>
            <p className="typography-small text-text-secondary">
              Pause, skip, or cancel anytime. No long-term commitments required
            </p>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="typography-heading text-text-primary text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-2">
                When will I receive my first box?
              </h3>
              <p className="typography-small text-text-secondary">
                Your first LocalBox will be shipped within 5-7 business days of subscribing. After that, you'll receive a new box monthly (or according to your selected frequency).
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-2">
                Can I customize my box contents?
              </h3>
              <p className="typography-small text-text-secondary">
                While our boxes are pre-curated for the best discovery experience, Premium subscribers can set preferences for categories they'd like to see more or less of.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-2">
                What if I don't like something in my box?
              </h3>
              <p className="typography-small text-text-secondary">
                We stand behind every product we curate. If you're not satisfied with any item, contact us within 30 days and we'll make it right with store credit or a replacement.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-text-primary mb-2">
                How do I support local makers?
              </h3>
              <p className="typography-small text-text-secondary">
                Every purchase directly supports local artisans and small businesses. We ensure fair compensation for makers and feature their stories in each box.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}