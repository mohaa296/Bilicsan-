import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { Menu, X, Briefcase, ShoppingBag, LayoutDashboard, Mail, LogIn, UserPlus, LogOut } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: null },
    { name: 'Find Job', path: '/find-job', icon: Briefcase },
    { name: 'Order Job', path: '/order-job', icon: Briefcase },
    { name: 'Affiliate', path: '/affiliate', icon: ShoppingBag },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Contact Us', path: '/contact', icon: Mail },
  ];

  const ADMIN_EMAIL = 'maxmaadcabdi197@gmail.com';
  if (user?.email === ADMIN_EMAIL) {
    navLinks.push({ name: 'Admin', path: '/admin', icon: LayoutDashboard });
  }

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="https://picsum.photos/seed/bilicsan-logo/200/200" 
                alt="BILICSAN Logo" 
                className="w-12 h-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-bold text-gray-900 tracking-tight">BILICSAN JOBS</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-600 hover:text-emerald-600 font-medium transition-colors text-sm"
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 font-medium transition-colors text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-emerald-600 font-medium transition-colors text-sm flex items-center space-x-1"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors text-sm flex items-center space-x-1"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Sign Up</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-emerald-600 p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-gray-600 hover:text-emerald-600 font-medium text-lg"
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="w-full text-left text-red-600 font-medium text-lg pt-4 border-t border-gray-50"
            >
              Logout
            </button>
          ) : (
            <div className="space-y-4 pt-4 border-t border-gray-50">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block text-gray-600 font-medium text-lg"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="block bg-emerald-600 text-white px-4 py-3 rounded-xl text-center font-medium text-lg"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
