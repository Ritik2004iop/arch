import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F2937] text-white pt-16 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="col-span-1 md:col-span-1">
                <span className="text-2xl font-bold tracking-tighter block mb-6">
                    ARCH<span className="text-primary">BYTES</span>
                </span>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Premium architectural products designed to elevate your living and working spaces. Experience the blend of aesthetics and functionality.
                </p>
                <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h3 className="text-lg font-bold mb-6">Shop</h3>
                <ul className="space-y-3 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Furniture</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Lighting</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Decor</a></li>
                </ul>
            </div>

            {/* Support */}
            <div>
                <h3 className="text-lg font-bold mb-6">Support</h3>
                <ul className="space-y-3 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                </ul>
            </div>

            {/* Contact */}
            <div>
                <h3 className="text-lg font-bold mb-6">Contact Us</h3>
                <ul className="space-y-4 text-sm text-gray-400">
                    <li className="flex items-start">
                        <MapPin size={18} className="mr-3 mt-0.5 text-primary" />
                        <span>123 Design Avenue, Creative District, NY 10001, USA</span>
                    </li>
                    <li className="flex items-center">
                        <Phone size={18} className="mr-3 text-primary" />
                        <span>+1 (555) 123-4567</span>
                    </li>
                    <li className="flex items-center">
                        <Mail size={18} className="mr-3 text-primary" />
                        <span>support@archbytes.com</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} ArchBytes. All rights reserved. Powered by Shopify UI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
