import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare, Award, Zap } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    businessType: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

 const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = (e) => {
  e.preventDefault();
  console.log('Form submitted:', formData);
  setIsSubmitted(true);
};


  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Premium Hotline",
      details: ["+971 4 123 4567", "+971 50 123 4567"],
      subtitle: "24/7 Premium Support",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      details: ["info@royalnabeel.ae", "sales@royalnabeel.ae"],
      subtitle: "Quick Response Guaranteed",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Premium Office",
      details: ["123 Business Bay", "Dubai, UAE"],
      subtitle: "Visit Our Showroom",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Sat: 9:00 AM - 4:00 PM"],
      subtitle: "Always Here to Help",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const businessTypes = [
    "Beauty Salon",
    "Spa & Wellness Center",
    "Hotel & Resort",
    "Healthcare Facility",
    "Home Care Service",
    "Restaurant & Catering",
    "Other"
  ];

  const faqs = [
    {
      question: "What is your minimum order quantity?",
      answer: "Our minimum order varies by product, but we accommodate orders of all sizes. We offer flexible solutions for both small businesses and large enterprises."
    },
    {
      question: "Do you offer same-day delivery?",
      answer: "Yes, we offer same-day delivery within Dubai for urgent orders placed before 2:00 PM, subject to product availability and location."
    },
    {
      question: "Can you provide custom packaging solutions?",
      answer: "Absolutely! We offer custom packaging solutions for bulk orders. Our team will work with you to create packaging that meets your specific branding needs."
    },
    {
      question: "What are your payment terms?",
      answer: "We offer flexible payment terms including cash on delivery, bank transfer, and credit facilities for established clients with competitive rates."
    }
  ];

  if (isSubmitted) {
    return (
      <div className="bg-dark-900 text-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="bg-gold-gradient w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                <CheckCircle className="w-12 h-12 text-dark-900" />
              </div>
              <div className="absolute -inset-4 bg-gold-gradient rounded-full blur-2xl opacity-30 animate-glow"></div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">Message Sent Successfully!</h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Thank you for contacting Royal Nabeel General Trading. Our premium support team will get back to you within 2 hours during business hours.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-gold-gradient text-dark-900 px-8 py-3 rounded-2xl font-bold hover:shadow-lg hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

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
              <MessageSquare className="w-4 h-4 mr-2" />
              Premium Support • Quick Response
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Get In <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to elevate your business with premium disposable products? Contact our expert team for personalized solutions, competitive quotes, and exceptional service.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl text-center border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                  <div className={`bg-gradient-to-r ${info.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{info.title}</h3>
                  <p className="text-sm text-gold-400 mb-4 font-medium">{info.subtitle}</p>
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-300 text-sm mb-1">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Enhanced Contact Form */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-10 rounded-3xl border border-gold-500/30">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                  <Send className="w-8 h-8 text-gold-400 mr-3" />
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gold-400 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gold-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gold-400 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gold-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="+971 50 123 4567"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="businessType" className="block text-sm font-medium text-gold-400 mb-2">
                        Business Type
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white transition-all duration-300"
                      >
                        <option value="">Select your business type</option>
                        {businessTypes.map((type, index) => (
                          <option key={index} value={type} className="bg-dark-800">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gold-400 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gold-400 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-900/50 border border-gold-500/30 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-gold-500 resize-none text-white placeholder-gray-400 transition-all duration-300"
                      placeholder="Tell us about your requirements, questions, or how we can help your business..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold-gradient text-dark-900 px-8 py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Premium Message</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Enhanced Info Section */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 h-64 rounded-3xl flex items-center justify-center border border-gold-500/30">
                  <div className="text-center">
                    <div className="bg-gold-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-gold-400" />
                    </div>
                    <p className="text-white font-semibold text-lg">Interactive Map</p>
                    <p className="text-gray-400">123 Business Bay, Dubai, UAE</p>
                  </div>
                </div>
              </div>

              {/* Office Info */}
              <div className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Award className="w-6 h-6 text-gold-400 mr-3" />
                    Visit Our Premium Office
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-gold-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-white font-semibold">Head Office & Showroom</p>
                        <p className="text-gray-300">123 Business Bay, Level 15</p>
                        <p className="text-gray-300">Dubai, UAE</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-gold-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-white font-semibold">Premium Service Hours</p>
                        <p className="text-gray-300">Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p className="text-gray-300">Saturday: 9:00 AM - 4:00 PM</p>
                        <p className="text-gray-300">Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-red-600 rounded-3xl blur opacity-20"></div>
                <div className="relative bg-gradient-to-br from-red-600 to-red-700 p-8 rounded-3xl text-white">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <Zap className="w-6 h-6 mr-3" />
                    Emergency Support
                  </h3>
                  <p className="text-red-100 mb-4">
                    Need immediate assistance? Our emergency support team is available for urgent inquiries and critical orders.
                  </p>
                  <div className="space-y-2">
                    <p className="flex items-center space-x-3">
                      <Phone className="w-5 h-5" />
                      <span className="font-semibold">Emergency Hotline: +971 50 911 2233</span>
                    </p>
                    <p className="flex items-center space-x-3">
                      <Mail className="w-5 h-5" />
                      <span className="font-semibold">urgent@royalnabeel.ae</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced FAQ Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-gray-300">
              Quick answers to common questions about our premium products and services.
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gold-gradient rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-dark-800 to-dark-700 p-8 rounded-3xl border border-gold-500/30 group-hover:border-gold-500/50 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <div className="bg-gold-500/20 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-gold-400 font-bold text-sm">{index + 1}</span>
                    </div>
                    {faq.question}
                  </h3>
                  <p className="text-gray-300 leading-relaxed pl-11">{faq.answer}</p>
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
            Let's Start Your Premium Journey
          </h2>
          <p className="text-xl text-dark-800 mb-12 leading-relaxed max-w-3xl mx-auto">
            Ready to experience the Royal Nabeel difference? Contact us today and discover how our premium disposable products can transform your business operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-4 bg-dark-900 text-gold-400 font-bold rounded-2xl shadow-2xl hover:shadow-dark-900/50 transition-all duration-300 hover:scale-105 border border-dark-900">
              <span className="flex items-center justify-center">
                Call Premium Hotline
                <Phone className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-dark-900 text-dark-900 font-bold rounded-2xl hover:bg-dark-900/10 transition-all duration-300 backdrop-blur-sm">
              Schedule Site Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;