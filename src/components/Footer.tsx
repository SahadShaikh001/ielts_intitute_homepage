import React from 'react';
import { Globe, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-teal-400" />
              <span className="text-2xl font-bold">IELTS Excellence</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for IELTS success. We help students achieve their dreams with expert guidance and proven methodologies.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Linkedin className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Home</a></li>
              <li><a href="#courses" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Courses</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#testimonials" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Success Stories</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">IELTS Comprehensive</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">IELTS Academic</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">IELTS General Training</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Mock Tests</a></li>
              <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors duration-200">Speaking Practice</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300">Plot No. 45, Sector 18</p>
                  <p className="text-gray-300">Gurgaon, Haryana 122015</p>
                  <p className="text-gray-300">India</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-teal-400" />
                <p className="text-gray-300">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-teal-400" />
                <p className="text-gray-300">info@ieltsexcellence.in</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 IELTS Excellence. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;