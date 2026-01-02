import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/favicon.ico" alt="Aadhi Aluminium" className="h-8 w-8" />
              <span className="text-xl font-bold text-gray-800">Aadhi Aluminium</span>
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">About</Link>
            <Link to="/contact" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">Contact</Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-gray-900">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link to="/" onClick={closeMenu} className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium">Home</Link>
            <Link to="/about" onClick={closeMenu} className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium">About</Link>
            <Link to="/contact" onClick={closeMenu} className="text-gray-600 hover:text-gray-900 block px-3 py-2 text-base font-medium">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar