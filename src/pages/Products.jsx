import React, { useState } from 'react';
import { Search, Filter, Star, ShoppingCart, Eye, Heart, Award } from 'lucide-react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products', count: 50, icon: '🏆' },
    { id: 'beauty', name: 'Beauty & Salon', count: 15, icon: '💄' },
    { id: 'medical', name: 'Medical & Healthcare', count: 12, icon: '🏥' },
    { id: 'hotel', name: 'Hotel & Hospitality', count: 10, icon: '🏨' },
    { id: 'spa', name: 'Spa & Wellness', count: 8, icon: '🧘' },
    { id: 'home', name: 'Home Care', count: 5, icon: '🏠' }
  ];

  const products = [
    {
      id: 1,
      name: "Premium Disposable Face Masks (50 Pack)",
      category: 'medical',
      price: "AED 25.00",
      originalPrice: "AED 35.00",
      image: "https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 127,
      description: "Premium 3-layer disposable face masks with comfortable ear loops and superior filtration",
      badge: "Best Seller",
      features: ["3-Layer Protection", "Comfortable Fit", "Medical Grade"]
    },
    {
      id: 2,
      name: "Luxury Disposable Hair Towels (100 Pack)",
      category: 'beauty',
      price: "AED 45.00",
      originalPrice: "AED 60.00",
      image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 89,
      description: "Super absorbent disposable hair towels perfect for salons and spas with premium softness",
      badge: "Premium",
      features: ["Ultra Absorbent", "Salon Quality", "Eco-Friendly"]
    },
    {
      id: 3,
      name: "Premium Disposable Bed Sheets (25 Pack)",
      category: 'spa',
      price: "AED 35.00",
      originalPrice: "AED 45.00",
      image: "https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.7,
      reviews: 156,
      description: "Comfortable and hygienic disposable bed sheets for spa treatments with luxury feel",
      badge: "New",
      features: ["Hygienic", "Comfortable", "Waterproof"]
    },
    {
      id: 4,
      name: "Medical Grade Disposable Gloves (100 Pack)",
      category: 'medical',
      price: "AED 20.00",
      originalPrice: "AED 28.00",
      image: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 203,
      description: "Medical-grade nitrile disposable gloves in various sizes with superior protection",
      badge: "Medical Grade",
      features: ["Nitrile Material", "Powder-Free", "All Sizes"]
    },
    {
      id: 5,
      name: "Luxury Hotel Disposable Slippers (20 Pairs)",
      category: 'hotel',
      price: "AED 30.00",
      originalPrice: "AED 40.00",
      image: "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.6,
      reviews: 78,
      description: "Comfortable disposable slippers for hotels and spas with premium comfort and style",
      badge: "Luxury",
      features: ["Premium Comfort", "Non-Slip", "Elegant Design"]
    },
    {
      id: 6,
      name: "Professional Disposable Aprons (50 Pack)",
      category: 'beauty',
      price: "AED 28.00",
      originalPrice: "AED 38.00",
      image: "https://images.pexels.com/photos/5340280/pexels-photo-5340280.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 94,
      description: "Waterproof disposable aprons for salon and medical use with superior protection",
      badge: "Professional",
      features: ["Waterproof", "Adjustable", "Durable"]
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Best Seller': return 'bg-gold-gradient text-dark-900';
      case 'Premium': return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white';
      case 'New': return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'Medical Grade': return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white';
      case 'Luxury': return 'bg-gradient-to-r from-pink-500 to-pink-600 text-white';
      case 'Professional': return 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="bg-dark-900 text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gold-400/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center px-6 py-3 bg-gold-500/20 backdrop-blur-sm rounded-full text-gold-400 text-sm font-medium border border-gold-500/30">
              <Award className="w-4 h-4 mr-2" />
              Premium Quality • Certified Products
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Premium Products</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive range of high-quality disposable products designed for professional use across various industries with uncompromising quality standards.
            </p>
            
            {/* Enhanced Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-gold-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search premium products..."
                className="w-full pl-12 pr-6 py-4 bg-dark-800/50 backdrop-blur-sm border border-gold-500/30 rounded-2xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 text-lg"
              />
              <div className="absolute inset-0 bg-gold-gradient rounded-2xl blur opacity-0 hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories and Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col xl:flex-row gap-12">
            {/* Enhanced Sidebar - Categories */}
            <div className="xl:w-1/4">
              <div className="sticky top-32">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30">
                    <div className="flex items-center mb-8">
                      <Filter className="w-6 h-6 text-gold-400 mr-3" />
                      <h3 className="text-2xl font-bold text-white">Categories</h3>
                    </div>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 flex items-center justify-between group/btn ${
                            selectedCategory === category.id
                              ? 'bg-gold-gradient text-dark-900 shadow-lg'
                              : 'text-gray-300 hover:text-gold-400 hover:bg-gold-500/10 border border-gold-500/20 hover:border-gold-500/40'
                          }`}
                        >
                          <div className="flex items-center">
                            <span className="text-xl mr-3">{category.icon}</span>
                            <span className="font-medium">{category.name}</span>
                          </div>
                          <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                            selectedCategory === category.id
                              ? 'bg-dark-900/20 text-dark-900'
                              : 'bg-gold-500/20 text-gold-400 group-hover/btn:bg-gold-500/30'
                          }`}>
                            {category.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Products Grid */}
            <div className="xl:w-3/4">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {selectedCategory === 'all' ? 'All Products' : 
                     categories.find(cat => cat.id === selectedCategory)?.name || 'Products'}
                  </h2>
                  <p className="text-gray-400">
                    {filteredProducts.length} premium products found
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group relative">
                    <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 rounded-3xl overflow-hidden border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300 hover:scale-105">
                      <div className="relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent"></div>
                        
                        {/* Badge */}
                        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(product.badge)}`}>
                          {product.badge}
                        </div>
                        
                        {/* Actions */}
                        <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button className="bg-dark-900/80 backdrop-blur-sm p-2 rounded-full text-gold-400 hover:text-gold-300 transition-colors duration-200">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="bg-dark-900/80 backdrop-blur-sm p-2 rounded-full text-gold-400 hover:text-gold-300 transition-colors duration-200">
                            <Heart className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Rating */}
                        <div className="absolute bottom-4 left-4 bg-dark-900/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                          <Star className="w-4 h-4 text-gold-400 fill-current" />
                          <span className="text-sm font-medium text-white">{product.rating}</span>
                          <span className="text-xs text-gray-400">({product.reviews})</span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-gold-400 transition-colors duration-300">
                          {product.name}
                        </h3>
                        
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>
                        
                        {/* Features */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {product.features.map((feature, index) => (
                            <span key={index} className="px-2 py-1 bg-gold-500/20 text-gold-400 text-xs rounded-full border border-gold-500/30">
                              {feature}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                              {product.price}
                            </div>
                            {product.originalPrice && (
                              <div className="text-sm text-gray-500 line-through">
                                {product.originalPrice}
                              </div>
                            )}
                          </div>
                          <button className="group/btn bg-gold-gradient text-dark-900 px-6 py-2 rounded-xl font-bold hover:shadow-lg hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                            <ShoppingCart className="w-4 h-4" />
                            <span>Quote</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <div className="bg-gold-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-12 h-12 text-gold-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">No products found</h3>
                  <p className="text-gray-400 text-lg">Try adjusting your search or filter criteria to find what you're looking for</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-600/90 to-gold-500/90"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-6xl font-bold text-dark-900 mb-8">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-dark-800 mb-12 leading-relaxed max-w-3xl mx-auto">
            Can't find exactly what you're looking for? Our expert team can help you source custom disposable products tailored to your specific industry needs and requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-4 bg-dark-900 text-gold-400 font-bold rounded-2xl shadow-2xl hover:shadow-dark-900/50 transition-all duration-300 hover:scale-105 border border-dark-900">
              <span className="flex items-center justify-center">
                Request Custom Quote
                <ShoppingCart className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-dark-900 text-dark-900 font-bold rounded-2xl hover:bg-dark-900/10 transition-all duration-300 backdrop-blur-sm">
              Contact Our Experts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;