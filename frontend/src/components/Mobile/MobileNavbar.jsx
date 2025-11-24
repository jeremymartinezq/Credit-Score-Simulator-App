import { useState } from 'react';
import { Menu, X, LogOut, Book, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/useAuthStore';
import MobileBottomSheet from './MobileBottomSheet';

export const MobileNavbar = ({ onGlossaryClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-primary-600 dark:text-primary-400">
            💳 Credit Score
          </h1>
          
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        title="Menu"
        height="h-auto"
      >
        <div className="space-y-2">
          {/* User Info */}
          <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary-100 dark:bg-primary-800 rounded-full">
                <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {user?.email || 'User'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Account Settings</p>
              </div>
            </div>
          </div>
          
          {/* Menu Items */}
          <button
            onClick={() => {
              onGlossaryClick();
              setIsMenuOpen(false);
            }}
            className="w-full p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl transition-colors flex items-center gap-3"
          >
            <Book className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span className="font-medium text-gray-900 dark:text-white">Credit Glossary</span>
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full p-4 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-xl transition-colors flex items-center gap-3"
          >
            <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
            <span className="font-medium text-red-900 dark:text-red-300">Log Out</span>
          </button>
        </div>
      </MobileBottomSheet>
    </>
  );
};

export default MobileNavbar;

