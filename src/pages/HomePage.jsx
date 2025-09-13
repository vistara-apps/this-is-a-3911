import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Package, Heart, Truck, Star } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import ProductCard from '../components/ui/ProductCard'
import { useApp } from '../contexts/AppContext'

export default function HomePage() {
  const { state } = useApp()

  const featuredProducts = state.products.slice(0, 6)
  const featuredBoxes = state.boxes.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-bg to-accent/10 py-20 lg:py-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="typography-display text-text-primary mb-6 leading-tight">
                Discover the Best of Your 
                <span className="text-primary"> Local Community</span>
              </h1>
              <p className="typography-body text-text-secondary mb-8 max-w-xl">
                Curated subscription boxes featuring handcrafted products from local artisans and small businesses in your area. Support your community while discovering unique treasures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg" className="group">
                  <Link to="/subscriptions" className="flex items-center space-x-2">
                    <span>Start Your Subscription</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Link to="/suppliers">Join as a Maker</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-slide-up">
              <div className="bg-surface rounded-xl shadow-modal p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="grid grid-cols-2 gap-4">
                  {featuredProducts.slice(0, 4).map((product, index) => (
                    <div key={product.productId} className="space-y-2">
                      <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                        <span className="text-gray-400 text-xs">Local Product</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-text-primary">{product.name}</h4>
                        <p className="text-xs text-text-secondary">${product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute -top-4 -right-4 bg-accent text-white px-3 py-2 rounded-full shadow-lg">
                  <span className="font-bold text-sm">LocalBox</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="typography-display text-text-primary mb-4">Why Choose LocalBox?</h2>
            <p className="typography-body text-text-secondary max-w-2xl mx-auto">
              We're more than just a subscription box - we're your gateway to discovering the incredible makers and artisans in your local community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center group hover:shadow-modal transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="typography-heading text-text-primary mb-4">Curated with Care</h3>
              <p className="typography-body text-text-secondary">
                Every product is hand-selected from local artisans who pour their passion into creating unique, high-quality items.
              </p>
            </Card>

            <Card className="p-8 text-center group hover:shadow-modal transition-all duration-300">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                <Package className="w-8 h-8 text-accent" />
              </div>
              <h3 className="typography-heading text-text-primary mb-4">Themed Discovery</h3>
              <p className="typography-body text-text-secondary">
                Each box tells a story with thoughtfully curated themes that celebrate different aspects of local craftsmanship.
              </p>
            </Card>

            <Card className="p-8 text-center group hover:shadow-modal transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="typography-heading text-text-primary mb-4">Local Delivery</h3>
              <p className="typography-body text-text-secondary">
                Fast, reliable delivery from your local community, reducing environmental impact while supporting local economy.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Boxes Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="typography-display text-text-primary mb-2">Featured Collections</h2>
              <p className="typography-body text-text-secondary">
                Discover our latest curated boxes filled with local treasures
              </p>
            </div>
            <Button variant="outline">
              <Link to="/subscriptions">View All</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBoxes.map((box) => (
              <Card key={box.boxId} className="group overflow-hidden">
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="typography-heading mb-2">{box.theme}</h3>
                    <p className="typography-small opacity-90">{box.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="typography-small text-text-secondary">
                      {box.products?.length || 4} products included
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="typography-small font-medium">4.8</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Link to={`/box/${box.boxId}`}>Explore Box</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="typography-display text-text-primary mb-4">Local Favorites</h2>
            <p className="typography-body text-text-secondary max-w-2xl mx-auto">
              Get a taste of what's inside our boxes with these popular products from local makers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.productId} 
                product={product}
                showAddToCart={true}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="primary" size="lg">
              <Link to="/subscriptions">Start Your Subscription</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Discover Local Treasures?</h2>
            <p className="text-xl opacity-90 mb-8">
              Join thousands of subscribers who are already supporting their local community and discovering amazing artisan products every month.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                <Link to="/subscriptions">Choose Your Plan</Link>
              </Button>
              <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white/10">
                <Link to="/suppliers">Become a Maker Partner</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}