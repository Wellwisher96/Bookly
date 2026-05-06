import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book, onAddToCart }) => {
  return (
    <div className="bg-white rounded-md shadow-soft hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group">
      <Link to={`/book/${book._id}`} className="h-64 sm:h-80 overflow-hidden bg-gray-100 relative block">
        {book.imageUrl ? (
          <img 
            src={book.imageUrl} 
            alt={book.title} 
            className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image Available
          </div>
        )}
        {book.category && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold uppercase tracking-wider text-book-dark rounded-sm">
            {book.category}
          </div>
        )}
      </Link>
      <div className="p-6 flex-grow flex flex-col">
        <Link to={`/book/${book._id}`} className="font-serif text-xl font-bold text-book-dark mb-1 line-clamp-2 hover:text-book-accent transition-colors">
          {book.title}
        </Link>
        <p className="text-gray-500 text-sm mb-4 flex-grow">{book.author}</p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <span className="text-lg font-medium text-book-dark">₹{book.price.toFixed(2)}</span>
          <button 
            onClick={() => onAddToCart(book)}
            className="text-sm font-medium text-book-accent hover:text-white hover:bg-book-accent border border-book-accent px-4 py-2 rounded-sm transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
