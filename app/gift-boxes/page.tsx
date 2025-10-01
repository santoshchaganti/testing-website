'use client'

import { useState } from 'react'
import Image from 'next/image'
import ProductCard from '@/components/ProductCard'

const giftBoxes = [
  {
    id: 'gift-box-1',
    name: 'Elegance Gift Box',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'gift-box' as const,
    description: 'A complete jewelry set featuring a delicate necklace, elegant earrings, and a stunning ring - perfect for special occasions.'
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
    id: 'gift-box-3',
    name: 'Romance Gift Set',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'gift-box' as const,
    description: 'A romantic jewelry collection perfect for anniversaries and special moments.'
  },
  {
    id: 'gift-box-4',
    name: 'Classic Gift Box',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    type: 'gift-box' as const,
    description: 'Timeless pieces that will never go out of style, beautifully presented in our signature gift box.'
  }
]

export default function GiftBoxesPage() {
  const [selectedBox, setSelectedBox] = useState(giftBoxes[0])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Gift Boxes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our carefully curated gift boxes contain a beautiful necklace, elegant earrings, 
            and a stunning ring - perfect for any special occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Gift Box Preview */}
          <div className="card p-8">
            <div className="relative aspect-square mb-6">
              <Image
                src={selectedBox.image}
                alt={selectedBox.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-2">
              {selectedBox.name}
            </h2>
            <p className="text-gray-600 mb-4">
              {selectedBox.description}
            </p>
            <div className="text-3xl font-bold text-rose-600 mb-6">
              ${selectedBox.price}
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gold-400 rounded-full"></div>
                <span className="text-gray-700">Premium Necklace</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-rose-400 rounded-full"></div>
                <span className="text-gray-700">Elegant Earrings</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gold-500 rounded-full"></div>
                <span className="text-gray-700">Stunning Ring</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                <span className="text-gray-700">Luxury Gift Box</span>
              </div>
            </div>
          </div>

          {/* Gift Box Options */}
          <div>
            <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-6">
              Choose Your Gift Box
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {giftBoxes.map((box) => (
                <div
                  key={box.id}
                  className={`card p-4 cursor-pointer transition-all duration-200 ${
                    selectedBox.id === box.id
                      ? 'ring-2 ring-rose-500 bg-rose-50'
                      : 'hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedBox(box)}
                >
                  <div className="relative aspect-square mb-3">
                    <Image
                      src={box.image}
                      alt={box.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {box.name}
                  </h4>
                  <p className="text-lg font-bold text-rose-600">
                    ${box.price}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <button className="w-full btn-primary">
                Add to Cart - ${selectedBox.price}
              </button>
              <button className="w-full btn-outline">
                Customize Gift Box
              </button>
            </div>

            <div className="mt-8 p-6 bg-rose-50 rounded-lg">
              <h4 className="font-semibold text-rose-900 mb-2">
                What's Included
              </h4>
              <ul className="text-rose-800 space-y-1 text-sm">
                <li>• Beautiful necklace in your choice of style</li>
                <li>• Matching earrings</li>
                <li>• Coordinating ring</li>
                <li>• Luxury gift box with satin lining</li>
                <li>• Gift message card</li>
                <li>• Free gift wrapping</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
