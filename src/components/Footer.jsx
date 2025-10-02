import React from 'react';
import { ShoppingBag, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Award, Shield, Truck, Star } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Story', href: '#' },
      { name: 'Leadership Team', href: '#' },
      { name: 'Careers', href: '#' }
    ],
    products: [
      { name: 'Beauty & Salon', href: '#' },
      { name: 'Medical Supplies', href: '#' },
      { name: 'Hotel Amenities', href: '#' },
      { name: 'Spa Products', href: '#' }
    ],
    services: [
      { name: 'Premium Support', href: '#' },
      { name: 'Fast Delivery', href: '#' },
      { name: 'Custom Solutions', href: '#' },
      { name: 'Quality Assurance', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Quality Standards', href: '#' },
      { name: 'Refund Policy', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', name: 'Facebook', color: 'hover:text-blue-400' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', name: 'Twitter', color: 'hover:text-sky-400' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', name: 'Instagram', color: 'hover:text-pink-400' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', name: 'LinkedIn', color: 'hover:text-blue-500' }
  ];

  const certifications = [
    { icon: <Award className="w-6 h-6" />, text: "ISO Certified" },
    { icon: <Shield className="w-6 h-6" />, text: "Quality Assured" },
    { icon: <Truck className="w-6 h-6" />, text: "Fast Delivery" },
    { icon: <Star className="w-6 h-6" />, text: "Premium Service" }
  ];

  return (
    <footer className="bg-dark-900 text-white border-t border-gold-500/20">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-8 group">
              <div className="relative">
                <div className="bg-gold-gradient p-3 rounded-2xl shadow-lg group-hover:shadow-gold-500/50 transition-all duration-300">
                  <ShoppingBag className="w-10 h-10 text-dark-900" />
                </div>
                <div className="absolute -inset-1 bg-gold-gradient rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                  Royal Nabeel
                </h3>
                <p className="text-gold-300 font-medium">General Trading</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Your trusted partner for premium disposable products. Serving beauty salons, spas, hotels, healthcare facilities, and more across the UAE with uncompromising quality.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="bg-gold-500/20 p-2 rounded-lg group-hover:bg-gold-500/30 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <span className="text-gray-300 group-hover:text-gold-400 transition-colors duration-300">+971 4 123 4567</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="bg-gold-500/20 p-2 rounded-lg group-hover:bg-gold-500/30 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <span className="text-gray-300 group-hover:text-gold-400 transition-colors duration-300">info@royalnabeel.ae</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="bg-gold-500/20 p-2 rounded-lg group-hover:bg-gold-500/30 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <span className="text-gray-300 group-hover:text-gold-400 transition-colors duration-300">123 Business Bay, Dubai, UAE</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-gold-400 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-gold-400 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-gold-400 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-gold-400 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-gold-500/20 mt-12 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-3 group">
                <div className="bg-gold-500/20 p-2 rounded-lg group-hover:bg-gold-500/30 transition-colors duration-300 group-hover:scale-110">
                  {cert.icon}
                </div>
                <span className="text-gray-300 text-sm font-medium group-hover:text-gold-400 transition-colors duration-300">
                  {cert.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gold-500/20 mt-12 pt-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold text-white mb-3">Stay Updated with Premium Offers</h4>
              <p className="text-gray-300 text-lg">Get the latest updates on new premium products, exclusive offers, and industry insights.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-dark-800/50 border border-gold-500/30 rounded-2xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
              />
              <button className="bg-gold-gradient text-dark-900 px-8 py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gold-500/20 bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Royal Nabeel General Trading. All rights reserved. | Premium Quality Since 2018
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">Follow us:</span>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 p-2 rounded-lg hover:bg-gold-500/10`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;