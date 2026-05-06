import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HeroSection from '../components/HeroSection';
import BookCard from '../components/BookCard';
import { useLocation } from 'react-router-dom';

const Storefront = ({ onAddToCart }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/books');
        setBooks(data);
      } catch (err) {
        setError('Failed to fetch books. Please ensure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [searchQuery]);

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (book.category && book.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Helper to get random subset of books for sections
  const getRandomBooks = (count) => {
    const shuffled = [...books].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const featured = books.length > 0 ? getRandomBooks(4) : [];
  const latest = books.length > 0 ? getRandomBooks(4) : [];
  const bestReviewed = books.length > 0 ? getRandomBooks(4) : [];
  const onSale = books.length > 0 ? getRandomBooks(4) : [];

  return (
    <div className="bg-white">
      {!searchQuery && <HeroSection />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-book-accent"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-500 p-4 rounded-sm text-center max-w-2xl mx-auto border border-red-100">
            {error}
          </div>
        ) : searchQuery ? (
          <div>
            <h2 className="text-3xl font-serif font-bold mb-8">Search Results for "{searchQuery}"</h2>
            {filteredBooks.length === 0 ? (
              <div className="text-center text-gray-500 py-12">
                No books found. Try a different search!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredBooks.map((book) => (
                  <BookCard key={book._id} book={book} onAddToCart={onAddToCart} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-24">
            {/* Featured Section */}
            <section>
              <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-serif font-bold text-book-dark">Featured</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featured.map((book) => (
                  <BookCard key={book._id} book={book} onAddToCart={onAddToCart} />
                ))}
              </div>
            </section>

            {/* Latest Items Section */}
            <section>
              <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-serif font-bold text-book-dark">Latest Items</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {latest.map((book) => (
                  <BookCard key={book._id} book={book} onAddToCart={onAddToCart} />
                ))}
              </div>
            </section>

            {/* Best Reviewed Section */}
            <section>
              <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-serif font-bold text-book-dark">Best Reviewed</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {bestReviewed.map((book) => (
                  <BookCard key={book._id} book={book} onAddToCart={onAddToCart} />
                ))}
              </div>
            </section>

            {/* On Sale Section */}
            <section>
              <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-serif font-bold text-book-dark">On Sale</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {onSale.map((book) => (
                  <BookCard key={book._id} book={book} onAddToCart={onAddToCart} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Storefront;
