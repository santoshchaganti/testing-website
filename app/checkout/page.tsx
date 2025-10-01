import CheckoutForm from '@/components/CheckoutForm'

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Checkout
          </h1>
          <p className="text-xl text-gray-600">
            Complete your order to receive your beautiful jewelry
          </p>
        </div>
        <CheckoutForm />
      </div>
    </div>
  )
}
