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
              {/* Player Avatar Placeholder */}
              <div className="w-20 h-20 mx-auto mb-3 bg-lightning-gold rounded-full border-4 border-navy flex items-center justify-center">
                <span className="text-2xl font-bold text-navy">
                  {player.name.charAt(0)}
                </span>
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