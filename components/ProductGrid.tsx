'use client'

import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { useCartStore } from '@/store/cartStore'

const products = [
  {
    id: 'gift-box-1',
    name: 'Elegance Gift Box',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'gift-box' as const,
    description: 'A complete jewelry set featuring a delicate necklace, elegant earrings, and a stunning ring - perfect for special occasions.'
  },
  {
    id: 'necklace-1',
    name: 'Pearl Cascade Necklace',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'necklace' as const,
    description: 'A timeless pearl necklace that adds sophistication to any outfit.'
  },
  {
    id: 'earrings-1',
    name: 'Diamond Stud Earrings',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'earrings' as const,
    description: 'Classic diamond stud earrings that sparkle with every movement.'
  },
  {
    id: 'ring-1',
    name: 'Emerald Promise Ring',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'ring' as const,
    description: 'A beautiful emerald ring that symbolizes love and commitment.'
  },
  {
    id: 'gift-box-2',
    name: 'Royal Collection Box',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1596944924616-7b384eaec7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'gift-box' as const,
    description: 'Our premium collection featuring the finest pieces in an elegant presentation box.'
  },
  {
    id: 'necklace-2',
    name: 'Gold Chain Necklace',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'necklace' as const,
    description: 'A versatile gold chain necklace perfect for layering or wearing alone.'
  }
]

export default function ProductGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Our Featured Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium jewelry pieces, 
            each crafted with exceptional attention to detail.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/products"
            className="btn-primary inline-block"
          >
            View All Products
          </a>
        </motion.div>
      </div>
    </section>
  )
}
