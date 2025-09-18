import React, { useState } from 'react';
import { ChevronRight, Menu, X, Car } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'problem', label: 'Problem & Impact' },
    { id: 'architecture', label: 'System Architecture' },
    { id: 'features', label: 'Features & Innovations' },
    { id: 'results', label: 'Results & Contact' }
  ];

  const navigateToPage = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Car className="w-8 h-8 text-yellow-500" />
              <span className="text-xl font-bold text-black">SUMO AI Traffic</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => navigateToPage(page.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    currentPage === page.id
                      ? 'text-yellow-600 border-b-2 border-yellow-500'
                      : 'text-gray-700 hover:text-yellow-600'
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => navigateToPage(page.id)}
                  className={`block w-full text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    currentPage === page.id
                      ? 'text-yellow-600 bg-yellow-50'
                      : 'text-gray-700 hover:text-yellow-600 hover:bg-gray-50'
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main className="pt-16">
        {currentPage === 'home' && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black mb-4">SUMO AI Traffic Management</h1>
              <p className="text-xl text-gray-600 mb-8">Revolutionary AI-powered traffic management system</p>
              <button
                onClick={() => navigateToPage('problem')}
                className="inline-flex items-center px-6 py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition-colors duration-200"
              >
                Get Started
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        )}
        
        {currentPage === 'problem' && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black mb-4">Traffic Problems</h1>
              <p className="text-xl text-gray-600">Understanding traffic challenges in Indian cities</p>
            </div>
          </div>
        )}
        
        {currentPage === 'architecture' && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black mb-4">System Architecture</h1>
              <p className="text-xl text-gray-600">Comprehensive layered approach to traffic management</p>
            </div>
          </div>
        )}
        
        {currentPage === 'features' && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black mb-4">Features & Innovations</h1>
              <p className="text-xl text-gray-600">Cutting-edge technologies and innovative approaches</p>
            </div>
          </div>
        )}
        
        {currentPage === 'results' && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black mb-4">Results & Contact</h1>
              <p className="text-xl text-gray-600">Measurable improvements and contact information</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
