import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Package, Users, User, Home } from 'lucide-react'
import Button from '../ui/Button'

export default function AppShell({ children, variant = 'default' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Subscriptions', href: '/subscriptions', icon: Package },
    { name: 'For Makers', href: '/suppliers', icon: Users },
    { name: 'Account', href: '/account', icon: User },
  ]

  const isActive = (href) => location.pathname === href

  return (
    <div className={`min-h-screen bg-bg ${variant === 'transparent' ? 'bg-transparent' : ''}`}>
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-card">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="typography-heading text-text-primary">LocalBox</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="primary" size="sm">
                Get Started
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-surface">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="pt-4">
                <Button variant="primary" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={`${variant === 'withSidebar' ? 'flex' : ''}`}>
        {variant === 'withSidebar' && (
          <aside className="hidden lg:block w-64 bg-surface border-r border-gray-200 min-h-screen p-6">
            {/* Sidebar content would go here */}
          </aside>
        )}
        <div className={`flex-1 ${variant === 'withSidebar' ? 'lg:pl-6' : ''}`}>
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="typography-heading text-text-primary">LocalBox</span>
              </Link>
              <p className="typography-body text-text-secondary max-w-md">
                Discover and deliver the best of your local community through curated subscription boxes featuring products from local artisans and small businesses.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Company</h3>
              <ul className="space-y-2 text-text-secondary">
                <li><Link to="/about" className="hover:text-text-primary">About</Link></li>
                <li><Link to="/contact" className="hover:text-text-primary">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-text-primary">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Support</h3>
              <ul className="space-y-2 text-text-secondary">
                <li><Link to="/help" className="hover:text-text-primary">Help Center</Link></li>
                <li><Link to="/shipping" className="hover:text-text-primary">Shipping</Link></li>
                <li><Link to="/returns" className="hover:text-text-primary">Returns</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-text-secondary">
            <p>&copy; 2024 LocalBox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}