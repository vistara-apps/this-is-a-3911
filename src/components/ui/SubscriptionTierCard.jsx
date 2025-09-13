import React from 'react'
import Card from './Card'
import Button from './Button'
import { Check, Star } from 'lucide-react'

const SubscriptionTierCard = ({ tier, onSelect, selected = false }) => {
  const variant = tier.popular ? 'featured' : selected ? 'elevated' : 'default'

  return (
    <Card variant={variant} className="relative p-6">
      {tier.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-accent text-white px-3 py-1 rounded-full flex items-center space-x-1">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-medium">Most Popular</span>
          </div>
        </div>
      )}
      
      <div className="text-center mb-6">
        <h3 className="typography-heading text-text-primary mb-2">{tier.name}</h3>
        <div className="flex items-baseline justify-center mb-2">
          <span className="text-4xl font-bold text-primary">${tier.price}</span>
          <span className="text-text-secondary ml-1">/month</span>
        </div>
        <p className="typography-small text-text-secondary">{tier.description}</p>
      </div>
      
      <ul className="space-y-3 mb-8">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <span className="typography-small text-text-primary">{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button 
        variant={tier.popular ? 'primary' : 'outline'} 
        className="w-full"
        onClick={() => onSelect(tier)}
      >
        {selected ? 'Selected' : 'Choose Plan'}
      </Button>
    </Card>
  )
}

export default SubscriptionTierCard