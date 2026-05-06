import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Tag, CreditCard } from 'lucide-react';

const HeroSection = () => {
  const features = [
    { icon: Truck, title: 'Free delivery', desc: 'Enjoy free shipping on all orders over $30. We deliver straight to your door, fast and reliably.' },
    { icon: ShieldCheck, title: 'Quality guarantee', desc: 'Every book is carefully verified for quality. Not satisfied? We offer a full refund, no questions asked.' },
    { icon: Tag, title: 'Daily offers', desc: 'Discover new deals and discounts every day. Save big on bestsellers, new releases, and curated picks.' },
    { icon: CreditCard, title: '100% secure payment', desc: 'Your payment information is always protected with industry-standard encryption and secure checkout.' },
  ];

  return (
    <div className="bg-white">
      {/* Promotional Banners */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Hero Banner */}
          <div className="lg:col-span-2 bg-book-beige rounded-sm p-12 flex flex-col justify-center border border-gray-100 min-h-[400px]">
            <span className="text-book-accent uppercase tracking-widest text-sm font-semibold mb-4 block">Best Offer Save 30%</span>
            <h1 className="text-5xl font-serif text-book-dark font-bold mb-6 leading-tight">
              The Fine Print Book Collection
            </h1>
            <p className="text-gray-600 mb-8 max-w-md">
              Grab it now! Explore our curated collection of bestsellers and hidden gems.
            </p>
            <div>
              <Link to="/?search=fiction" className="inline-block bg-book-dark text-white px-8 py-3 uppercase tracking-wider text-sm font-semibold hover:bg-gray-800 transition-colors">
                Shop Collection
              </Link>
            </div>
          </div>

          {/* Side Banners */}
          <div className="flex flex-col gap-6">
            <div className="bg-[#f0ece6] rounded-sm p-8 flex flex-col justify-center flex-1 border border-gray-100">
              <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold mb-2 block">Discount available</span>
              <h2 className="text-2xl font-serif text-book-dark font-bold mb-4">How Innovation works</h2>
              <div>
                <Link to="/?search=science" className="text-book-accent uppercase text-xs font-bold hover:text-yellow-700 underline">Shop Product</Link>
              </div>
            </div>
            <div className="bg-[#e9eff2] rounded-sm p-8 flex flex-col justify-center flex-1 border border-gray-100">
              <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold mb-2 block">Limited stocks</span>
              <h2 className="text-2xl font-serif text-book-dark font-bold mb-4">Your Heart is the Sea</h2>
              <div>
                <Link to="/?search=romance" className="text-book-accent uppercase text-xs font-bold hover:text-yellow-700 underline">Shop Collection</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((feat, idx) => (
              <div key={idx} className="flex flex-col items-start">
                <feat.icon className="h-10 w-10 text-book-accent mb-4" strokeWidth={1.5} />
                <h3 className="text-lg font-serif font-bold text-book-dark mb-2">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
