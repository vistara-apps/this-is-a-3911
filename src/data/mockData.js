export const mockData = {
  subscriptionTiers: [
    {
      id: 'essentials',
      name: 'Local Essentials',
      price: 45,
      description: 'Perfect for discovering everyday local favorites',
      features: ['4-6 curated products', 'Monthly delivery', 'Local maker profiles', 'Surprise seasonal items'],
      popular: false
    },
    {
      id: 'showcase',
      name: 'Artisan Showcase',
      price: 65,
      description: 'Premium selection of handcrafted treasures',
      features: ['6-8 premium products', 'Monthly delivery', 'Exclusive maker interviews', 'Early access to limited items', 'Personalized notes'],
      popular: true
    },
    {
      id: 'community',
      name: 'Community Explorer',
      price: 85,
      description: 'The ultimate local discovery experience',
      features: ['8-10 exclusive products', 'Bi-weekly delivery', 'Virtual maker meetups', 'Custom curation options', 'Priority customer support'],
      popular: false
    }
  ],

  boxes: [
    {
      boxId: 'box-001',
      theme: 'Cozy Evening In',
      description: 'Everything you need for a perfect night at home',
      createdDate: '2024-01-15',
      status: 'available',
      imageUrl: '/api/placeholder/400/300',
      products: ['prod-001', 'prod-002', 'prod-003', 'prod-004']
    },
    {
      boxId: 'box-002',
      theme: 'Local Pantry Essentials',
      description: 'Stock your kitchen with local favorites',
      createdDate: '2024-01-10',
      status: 'available',
      imageUrl: '/api/placeholder/400/300',
      products: ['prod-005', 'prod-006', 'prod-007', 'prod-008']
    },
    {
      boxId: 'box-003',
      theme: 'Handcrafted Gifts',
      description: 'Unique presents made with love',
      createdDate: '2024-01-05',
      status: 'available',
      imageUrl: '/api/placeholder/400/300',
      products: ['prod-009', 'prod-010', 'prod-011', 'prod-012']
    }
  ],

  products: [
    {
      productId: 'prod-001',
      supplierId: 'supplier-001',
      name: 'Artisan Honey Candle',
      description: 'Hand-poured beeswax candle with local lavender',
      imageUrl: '/api/placeholder/200/200',
      price: 18,
      category: 'Home & Living',
      inventoryCount: 45
    },
    {
      productId: 'prod-002',
      supplierId: 'supplier-002',
      name: 'Local Herb Tea Blend',
      description: 'Calming chamomile and mint from local farms',
      imageUrl: '/api/placeholder/200/200',
      price: 12,
      category: 'Food & Beverage',
      inventoryCount: 67
    },
    {
      productId: 'prod-003',
      supplierId: 'supplier-001',
      name: 'Handwoven Throw Blanket',
      description: 'Soft wool throw in natural earth tones',
      imageUrl: '/api/placeholder/200/200',
      price: 89,
      category: 'Home & Living',
      inventoryCount: 12
    },
    {
      productId: 'prod-004',
      supplierId: 'supplier-003',
      name: 'Craft Dark Chocolate',
      description: 'Small-batch 70% dark chocolate with sea salt',
      imageUrl: '/api/placeholder/200/200',
      price: 8,
      category: 'Food & Beverage',
      inventoryCount: 134
    },
    {
      productId: 'prod-005',
      supplierId: 'supplier-004',
      name: 'Sourdough Starter Kit',
      description: 'Everything needed to start baking artisan bread',
      imageUrl: '/api/placeholder/200/200',
      price: 25,
      category: 'Food & Beverage',
      inventoryCount: 28
    },
    {
      productId: 'prod-006',
      supplierId: 'supplier-002',
      name: 'Infused Olive Oil',
      description: 'Cold-pressed with rosemary and garlic',
      imageUrl: '/api/placeholder/200/200',
      price: 16,
      category: 'Food & Beverage',
      inventoryCount: 89
    },
    {
      productId: 'prod-007',
      supplierId: 'supplier-005',
      name: 'Ceramic Coffee Mug',
      description: 'Hand-thrown pottery with unique glaze',
      imageUrl: '/api/placeholder/200/200',
      price: 32,
      category: 'Home & Living',
      inventoryCount: 23
    },
    {
      productId: 'prod-008',
      supplierId: 'supplier-003',
      name: 'Artisan Jam Trio',
      description: 'Three seasonal fruit jams in small batches',
      imageUrl: '/api/placeholder/200/200',
      price: 24,
      category: 'Food & Beverage',
      inventoryCount: 56
    },
    {
      productId: 'prod-009',
      supplierId: 'supplier-006',
      name: 'Leather Journal',
      description: 'Hand-stitched notebook with recycled paper',
      imageUrl: '/api/placeholder/200/200',
      price: 45,
      category: 'Accessories',
      inventoryCount: 34
    },
    {
      productId: 'prod-010',
      supplierId: 'supplier-001',
      name: 'Natural Soap Set',
      description: 'Three bars of handmade soap with essential oils',
      imageUrl: '/api/placeholder/200/200',
      price: 22,
      category: 'Personal Care',
      inventoryCount: 78
    },
    {
      productId: 'prod-011',
      supplierId: 'supplier-007',
      name: 'Wooden Cutting Board',
      description: 'Handcrafted from sustainable local hardwood',
      imageUrl: '/api/placeholder/200/200',
      price: 68,
      category: 'Kitchen',
      inventoryCount: 15
    },
    {
      productId: 'prod-012',
      supplierId: 'supplier-008',
      name: 'Botanical Print Set',
      description: 'Three hand-illustrated local plant prints',
      imageUrl: '/api/placeholder/200/200',
      price: 36,
      category: 'Art & Decor',
      inventoryCount: 42
    }
  ],

  suppliers: [
    {
      supplierId: 'supplier-001',
      name: 'Meadowbrook Crafts',
      contactInfo: 'sarah@meadowbrookcrafts.com',
      productCategories: ['Home & Living', 'Personal Care'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-002',
      name: 'Valley Farm Co-op',
      contactInfo: 'orders@valleyfarmcoop.com',
      productCategories: ['Food & Beverage'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-003',
      name: 'Sweetridge Chocolates',
      contactInfo: 'hello@sweetridge.com',
      productCategories: ['Food & Beverage'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-004',
      name: 'Artisan Bread Works',
      contactInfo: 'info@artisanbreadworks.com',
      productCategories: ['Food & Beverage'],
      onboardedStatus: 'PENDING'
    },
    {
      supplierId: 'supplier-005',
      name: 'Clay & Fire Studio',
      contactInfo: 'studio@clayandfire.com',
      productCategories: ['Home & Living', 'Kitchen'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-006',
      name: 'Heritage Leatherworks',
      contactInfo: 'contact@heritageleather.com',
      productCategories: ['Accessories'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-007',
      name: 'Timber & Grain',
      contactInfo: 'orders@timberandgrain.com',
      productCategories: ['Kitchen', 'Home & Living'],
      onboardedStatus: 'APPROVED'
    },
    {
      supplierId: 'supplier-008',
      name: 'Wildflower Illustrations',
      contactInfo: 'art@wildflowerillustrations.com',
      productCategories: ['Art & Decor'],
      onboardedStatus: 'APPROVED'
    }
  ],

  orders: [
    {
      orderId: 'order-001',
      userId: 'user-001',
      boxId: 'box-001',
      orderDate: '2024-01-20',
      deliveryAddress: '123 Main St, Portland, OR 97201',
      status: 'delivered',
      totalAmount: 65
    },
    {
      orderId: 'order-002',
      userId: 'user-001',
      boxId: 'box-002',
      orderDate: '2024-01-15',
      deliveryAddress: '123 Main St, Portland, OR 97201',
      status: 'in_transit',
      totalAmount: 65
    }
  ]
}