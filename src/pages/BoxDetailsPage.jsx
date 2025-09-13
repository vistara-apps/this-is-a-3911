import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Heart, Share2 } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import ProductCard from '../components/ui/ProductCard'
import { useApp } from '../contexts/AppContext'

export default function BoxDetailsPage() {
  const { boxId } = useParams()
  const { state } = useApp()

  const box = state.boxes.find(b => b.boxId === boxId)
  const boxProducts = state.products.filter(p => box?.products?.includes(p.productId))

  if (!box) {
    return (
      <div className="py-12">
        <div className="container text-center">
          <h1 className="typography-heading text-text-primary mb-4">Box Not Found</h1>
          <p className="typography-body text-text-secondary mb-8">
            The box you're looking for doesn't exist.
          </p>
          <Button variant="primary">
            <Link to="/subscriptions">Browse Subscriptions</Link>
          </Button>
        </div>
      </div>
    )
  }

  const totalValue = boxProducts.reduce((sum, product) => sum + product.price, 0)

  return (
    <div className="py-12">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Navigation */}
          <div className="mb-8">
            <Button variant="ghost" className="mb-4">
              <Link to="/subscriptions" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Subscriptions</span>
              </Link>
            </Button>
          </div>

          {/* Box Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl overflow-hidden mb-6">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-400 text-lg">Box Image</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div>
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary font-medium">
                  {box.status === 'available' ? 'Available Now' : 'Coming Soon'}
                </span>
              </div>
              
              <h1 className="typography-display text-text-primary mb-4">{box.theme}</h1>
              <p className="typography-body text-text-secondary mb-6">{box.description}</p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">{boxProducts.length}</div>
                  <div className="typography-small text-text-secondary">Curated Products</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-1">${totalValue}</div>
                  <div className="typography-small text-text-secondary">Total Value</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 mb-8">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="font-medium text-text-primary">4.8</span>
                <span className="typography-small text-text-secondary">(124 reviews)</span>
              </div>

              <div className="space-y-4">
                <Button variant="primary" size="lg" className="w-full">
                  <Link to="/subscriptions">Get This Box with Subscription</Link>
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  Buy This Box Once - $65
                </Button>
              </div>

              <div className="mt-8 p-4 bg-accent/10 rounded-lg">
                <h3 className="font-semibold text-text-primary mb-2">💡 Pro Tip</h3>
                <p className="typography-small text-text-secondary">
                  Subscribe to get this box and future curated collections at the best value, plus free delivery!
                </p>
              </div>
            </div>
          </div>

          {/* Products in This Box */}
          <div className="mb-16">
            <h2 className="typography-heading text-text-primary mb-8">What's Inside</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {boxProducts.map((product) => (
                <ProductCard key={product.productId} product={product} showAddToCart={true} />
              ))}
            </div>
          </div>

          {/* Maker Stories */}
          <div className="mb-16">
            <h2 className="typography-heading text-text-primary mb-8">Meet the Makers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boxProducts.slice(0, 3).map((product) => {
                const supplier = state.suppliers.find(s => s.supplierId === product.supplierId)
                return (
                  <Card key={product.productId} className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                        <span className="font-bold text-primary">
                          {supplier?.name.charAt(0) || 'M'}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">{supplier?.name || 'Local Maker'}</h3>
                        <p className="typography-small text-text-secondary">{product.category}</p>
                      </div>
                    </div>
                    <p className="typography-small text-text-secondary mb-4">
                      "We're passionate about creating {product.category.toLowerCase()} that brings joy to everyday moments. Each {product.name.toLowerCase()} is handcrafted with care using traditional techniques."
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-text-primary">{product.name}</span>
                      <span className="text-primary font-bold">${product.price}</span>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mb-16">
            <h2 className="typography-heading text-text-primary mb-8">Customer Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="font-medium text-text-primary">Emily R.</span>
                </div>
                <p className="typography-small text-text-secondary mb-3">
                  "Absolutely loved this box! The honey candle is amazing and the tea blend has become my new favorite. Such thoughtful curation!"
                </p>
                <span className="typography-small text-text-secondary">2 weeks ago</span>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="font-medium text-text-primary">Michael T.</span>
                </div>
                <p className="typography-small text-text-secondary mb-3">
                  "Great way to discover local businesses! Every product was high quality and I learned about makers I never knew existed in my area."
                </p>
                <span className="typography-small text-text-secondary">1 month ago</span>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="w-4 h-4 text-gray-300" />
                  </div>
                  <span className="font-medium text-text-primary">Sarah K.</span>
                </div>
                <p className="typography-small text-text-secondary mb-3">
                  "Beautiful products and presentation. Would love to see more variety in future boxes, but overall very satisfied with the quality."
                </p>
                <span className="typography-small text-text-secondary">3 weeks ago</span>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="font-medium text-text-primary">David L.</span>
                </div>
                <p className="typography-small text-text-secondary mb-3">
                  "The perfect gift for my wife who loves supporting local businesses. She's already asking when the next box arrives!"
                </p>
                <span className="typography-small text-text-secondary">1 week ago</span>
              </Card>
            </div>
          </div>

          {/* Related Boxes */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="typography-heading text-text-primary">More Collections</h2>
              <Button variant="outline">
                <Link to="/subscriptions">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {state.boxes.filter(b => b.boxId !== boxId).slice(0, 2).map((relatedBox) => (
                <Card key={relatedBox.boxId} className="group overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="typography-heading mb-2">{relatedBox.theme}</h3>
                      <p className="typography-small opacity-90">{relatedBox.description}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                      <Link to={`/box/${relatedBox.boxId}`}>Explore Box</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}