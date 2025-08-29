import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 bg-navy text-white shadow-lg z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-lightning-gold rounded-full flex items-center justify-center">
              <span className="text-navy font-bold text-lg">⚡</span>
            </div>
            <h1 className="text-2xl font-bold">Blue Lightning</h1>
          </Link>
          
          <nav className="flex space-x-4">
            <Link 
              to="/game" 
              className={`px-3 py-2 rounded-md font-semibold transition-colors ${
                location.pathname === '/game' 
                  ? 'bg-columbia-blue text-white' 
                  : 'text-white hover:bg-columbia-blue'
              }`}
            >
              Game
            </Link>
            <Link 
              to="/development" 
              className={`px-3 py-2 rounded-md font-semibold transition-colors ${
                location.pathname === '/development' 
                  ? 'bg-columbia-blue text-white' 
                  : 'text-white hover:bg-columbia-blue'
              }`}
            >
              Development
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}