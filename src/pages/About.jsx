import React from 'react';
import { Award, Target, Users, Zap, TrendingUp, Globe, Shield, Star } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Quality Excellence",
      description: "We source only the finest disposable products that meet international quality standards and exceed client expectations through rigorous testing."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Customer-Centric Focus",
      description: "Every decision we make is centered around our clients' success and satisfaction, ensuring long-term partnerships built on trust, reliability, and care."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Professional Expertise",
      description: "Our experienced team understands industry-specific needs and provides tailored solutions for each sector we serve with unmatched knowledge."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation & Efficiency",
      description: "We continuously improve our processes and product offerings to provide the most efficient and cutting-edge solutions in the market."
    }
  ];

  const timeline = [
    {
      year: "2018",
      title: "Premium Foundation",
      description: "Royal Nabeel General Trading was established with a vision to provide premium disposable products to professional industries across the UAE.",
      highlight: "Company Founded"
    },
    {
      year: "2019",
      title: "Global Expansion",
      description: "Expanded our product range and established partnerships with leading manufacturers across the globe, ensuring premium quality standards.",
      highlight: "International Partnerships"
    },
    {
      year: "2021",
      title: "Digital Excellence",
      description: "Implemented advanced inventory management and customer service systems to enhance client experience and operational efficiency.",
      highlight: "Technology Integration"
    },
    {
      year: "2023",
      title: "Market Leadership",
      description: "Became a trusted supplier to over 500+ businesses across the UAE and neighboring regions, setting new industry standards.",
      highlight: "Regional Dominance"
    }
  ];

  const achievements = [
    { number: "500+", label: "Premium Clients", icon: <Users className="w-6 h-6" /> },
    { number: "99.9%", label: "Quality Assurance", icon: <Shield className="w-6 h-6" /> },
    { number: "50+", label: "Product Categories", icon: <Award className="w-6 h-6" /> },
    { number: "24/7", label: "Premium Support", icon: <Star className="w-6 h-6" /> }
  ];

  return (
    <div className="bg-dark-900 text-white">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gold-400/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-6 py-3 bg-gold-500/20 backdrop-blur-sm rounded-full text-gold-400 text-sm font-medium border border-gold-500/30">
                <Globe className="w-4 h-4 mr-2" />
                 Premium Quality Since Day One
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                About <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Royal Nabeel</span>
              </h1>
              
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Since our establishment, Royal Nabeel General Trading has been dedicated to providing exceptional disposable products that meet the highest standards of quality, hygiene, and convenience.
                </p>
                <p>
                  We specialize in serving beauty salons, spas, hotels, healthcare facilities, home care services and many more across the UAE and beyond, building lasting partnerships through reliable supply and exceptional service that exceeds expectations.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gold-gradient rounded-3xl blur-2xl opacity-20 animate-glow"></div>
              <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30">
                <img 
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Professional team at work" 
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-gold-gradient p-6 rounded-2xl shadow-2xl">
                  <div className="text-3xl font-bold text-dark-900">5+</div>
                  <div className="text-sm text-dark-800 font-medium">Years Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-r from-dark-800 to-dark-700 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gold-500/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mx-auto mb-4 group-hover:bg-gold-500/20 transition-all duration-300 group-hover:scale-110">
                  {achievement.icon}
                </div>
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-300 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-gold-600 to-gold-700 p-10 rounded-3xl text-dark-900">
                <div className="bg-dark-900/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-dark-900" />
                </div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg leading-relaxed text-dark-800">
                  To provide premium disposable products that enhance hygiene standards, operational efficiency, and customer satisfaction across professional industries. We are committed to being the most trusted and reliable partner for businesses seeking quality disposable solutions that exceed expectations.
                </p>
              </div>
            </div>
            
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-dark-700 to-dark-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-10 rounded-3xl text-white border border-gold-500/30">
                <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                <p className="text-lg leading-relaxed text-gray-300">
                  To become the leading supplier of disposable products in the Middle East region, recognized for our unwavering commitment to quality, innovation, and customer excellence. We envision a future where every professional establishment can access premium disposable solutions effortlessly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our Core <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              These fundamental principles guide everything we do and define how we interact with our clients, partners, and community.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 hover:border-gold-500/50 transition-all duration-300">
                  <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From humble beginnings to becoming a trusted industry leader - here's our story of growth, innovation, and excellence.
            </p>
          </div>
          
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="flex items-start space-x-8 group">
                <div className="flex-shrink-0 relative">
                  <div className="bg-gold-gradient text-dark-900 w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-lg shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gold-500/30"></div>
                  )}
                </div>
                
                <div className="flex-1 group relative">
                  <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                    <div className="flex items-center mb-4">
                      <h3 className="text-2xl font-bold text-white mr-4">{item.title}</h3>
                      <span className="px-4 py-1 bg-gold-500/20 text-gold-400 text-sm font-medium rounded-full border border-gold-500/30">
                        {item.highlight}
                      </span>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Meet Our <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Leadership</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our experienced team brings together decades of industry expertise to serve you better with unmatched dedication and professionalism.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Ahmed Al-Nabeel",
                role: "Founder & CEO",
                image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
                description: "Visionary leader with 15+ years in premium product distribution"
              },
              {
                name: "Sarah Johnson",
                role: "Operations Director",
                image: "https://images.pexels.com/photos/3779448/pexels-photo-3779448.jpeg?auto=compress&cs=tinysrgb&w=400",
                description: "Expert in supply chain optimization and quality assurance"
              },
              {
                name: "Mohammed Hassan",
                role: "Sales Manager",
                image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400",
                description: "Specialist in client relations and business development"
              }
            ].map((member, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl text-center border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                  <div className="relative mb-6">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-32 h-32 rounded-2xl mx-auto object-cover border-4 border-gold-500/50 group-hover:border-gold-500 transition-all duration-300"
                    />
                    <div className="absolute -inset-2 bg-gold-gradient rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-gold-400 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">{member.description}</p>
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
            Partner With Excellence
          </h2>
          <p className="text-xl text-dark-800 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join our family of satisfied clients and experience the Royal Nabeel difference. Let's build a partnership that elevates your business to new heights.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-4 bg-dark-900 text-gold-400 font-bold rounded-2xl shadow-2xl hover:shadow-dark-900/50 transition-all duration-300 hover:scale-105 border border-dark-900">
              <span className="flex items-center justify-center">
                Start Partnership
                <TrendingUp className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-dark-900 text-dark-900 font-bold rounded-2xl hover:bg-dark-900/10 transition-all duration-300 backdrop-blur-sm">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;