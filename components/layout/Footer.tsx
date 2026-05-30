import React from 'react';
import Link from 'next/link';
import { Globe, MessageCircle, Camera, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                <span className="text-xl font-bold text-white">PS</span>
              </div>
              <span className="text-xl font-bold text-slate-900">Phone Store</span>
            </div>
            <p className="text-sm text-slate-600">
              Your trusted destination for the latest smartphones and mobile devices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-slate-600 hover:text-indigo-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-slate-600 hover:text-indigo-600">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-sm text-slate-600 hover:text-indigo-600">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/orders" className="text-sm text-slate-600 hover:text-indigo-600">
                  Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-indigo-600">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-indigo-600">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-indigo-600">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-600 hover:text-indigo-600">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Stay Connected</h3>
            <p className="mb-4 text-sm text-slate-600">
              Subscribe to get special offers and updates.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-slate-600 hover:text-indigo-600">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-600 hover:text-indigo-600">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-600 hover:text-indigo-600">
                <Camera className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-600 hover:text-indigo-600">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-slate-200 pt-8 text-center">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Phone Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
