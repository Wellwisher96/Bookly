import React, { useContext } from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, Users, ShoppingBag } from 'lucide-react';

const AdminLayout = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user || !user.isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { name: 'Inventory', path: '/admin', icon: BookOpen },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)]">
      <div className="w-full md:w-64 bg-gray-50 border-r border-gray-200 flex flex-col p-4">
        <h2 className="text-xl font-serif font-bold text-book-dark mb-8 pl-4">Admin Dashboard</h2>
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-book-accent/10 text-book-accent font-medium' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex-1 bg-white">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
