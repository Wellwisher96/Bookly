import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookDetails = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/books`);
        const found = data.find(b => b._id === id);
        if (found) {
          setBook(found);
        } else {
          setError('Book not found');
        }
      } catch (err) {
        setError('Error loading book');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error || !book) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={() => navigate(-1)} className="text-book-accent hover:underline mb-8">&larr; Back to Store</button>
      <div className="flex flex-col md:flex-row gap-12 bg-white p-8 rounded-md shadow-soft border border-gray-100">
        <div className="md:w-1/3 flex-shrink-0">
          <div className="w-full h-[500px] bg-gray-100 rounded-sm overflow-hidden">
            {book.imageUrl ? (
              <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
            )}
          </div>
        </div>
        <div className="md:w-2/3 flex flex-col justify-center">
          {book.category && <span className="text-sm text-book-accent font-semibold uppercase tracking-wider mb-2">{book.category}</span>}
          <h1 className="text-4xl font-serif font-bold text-book-dark mb-2">{book.title}</h1>
          <p className="text-xl text-gray-500 mb-6">by {book.author}</p>
          <div className="text-3xl font-medium text-book-dark mb-6">₹{book.price.toFixed(2)}</div>
          <p className="text-gray-700 leading-relaxed mb-8">{book.description || 'No description available for this book.'}</p>
          <div>
            <button 
              onClick={() => onAddToCart(book)}
              className="bg-book-dark hover:bg-gray-800 text-white px-8 py-3 rounded-sm transition-colors text-lg font-medium"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
