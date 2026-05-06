import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Checkout = ({ cartItems, clearCart }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center">
        <h2 className="text-2xl font-serif mb-4">Please log in to checkout</h2>
        <button onClick={() => navigate('/login')} className="bg-book-dark text-white px-6 py-2 rounded-sm">Log In</button>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    setLoading(true);
    setError(null);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const orderData = {
        orderItems: cartItems.map(item => ({
          title: item.title,
          quantity: item.quantity,
          imageUrl: item.imageUrl || '',
          price: item.price,
          book: item._id
        })),
        shippingAddress: { address, city, postalCode, country },
        totalPrice: total
      };
      
      await axios.post('http://localhost:5000/api/orders', orderData, config);
      clearCart();
      alert('Order placed successfully!');
      navigate('/');
    } catch (err) {
      setError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>
      <div className="bg-white p-6 rounded-md shadow-soft border border-gray-100">
        <h2 className="text-xl font-medium mb-4">Shipping Address</h2>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <form onSubmit={handlePlaceOrder} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-sm px-3 py-2" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-sm px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Postal Code</label>
              <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-sm px-3 py-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Country</label>
            <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-sm px-3 py-2" />
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex justify-between text-xl font-medium mb-6">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <button type="submit" disabled={loading || cartItems.length === 0} className="w-full bg-book-accent hover:bg-yellow-600 text-white font-medium py-3 rounded-sm transition-colors">
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
