import { useState } from 'react';
import { Car, Menu, X, Phone, MapPin } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'cars', label: 'Our Cars' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <nav className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <Car className="h-8 w-8" />
            <span className="font-bold text-xl">AutoHub Addis</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`hover:text-orange-200 transition-colors font-medium ${
                  currentPage === item.id ? 'text-orange-200 border-b-2 border-orange-200' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center space-x-4 text-sm">
              <a href="tel:+251911234567" className="flex items-center space-x-1 hover:text-orange-200">
                <Phone className="h-4 w-4" />
                <span>+251 911 234 567</span>
              </a>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-orange-700"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded hover:bg-orange-700 ${
                  currentPage === item.id ? 'bg-orange-700' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-2 text-sm border-t border-orange-500 mt-2 pt-4">
              <a href="tel:+251911234567" className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+251 911 234 567</span>
              </a>
              <div className="flex items-center space-x-2 mt-2">
                <MapPin className="h-4 w-4" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
