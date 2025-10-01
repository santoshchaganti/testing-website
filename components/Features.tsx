'use client'

import { motion } from 'framer-motion'
import { 
  TruckIcon, 
  ShieldCheckIcon, 
  HeartIcon, 
  StarIcon 
} from '@heroicons/react/24/outline'

const features = [
  {
    icon: TruckIcon,
    title: 'Free Shipping',
    description: 'Free shipping on all orders over $100. Fast and reliable delivery worldwide.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Secure Payment',
    description: 'Your payment information is safe with our secure checkout process.'
  },
  {
    icon: HeartIcon,
    title: 'Gift Wrapping',
    description: 'Beautiful gift wrapping available for all items. Perfect for special occasions.'
  },
  {
    icon: StarIcon,
    title: 'Premium Quality',
    description: 'All our jewelry pieces are crafted with the finest materials and attention to detail.'
  }
]

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Why Choose Gem Jewelry?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to providing you with the best shopping experience and highest quality jewelry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-6 group-hover:bg-rose-200 transition-colors duration-300">
                <feature.icon className="h-8 w-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
