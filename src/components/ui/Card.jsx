import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg overflow-hidden transition-all duration-150'
  
  const variants = {
    default: 'border border-gray-200 shadow-card',
    elevated: 'shadow-modal',
    featured: 'border-2 border-primary shadow-modal ring-1 ring-primary/20'
  }
  
  const interactiveClasses = onClick ? 'cursor-pointer hover:shadow-modal hover:-translate-y-1' : ''
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${interactiveClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card