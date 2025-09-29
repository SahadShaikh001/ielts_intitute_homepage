import React, { useState } from 'react';
import { Menu, X, Globe, Phone, Mail } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-blue-800" />
            <span className="text-2xl font-bold text-blue-800">IELTS Excellence</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200">Home</a>
            <a href="#courses" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200">Courses</a>
            <a href="#about" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200">About</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200">Success Stories</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200">Contact</a>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Mail className="h-4 w-4" />
              <span>info@ieltsexcellence.in</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-800 hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200" onClick={toggleMenu}>Home</a>
              <a href="#courses" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200" onClick={toggleMenu}>Courses</a>
              <a href="#about" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200" onClick={toggleMenu}>About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200" onClick={toggleMenu}>Success Stories</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-800 font-medium transition-colors duration-200" onClick={toggleMenu}>Contact</a>
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex flex-col space-y-2 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Phone className="h-4 w-4" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Mail className="h-4 w-4" />
                  <span>info@ieltsexcellence.in</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;