import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, UserCircle, Search, LogOut, ChevronDown } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const genres = ['Romance', 'Thriller', 'Sci-fi', 'Cooking', 'Health', 'Lifestyle', 'Fiction'];

const Navbar = ({ cartCount, onCartClick }) => {
  const { user, logout } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGenres, setShowGenres] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/');
    }
  };

  const handleGenreClick = (genre) => {
    setShowGenres(false);
    navigate(`/?search=${encodeURIComponent(genre)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Bar */}
      <div className="bg-book-dark text-white text-xs py-2 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="hidden sm:block">
          Summer sale discount off 60% off! <Link to="/" className="underline hover:text-book-accent">Shop Now</Link>
        </div>
        <div className="flex space-x-4">
          <span>Need help? Call us <a href="tel:+919876543210" className="hover:text-book-accent">+91 98765 43210</a></span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-book-beige border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <span className="font-serif font-bold text-3xl tracking-tight text-book-dark">Bookly.</span>
              </Link>
              <div className="hidden md:ml-10 md:flex md:space-x-8 items-center h-full">
                <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-book-accent text-sm font-medium uppercase tracking-wider transition-colors h-full">
                  Home
                </Link>
                
                {/* Genres Dropdown */}
                <div 
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setShowGenres(true)}
                  onMouseLeave={() => setShowGenres(false)}
                >
                  <button className="text-gray-900 inline-flex items-center px-1 border-b-2 border-transparent hover:border-book-accent text-sm font-medium uppercase tracking-wider transition-colors">
                    Genres <ChevronDown size={14} className="ml-1" />
                  </button>
                  {showGenres && (
                    <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-sm py-2 border border-gray-100 z-50">
                      {genres.map(genre => (
                        <button
                          key={genre}
                          onClick={() => handleGenreClick(genre)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-book-beige hover:text-book-accent transition-colors"
                        >
                          {genre}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/admin" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-book-accent text-sm font-medium uppercase tracking-wider transition-colors h-full">
                  Admin
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4 md:space-x-6">
              <form onSubmit={handleSearch} className="hidden lg:flex items-center relative mr-2">
                <input 
                  type="text" 
                  placeholder="Search books..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-4 pr-10 py-2 border border-gray-300 bg-white rounded-full focus:outline-none focus:border-book-accent text-sm w-48 xl:w-64"
                />
                <button type="submit" className="absolute right-3 text-gray-400 hover:text-book-accent transition-colors">
                  <Search size={18} />
                </button>
              </form>
              
              {user ? (
                <div className="flex items-center space-x-3 mr-2">
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">Hi, {user.name}</span>
                  <button onClick={logout} className="text-gray-600 hover:text-red-500 transition-colors" title="Logout">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-gray-600 hover:text-book-accent transition-colors mr-2 flex items-center space-x-1" title="Login">
                  <UserCircle className="h-6 w-6" />
                  <span className="hidden sm:inline text-sm font-medium">Sign In</span>
                </Link>
              )}
              <button 
                className="text-gray-600 hover:text-book-accent relative transition-colors flex items-center space-x-1"
                onClick={onCartClick}
              >
                <ShoppingCart className="h-6 w-6" />
                <span className="hidden sm:inline text-sm font-medium">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white transform bg-book-accent rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
