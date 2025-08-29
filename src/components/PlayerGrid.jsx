import { ROSTER } from '../data/roster';

export default function PlayerGrid({ onSelectPlayer }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-navy text-center">Select a Player</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {ROSTER.map((player) => (
          <button
            key={player.id}
            onClick={() => onSelectPlayer(player)}
            className="card hover:shadow-xl transform hover:scale-105 transition-all touch-target"
          >
            <div className="text-center">
              {/* Player Avatar - Softball Image */}
              <div className="w-20 h-20 mx-auto mb-3 relative">
                <img 
                  src="/assets/softball-ball.jpg" 
                  alt="Softball"
                  className="w-full h-full object-cover rounded-full border-4 border-navy shadow-lg"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback if image fails to load */}
                <div 
                  style={{display: 'none'}} 
                  className="w-full h-full bg-lightning-gold rounded-full border-4 border-navy flex items-center justify-center absolute top-0 left-0"
                >
                  <span className="text-2xl font-bold text-navy">
                    {player.name.charAt(0)}
                  </span>
                </div>
                {/* Player initial overlay */}
                <div className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white drop-shadow-lg">
                    {player.name.charAt(0)}
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-navy text-lg">{player.name}</h3>
              <p className="text-sm text-gray-600 mt-1">Tap to view drills</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}