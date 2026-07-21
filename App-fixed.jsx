import React, { useState, useEffect } from 'react';
import { ShoppingCart, MessageCircle, Star, Zap, Droplet, Dumbbell } from 'lucide-react';

export default function PremiumProducts() {
  const [scrollY, setScrollY] = useState(0);
  const [cart, setCart] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Premium Dumbbell Water Bottle 1500ml",
      price: 2499,
      originalPrice: 3499,
      rating: 4.8,
      reviews: 320,
      capacity: "1500ml",
      material: "Durable Plastic",
      features: ["Ergonomic Grip", "Leak-Proof", "Portable", "Stylish Design"],
      image: "🏋️",
      color: "Black & Gold"
    },
    {
      id: 2,
      name: "Gym Edition Dumbbell Water Bottle",
      price: 1999,
      originalPrice: 2999,
      rating: 4.7,
      reviews: 245,
      capacity: "1500ml",
      material: "Premium Plastic",
      features: ["Anti-Slip Grip", "BPA-Free", "Fitness Tracker Ready", "Dual Handles"],
      image: "💪",
      color: "Silver & Black"
    },
    {
      id: 3,
      name: "Ultimate Fitness Hydration Bottle",
      price: 2799,
      originalPrice: 3999,
      rating: 4.9,
      reviews: 412,
      capacity: "1500ml",
      material: "Industrial Grade",
      features: ["Temperature Resistant", "360° Rotation Lid", "Measurement Markings", "Premium Finish"],
      image: "🎯",
      color: "Titanium"
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const whatsappLink = "https://wa.me/923345678900?text=Hi%20I%27m%20interested%20in%20Premium%20Products%20Dumbbell%20Water%20Bottles";

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden min-h-screen">
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse">
          ✓ Added to cart! ({cart.length})
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md z-40 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex items-center gap-2">
            <Dumbbell size={28} /> Premium Products
          </div>
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
          >
            Shop Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full text-cyan-400 text-sm font-semibold">
                🏆 Premium Quality Guaranteed
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Elevate Your <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Fitness</span> Game
              </h1>
              <p className="text-xl text-gray-300">
                Experience the perfect blend of style and functionality for your workouts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={24} /> Explore Collection
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-green-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle size={24} /> Message Us
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {[
                { value: '50K+', label: 'Happy Customers' },
                { value: '4.8★', label: 'Average Rating' },
                { value: '24H', label: 'Fast Delivery' }
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 bg-slate-700/50 rounded-lg border border-slate-600/50">
                  <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="relative h-96 flex items-center justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-3xl border-2 border-cyan-500/50 flex items-center justify-center">
                <div className="text-9xl animate-bounce">🏋️</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Our Collection</h2>
            <p className="text-gray-400 text-lg">
              Premium dumbbell water bottles for fitness enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl border border-slate-600/50 overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:scale-105 p-6 space-y-4"
              >
                <div className="text-6xl mb-4">{product.image}</div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{product.name}</h3>
                  <p className="text-sm text-gray-400">{product.color}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-400">({product.reviews})</span>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold">Capacity:</span> {product.capacity}
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold">Material:</span> {product.material}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-600/50">
                  <span className="text-3xl font-bold text-cyan-400">₨{product.price.toLocaleString()}</span>
                  <span className="text-lg text-gray-500 line-through">₨{product.originalPrice.toLocaleString()}</span>
                  <span className="ml-auto bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm font-bold">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </div>

                {/* Buttons */}
                <div className="space-y-3 pt-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                  >
                    <ShoppingCart size={20} className="inline mr-2" /> Add to Cart
                  </button>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-green-600/20 border border-green-600/50 rounded-lg font-bold hover:bg-green-600/30 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} /> Inquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Why Choose Premium Products?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🔒', title: 'Guaranteed Quality', desc: 'Industry-leading standards' },
              { icon: '🚚', title: 'Fast Delivery', desc: '24-48 hours nationwide' },
              { icon: '💯', title: 'Money Back', desc: '30-day guarantee' },
              { icon: '🛡️', title: '2-Year Warranty', desc: 'Complete protection' }
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-slate-700/30 border border-slate-600/50 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-8 bg-gradient-to-r from-slate-700/50 via-cyan-600/20 to-slate-700/50 rounded-2xl border border-cyan-500/30 p-12">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to Upgrade Your Fitness?</h2>
          <p className="text-xl text-gray-300">
            Join thousands of satisfied customers enjoying premium hydration solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all"
            >
              Shop Now
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-green-500/50 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} /> WhatsApp Support
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-gray-400 text-sm">
          <p>&copy; 2024 Premium Products. All rights reserved. | Built for fitness enthusiasts</p>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 z-40 animate-pulse"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
      `}</style>
    </div>
  );
}
