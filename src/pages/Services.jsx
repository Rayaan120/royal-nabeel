import React from 'react';
import { Truck, Shield, Clock, Users, CheckCircle, Phone, Zap, Award, Globe, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Lightning Fast Delivery",
      description: "Premium delivery service across UAE with same-day options for urgent orders. We ensure your products reach you exactly when you need them.",
      features: ["Same-day delivery available", "Free delivery on orders over AED 500", "Real-time GPS tracking", "Flexible delivery windows", "Premium packaging"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Premium Quality Assurance",
      description: "Every product undergoes rigorous quality checks to ensure it meets international standards and exceeds your expectations consistently.",
      features: ["International quality standards", "Batch testing & certification", "100% quality guarantee", "Hassle-free return policy", "Quality documentation"]
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Premium Support",
      description: "Our dedicated premium support team is available around the clock to assist with orders, queries, and emergency requirements.",
      features: ["Round-the-clock availability", "Multi-language support", "Emergency order processing", "Technical product guidance", "Dedicated account managers"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Enterprise Solutions",
      description: "Customized bulk supply solutions for large organizations with competitive pricing, flexible terms, and dedicated support.",
      features: ["Volume discounts up to 30%", "Flexible payment terms", "Regular supply contracts", "Inventory management support", "Custom packaging options"]
    }
  ];

  const industries = [
  {
    title: "Beauty Salons & Hair Care",
    image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Premium disposable towels & sheets",
      "Professional hair care accessories",
      "Luxury protective wear",
      "Specialized hygiene products"
    ],
    icon: "💄"
  },
  {
    title: "Spas & Wellness Centers",
    image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Massage disposable sheets & covers",
      "Luxury spa wear & slippers",
      "Aromatherapy hygiene products",
      "Sanitization & safety solutions"
    ],
    icon: "🌿"
  },
  {
    title: "Hotels & Hospitality",
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Luxury guest amenities",
      "Premium housekeeping supplies",
      "Fine dining service items",
      "Safety & hygiene equipment"
    ],
    icon: "🏨"
  },
  {
    title: "Tattoo & Body Art Studios",
    image: "https://images.pexels.com/photos/4122268/pexels-photo-4122268.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Sterile gloves & aprons",
      "Disposable protective sheets",
      "Aftercare hygiene products",
      "Sanitized equipment covers"
    ],
    icon: "🎨"
  },
  {
    title: "Healthcare Facilities",
    image: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Medical grade disposables",
      "Advanced protective equipment",
      "Sterile products & supplies",
      "Patient care essentials"
    ],
    icon: "🏥"
  },
  {
    title: "Home Care & Personal Hygiene",
    image: "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Personal care products",
      "Professional cleaning supplies",
      "Safety equipment",
      "Convenience essentials"
    ],
    icon: "🏠"
  },
  {
    title: "Clubs & Lifestyle Centers",
    image: "https://images.pexels.com/photos/4753891/pexels-photo-4753891.jpeg?auto=compress&cs=tinysrgb&w=400",
    services: [
      "Fitness hygiene kits",
      "Luxury disposable towels",
      "Wellness & spa accessories",
      "Premium protective products"
    ],
    icon: "🎯"
  }
];


  const process = [
    {
      step: "01",
      title: "Expert Consultation",
      description: "Our specialists understand your specific needs and recommend the perfect products for your business requirements.",
      icon: <Users className="w-6 h-6" />
    },
    {
      step: "02",
      title: "Premium Quotation",
      description: "Receive a detailed quote with competitive pricing, delivery timelines, and customization options.",
      icon: <Award className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Order Confirmation",
      description: "Confirm your order with flexible payment options, delivery preferences, and special requirements.",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Premium Delivery",
      description: "Your products are delivered on time with real-time tracking, premium packaging, and quality guarantee.",
      icon: <Truck className="w-6 h-6" />
    }
  ];

  const stats = [
    { number: "99.9%", label: "Quality Assurance", icon: <Shield className="w-6 h-6" /> },
    { number: "24/7", label: "Premium Support", icon: <Clock className="w-6 h-6" /> },
    { number: "500+", label: "Happy Clients", icon: <Users className="w-6 h-6" /> },
    { number: "Same Day", label: "Fast Delivery", icon: <Truck className="w-6 h-6" /> }
  ];

  return (
    <div className="bg-dark-900 text-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gold-400/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center px-6 py-3 bg-gold-500/20 backdrop-blur-sm rounded-full text-gold-400 text-sm font-medium border border-gold-500/30">
              <Zap className="w-4 h-4 mr-2" />
              Premium Services • Exceptional Support
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Professional <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Services</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Beyond just supplying products, we provide comprehensive premium services designed to support your business operations and ensure complete satisfaction with every interaction.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-dark-800 to-dark-700 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gold-500/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500/20 transition-all duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our Core <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We go above and beyond to ensure your experience with Royal Nabeel exceeds expectations at every step of your journey with us.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 hover:border-gold-500/50 transition-all duration-300">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-24 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Industry-Specific <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We understand that different industries have unique requirements. Our tailored solutions meet the specific needs of each sector we serve with precision.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 rounded-3xl overflow-hidden border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src={industry.image} 
                      alt={industry.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>
                    <div className="absolute top-4 left-4 text-3xl">{industry.icon}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4">{industry.title}</h3>
                    <ul className="space-y-2">
                      {industry.services.map((service, serviceIndex) => (
                        <li key={serviceIndex} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              How We <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Work</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our streamlined process ensures you get exactly what you need, when you need it, with minimal hassle and maximum satisfaction.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center group relative">
                <div className="relative mb-8">
                  <div className="bg-gold-gradient text-dark-900 w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  <div className="absolute -inset-2 bg-gold-gradient rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                </div>
                
                <div className="bg-gold-500/10 w-12 h-12 rounded-xl flex items-center justify-center text-gold-400 mx-auto mb-4">
                  {step.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
                
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gold-500/30 transform translate-x-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-24 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-bold text-white">
                Dedicated <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Support Team</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Our experienced customer support team is always ready to assist you with product selection, order tracking, technical questions, and any other needs you may have.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-8 h-8 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">24/7 Phone Support</div>
                    <div className="text-gray-300">Always available for urgent needs and emergencies</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-8 h-8 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">Account Management</div>
                    <div className="text-gray-300">Dedicated account managers for enterprise clients</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-8 h-8 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">Global Standards</div>
                    <div className="text-gray-300">International quality and service standards</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gold-gradient rounded-3xl blur-2xl opacity-20 animate-glow"></div>
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Customer support team" 
                  className="w-full h-96 object-cover rounded-3xl shadow-2xl border border-gold-500/30"
                />
              </div>
            </div>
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
            Ready to Experience Premium Service?
          </h2>
          <p className="text-xl text-dark-800 mb-12 leading-relaxed max-w-3xl mx-auto">
            Let us show you how our comprehensive premium services can streamline your operations and exceed your expectations at every touchpoint.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-4 bg-dark-900 text-gold-400 font-bold rounded-2xl shadow-2xl hover:shadow-dark-900/50 transition-all duration-300 hover:scale-105 border border-dark-900">
              <span className="flex items-center justify-center">
                Schedule Consultation
                <TrendingUp className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-dark-900 text-dark-900 font-bold rounded-2xl hover:bg-dark-900/10 transition-all duration-300 backdrop-blur-sm">
              View Our Process
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;