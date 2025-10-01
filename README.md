# LuxeJewels - Premium Jewelry E-commerce Website

A modern, responsive e-commerce website for selling premium jewelry, featuring gift boxes containing necklaces, earrings, and rings.

## Features

### 🛍️ E-commerce Functionality
- **Product Catalog**: Beautiful jewelry collection with gift boxes and individual pieces
- **Shopping Cart**: Add, remove, and update quantities with persistent storage
- **Checkout Process**: Complete checkout flow for both registered users and guests
- **Order Management**: Create and track orders with unique order numbers

### 👤 Authentication System
- **Sign In/Sign Up**: User registration and authentication
- **Guest Checkout**: Complete purchases without creating an account
- **Session Management**: Persistent user sessions with Zustand

### 📦 Order Tracking
- **Order Tracking**: Track shipments using order numbers (guest-friendly)
- **Status Updates**: Real-time order status (pending, confirmed, shipped, delivered)
- **Order History**: View past orders and their details

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Desktop Experience**: Full-featured desktop interface
- **Modern UI**: Beautiful design with Tailwind CSS and Framer Motion

### 🎨 Design Features
- **Elegant Typography**: Playfair Display for headings, Inter for body text
- **Premium Color Scheme**: Rose and gold color palette
- **Smooth Animations**: Framer Motion for engaging interactions
- **Professional Layout**: Clean, modern design suitable for luxury jewelry

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Forms**: React Hook Form
- **Validation**: Zod

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jewelry-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── checkout/          # Checkout page
│   ├── gift-boxes/        # Gift boxes page
│   ├── order-success/     # Order confirmation
│   ├── products/          # Products listing
│   ├── track-order/       # Order tracking
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── AuthModal.tsx      # Authentication modal
│   ├── CartDrawer.tsx     # Shopping cart drawer
│   ├── CheckoutForm.tsx   # Checkout form
│   ├── Features.tsx       # Features section
│   ├── Footer.tsx         # Site footer
│   ├── Header.tsx         # Site header
│   ├── Hero.tsx           # Hero section
│   ├── ProductCard.tsx    # Product card component
│   └── ProductGrid.tsx    # Product grid layout
├── store/                 # State management
│   ├── authStore.ts       # Authentication state
│   ├── cartStore.ts       # Shopping cart state
│   └── orderStore.ts      # Order management state
└── public/                # Static assets
```

## Key Features Explained

### Gift Box System
- **Complete Sets**: Each gift box contains a necklace, earrings, and ring
- **Premium Packaging**: Beautiful presentation boxes
- **Customizable**: Options to customize gift boxes
- **Perfect Gifts**: Ideal for special occasions

### Guest Checkout
- **No Registration Required**: Complete purchases as a guest
- **Email Collection**: Collect email for order updates
- **Order Tracking**: Track orders using order number and email
- **Seamless Experience**: Streamlined checkout process

### Order Tracking
- **Order Number System**: Unique order numbers (e.g., LJ12345678)
- **Status Updates**: Track order progress through stages
- **Guest Access**: Track orders without account creation
- **Email Notifications**: Order confirmations and updates

### Responsive Design
- **Mobile Optimized**: Touch-friendly interface
- **Tablet Support**: Optimized for tablet devices
- **Desktop Enhanced**: Full desktop experience
- **Cross-Platform**: Works on all devices

## Customization

### Colors
Update the color scheme in `tailwind.config.js`:
```javascript
colors: {
  gold: { /* gold color palette */ },
  rose: { /* rose color palette */ }
}
```

### Products
Add or modify products in `components/ProductGrid.tsx`:
```typescript
const products = [
  {
    id: 'unique-id',
    name: 'Product Name',
    price: 99.99,
    image: 'image-url',
    type: 'gift-box' | 'necklace' | 'earrings' | 'ring',
    description: 'Product description'
  }
]
```

### Styling
Customize styles in `app/globals.css`:
```css
.btn-primary { /* primary button styles */ }
.btn-secondary { /* secondary button styles */ }
.card { /* card component styles */ }
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Compatible with Next.js
- **AWS**: Use AWS Amplify or EC2
- **Railway**: Simple deployment option

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**LuxeJewels** - Where elegance meets technology ✨
