import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-book-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & About */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif font-bold text-3xl tracking-tight text-white">Bookly.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your one-stop destination for books of every genre. Discover, explore, and shop thousands of titles — from bestsellers to hidden gems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-book-accent transition-colors">Home</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">About</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">Shop</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Help & Info */}
          <div>
            <h4 className="text-lg font-serif font-medium mb-6">Help & Info</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-book-accent transition-colors">Track Your Order</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">Returns Policies</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">Shipping + Delivery</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="hover:text-book-accent transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-lg font-serif font-medium mb-6">Contact Us</h4>
            <p className="text-sm text-gray-400 mb-4">
              Do you have any queries or suggestions? <br />
              <a href="mailto:yourinfo@gmail.com" className="hover:text-book-accent text-white underline mt-1 inline-block">yourinfo@gmail.com</a>
            </p>
            <p className="text-sm text-gray-400">
              If you need support? Just give us a call. <br />
              <a href="tel:+919876543210" className="hover:text-book-accent text-white mt-1 inline-block">+91 98765 43210</a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© Copyright 2024 Bookly. Custom implementation.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <span>Free Shipping</span>
            <span>Secure Payment</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
