import React from 'react'
import Card from './Card'
import Button from './Button'
import { useApp } from '../../contexts/AppContext'

const ProductCard = ({ product, variant = 'default', showAddToCart = false }) => {
  const { dispatch } = useApp()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch({ type: 'ADD_TO_CART', payload: product })
  }

  const compactMode = variant === 'compact'

  return (
    <Card className={`group ${compactMode ? 'flex' : ''}`}>
      <div className={`${compactMode ? 'w-24 h-24 flex-shrink-0' : 'aspect-square'} bg-gray-100 overflow-hidden`}>
        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
          <span className="text-gray-400 text-xs">Image</span>
        </div>
      </div>
      
      <div className={`p-4 ${compactMode ? 'flex-1' : ''}`}>
        <h3 className={`font-semibold text-text-primary group-hover:text-primary transition-colors ${compactMode ? 'text-sm' : 'text-base'}`}>
          {product.name}
        </h3>
        
        {!compactMode && (
          <p className="typography-small text-text-secondary mt-1 line-clamp-2">
            {product.description}
          </p>
        )}
        
        <div className={`flex items-center justify-between ${compactMode ? 'mt-1' : 'mt-3'}`}>
          <span className={`font-bold text-primary ${compactMode ? 'text-sm' : 'text-lg'}`}>
            ${product.price}
          </span>
          
          {showAddToCart && !compactMode && (
            <Button 
              size="sm" 
              variant="outline"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
          )}
        </div>
        
        {!compactMode && (
          <div className="mt-2">
            <span className="typography-small text-text-secondary">
              {product.category}
            </span>
          </div>
        )}
      </div>
    </Card>
  )
}

export default ProductCard