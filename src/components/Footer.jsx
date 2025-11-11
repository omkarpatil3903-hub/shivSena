import React from 'react';
import { FiFacebook, FiTwitter, FiYoutube, FiMail, FiPhone, FiMapPin, FiHeart, FiArrowUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: 'मुख्य पृष्ठ' },
    { href: '#about', label: 'परिचय' },
    { href: '#development', label: 'विकास कामे' },
    { href: '#movements', label: 'आंदोलने' },
    { href: '#social', label: 'सामाजिक' },
    { href: '#contact', label: 'संपर्क' },
  ];

  return (
    <footer className="bg-gradient-to-br from-orange-600 via-orange-700 to-red-700 text-white relative overflow-hidden" role="contentinfo">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-white"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 rounded-full bg-white"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full bg-white"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center font-bold text-orange-600 shadow-lg">
                CN
              </div>
              <h3 className="text-2xl font-bold">चंद्रदीप नरके</h3>
            </div>
            <p className="text-orange-100 text-sm leading-relaxed mb-4">
              समाजसेवा, विकास कामे, शैक्षणिक, सामाजिक आणि सहकारी क्षेत्रातील योगदान. 
              जनतेच्या समस्यांचे निराकरण करण्यासाठी सतत प्रयत्नशील.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" aria-label="Facebook वर फॉलो करा" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white">
                <FiFacebook size={20} />
              </a>
              <a href="#" aria-label="Twitter वर फॉलो करा" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white">
                <FiTwitter size={20} />
              </a>
              <a href="#" aria-label="YouTube वर फॉलो करा" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white">
                <FiYoutube size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <FiArrowUp className="w-4 h-4" />
              द्रुत दुवे
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-orange-100 hover:text-white transition text-sm flex items-center gap-2 hover:translate-x-1"
                  >
                    <span className="w-1 h-1 bg-orange-300 rounded-full"></span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <FiPhone className="w-4 h-4" />
              संपर्क माहिती
            </h3>
            <ul className="space-y-4">
              <motion.li 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-3 text-orange-100 text-sm hover:text-white transition-colors"
              >
                <FiMapPin className="flex-shrink-0 mt-1" size={18} />
                <span>महाराष्ट्र, भारत</span>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="flex items-center gap-3 text-orange-100 text-sm"
              >
                <FiPhone className="flex-shrink-0" size={18} />
                <a href="tel:+919876543210" className="hover:text-white transition hover:underline">
                  +91 98765 43210
                </a>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 text-orange-100 text-sm"
              >
                <FiMail className="flex-shrink-0" size={18} />
                <a href="mailto:info@chandradeepnarke.com" className="hover:text-white transition hover:underline">
                  info@chandradeepnarke.com
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-orange-500/50 mt-8 pt-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-orange-100 text-sm flex items-center gap-2">
              © {currentYear} चंद्रदीप नरके. सर्व हक्क राखीव.
            </p>
            <p className="text-orange-200 text-sm flex items-center gap-1">
              Made with <FiHeart className="w-4 h-4 text-red-400" /> for the people
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
