import { Link } from 'react-router-dom';
import { getNextGame, formatGameDate } from '../data/schedule';

export default function Landing() {
  const nextGame = getNextGame();

  return (
    <div className="min-h-screen bg-gradient-to-br from-columbia-blue to-blue-400 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-4xl w-full text-center">
          {/* Sandy Plains Logo */}
          <div className="mb-8">
            <div className="w-64 h-48 mx-auto flex items-center justify-center">
              <img 
                src="/assets/sandy-plains-logo.png" 
                alt="Sandy Plains Softball Logo"
                className="w-full h-full object-contain drop-shadow-xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div style={{display: 'none'}} className="text-white text-center bg-navy bg-opacity-75 px-6 py-4 rounded-xl">
                <div className="text-3xl font-bold mb-2">SANDY PLAINS</div>
                <div className="text-xl">RECREATION</div>
                <div className="text-lg">SOFTBALL</div>
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Welcome to the<br />
            <span className="text-lightning-gold">Blue Lightning</span><br />
            Dugout!
          </h1>
          
          <p className="text-xl text-white mb-12 drop-shadow">
            Your all-in-one team management app
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
            <Link 
              to="/game" 
              className="card hover:shadow-xl transition-all transform hover:scale-105 w-full md:w-80"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">⚡</div>
                <h2 className="text-2xl font-bold text-navy mb-2">Game Lineups</h2>
                <p className="text-gray-600">
                  Schedule, batting orders, and field positions
                </p>
              </div>
            </Link>

            <Link 
              to="/development" 
              className="card hover:shadow-xl transition-all transform hover:scale-105 w-full md:w-80"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🥎</div>
                <h2 className="text-2xl font-bold text-navy mb-2">Player Development</h2>
                <p className="text-gray-600">
                  Individual focus areas and practice drills
                </p>
              </div>
            </Link>
          </div>

          {/* Next Game Card */}
          {nextGame && (
            <div className="card max-w-md mx-auto bg-white/90 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-navy mb-2">Next Game</h3>
              <p className="text-gray-700">
                <span className="font-semibold">{formatGameDate(nextGame.date)}</span> •{' '}
                {nextGame.homeAway === 'home' ? 'vs.' : '@'} {nextGame.opponent}
                {nextGame.field && ` • Field ${nextGame.field}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}