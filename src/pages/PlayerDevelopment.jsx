import { useState } from 'react';
import PlayerGrid from '../components/PlayerGrid';
import PlayerProfile from '../components/PlayerProfile';

export default function PlayerDevelopment() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const handleSelectPlayer = (player) => {
    setSelectedPlayer(player);
  };

  const handleCloseProfile = () => {
    setSelectedPlayer(null);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">
            Player Development
          </h1>
          <p className="text-gray-600">
            Select a player to customize their practice focus areas and view recommended drills
          </p>
        </div>

        <PlayerGrid onSelectPlayer={handleSelectPlayer} />

        {selectedPlayer && (
          <PlayerProfile 
            player={selectedPlayer} 
            onClose={handleCloseProfile}
          />
        )}
      </div>
    </div>
  );
}