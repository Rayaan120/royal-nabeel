import React from 'react';
import { Star, Shield, Truck, Users, ChevronRight, Check, Award, Zap, Globe, TrendingUp } from 'lucide-react';

const Home = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      business: "Luxury Spa & Wellness",
      rating: 5,
      review: "Outstanding quality disposable products! Our clients love the premium feel, and the hygiene standards are exactly what we need for our spa. Royal Nabeel has transformed our operations.",
      date: "2 weeks ago",
      avatar: "https://images.pexels.com/photos/3779448/pexels-photo-3779448.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Ahmed Al-Rashid",
      business: "Meridien Hotel Group",
      rating: 5,
      review: "Royal Nabeel has been our trusted partner for 3 years. Reliable supply, exceptional quality, and competitive prices. Their premium disposable products have elevated our guest experience significantly.",
      date: "1 month ago",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Dr. Maria Santos",
      business: "Health Care Clinic",
      rating: 5,
      review: "Professional service and top-notch disposable medical supplies. They understand our industry needs perfectly and deliver consistently high-quality products that meet all safety standards.",
      date: "3 weeks ago",
      avatar: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=100"
    }
  ];

  const stats = [
    { number: "500+", label: "Premium Clients", icon: <Users className="w-6 h-6" /> },
    { number: "50+", label: "Product Categories", icon: <Award className="w-6 h-6" /> },
    { number: "5+", label: "Years Excellence", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "24/7", label: "Premium Support", icon: <Shield className="w-6 h-6" /> }
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Premium Quality Assurance",
      description: "Hospital-grade disposable products meeting international standards with rigorous quality control processes"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Lightning Fast Delivery",
      description: "Same-day delivery across UAE with real-time tracking and premium packaging for all orders"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Consultation",
      description: "Dedicated specialists to help you choose the perfect products for your specific industry needs"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Standards",
      description: "International certifications and compliance with global hygiene and safety regulations"
    }
  ];

 const industries = [
  {
    title: "Beauty & Hair Care Salons",
    image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Hair towels, capes, disposable gloves, hygiene essentials"
  },
  {
    title: "Spas & Wellness Centers",
    image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Massage sheets, disposable wear, hygiene products"
  },
  {
    title: "Hotels & Travel Businesses",
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Guest amenities, housekeeping supplies, travel hygiene kits"
  },
  {
    title: "Tattoo & Custom Design Parlors",
    image: "https://images.pexels.com/photos/4122268/pexels-photo-4122268.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Sterile gloves, aprons, protective sheets, hygiene essentials"
  },
  {
    title: "Home Care & Personal Hygiene",
    image: "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Personal care, cleaning supplies, convenience disposables"
  },
  {
    title: "Clubs & Lifestyle Centers",
    image: "https://images.pexels.com/photos/4753891/pexels-photo-4753891.jpeg?auto=compress&cs=tinysrgb&w=400",
    products: "Fitness hygiene kits, towels, disposable wellness products"
  }
];


  return (
    <div className="bg-dark-900 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gold-400/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Premium</span>
                <br />
                <span className="bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">
                  Disposable
                </span>
                <br />
                <span className="text-white">Excellence</span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                Elevating hygiene standards across beauty salons, spas, hotels, healthcare facilities, home care services, and many more  with our premium disposable product solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="group relative px-8 py-4 bg-gold-gradient text-dark-900 font-bold rounded-2xl shadow-2xl hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105 overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    Explore Premium Products
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-600 to-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                <button className="group px-8 py-4 border-2 border-gold-500 text-gold-400 font-bold rounded-2xl hover:bg-gold-500/10 transition-all duration-300 backdrop-blur-sm">
                  <span className="flex items-center">
                    Get Custom Quote
                    <Zap className="w-5 h-5 ml-2 group-hover:text-gold-300 transition-colors duration-300" />
                  </span>
                </button>
              </div>
            </div>
            
            <div className="relative animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gold-gradient rounded-3xl blur-2xl opacity-20 animate-glow"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 backdrop-blur-sm">
                  <img 
                    src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Premium healthcare supplies" 
                    className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-gold-gradient p-6 rounded-2xl shadow-2xl">
                    <div className="text-3xl font-bold text-dark-900">99.9%</div>
                    <div className="text-sm text-dark-800 font-medium">Quality Assured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-dark-800 to-dark-700 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gold-500/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500/20 transition-all duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Royal Nabeel?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We're committed to providing the highest quality disposable products with exceptional service that exceeds your expectations at every touchpoint.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 hover:border-gold-500/50 transition-all duration-300">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Industries We <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Serve</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Specialized solutions for diverse industries with tailored products that meet specific hygiene and operational requirements.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 rounded-3xl overflow-hidden border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src={industry.image} 
                      alt={industry.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{industry.title}</h3>
                    <p className="text-gray-300 text-sm">{industry.products}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-gold-400 fill-current" />
                ))}
              </div>
              <span className="ml-4 text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">4.9/5 on Google</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              What Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our premium products and exceptional service.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 hover:border-gold-500/50 transition-all duration-300 h-full">
                  <div className="flex items-center mb-6">
                    <img 
                      src={review.avatar} 
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold-500/50"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex items-center space-x-1 mb-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-gold-400 fill-current" />
                        ))}
                      </div>
                      <div className="text-sm text-gray-400">{review.date}</div>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">"{review.review}"</p>
                  <div className="border-t border-gold-500/20 pt-4">
                    <div className="font-bold text-white">{review.name}</div>
                    <div className="text-gold-400 text-sm font-medium">{review.business}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-600/90 to-gold-500/90"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-6xl font-bold text-dark-900 mb-8">
            Ready to Elevate Your Business Standards?
          </h2>
          <p className="text-xl text-dark-800 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join hundreds of satisfied clients who trust Royal Nabeel for their premium disposable product needs. Get a customized quote today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-4 bg-dark-900 text-gold-400 font-bold rounded-2xl shadow-2xl hover:shadow-dark-900/50 transition-all duration-300 hover:scale-105 border border-dark-900">
              <span className="flex items-center justify-center">
                Get Premium Quote
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-dark-900 text-dark-900 font-bold rounded-2xl hover:bg-dark-900/10 transition-all duration-300 backdrop-blur-sm">
              View Premium Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;