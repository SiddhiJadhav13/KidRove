import React from 'react';
import { Cpu, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-kidrove-orange text-white p-2 rounded-2xl shadow-md">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">
                Kid<span className="text-kidrove-orange">rove</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Empowering the next generation of creators with cutting-edge tech education made easy, visual, and extremely fun.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#details" className="text-gray-500 hover:text-kidrove-orange transition-colors">
                  Workshop Details
                </a>
              </li>
              <li>
                <a href="#outcomes" className="text-gray-500 hover:text-kidrove-orange transition-colors">
                  Learning Outcomes
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-gray-500 hover:text-kidrove-orange transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-500 hover:text-kidrove-orange transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Workshop Details Summary */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Session Info
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-500">
              <li>Age Group: <strong className="text-gray-700">8–14 Years</strong></li>
              <li>Duration: <strong className="text-gray-700">4 Weeks (Live)</strong></li>
              <li>Fee: <strong className="text-gray-700">₹2,999 (All inclusive)</strong></li>
              <li>Start Date: <strong className="text-gray-700">15 July 2026</strong></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-kidrove-orange" />
                <span>support@kidrove.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-kidrove-orange" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <MapPin className="h-4 w-4 text-kidrove-orange" />
                <span>Tech Park, Bangalore, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Kidrove Learning Platforms. All rights reserved.</p>
          <p className="flex items-center mt-4 sm:mt-0">
            Made with <Heart className="h-3 w-3 text-red-500 mx-1 fill-red-500" /> for future innovators.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
