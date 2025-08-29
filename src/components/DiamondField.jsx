import { useState } from 'react';
import { ROSTER, POSITIONS } from '../data/roster';

export default function DiamondField({ 
  positions, 
  onUpdatePositions, 
  gameStarted, 
  isLocked,
  selectedPlayerId,
  onSelectPlayer 
}) {
  const [draggedPlayer, setDraggedPlayer] = useState(null);
  const [draggedFromPosition, setDraggedFromPosition] = useState(null);

  const getPlayerName = (playerId) => {
    if (!playerId) return '';
    const player = ROSTER.find(p => p.id === playerId);
    return player ? player.name : 'Unknown';
  };

  const handleDragStart = (e, playerId, position) => {
    if (!gameStarted || isLocked) {
      e.preventDefault();
      return;
    }
    setDraggedPlayer(playerId);
    setDraggedFromPosition(position);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetPosition) => {
    e.preventDefault();
    
    if (!draggedPlayer || !draggedFromPosition || draggedFromPosition === targetPosition) {
      return;
    }

    const newPositions = { ...positions };
    const targetPlayer = newPositions[targetPosition];
    
    // Swap players
    newPositions[targetPosition] = draggedPlayer;
    newPositions[draggedFromPosition] = targetPlayer;
    
    onUpdatePositions(newPositions);
    setDraggedPlayer(null);
    setDraggedFromPosition(null);
  };

  const handlePlayerClick = (playerId) => {
    if (onSelectPlayer) {
      onSelectPlayer(playerId);
    }
  };

  // Position coordinates for realistic diamond layout matching the field image
  const positionCoords = {
    P: { top: '65%', left: '50%' },      // Pitcher's mound
    C: { top: '85%', left: '50%' },      // Home plate/Catcher
    '1B': { top: '55%', left: '75%' },   // First base
    '2B': { top: '35%', left: '62%' },   // Second base
    '3B': { top: '55%', left: '25%' },   // Third base
    SS: { top: '40%', left: '38%' },     // Shortstop
    SF: { top: '28%', left: '50%' },     // Short field (shallow center)
    LF: { top: '18%', left: '25%' },     // Left field
    RF: { top: '18%', left: '75%' }      // Right field
  };

  return (
    <div className="relative">
      <h3 className="text-lg font-bold text-navy mb-2 text-center">
        Field Positions {!gameStarted && '(Start game to edit)'}
      </h3>
      
      <div 
        className="relative w-full h-96 rounded-2xl border-4 border-green-600 overflow-hidden shadow-lg"
        style={{
          backgroundImage: 'url(/assets/softball-field.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >

        {/* Position slots */}
        {POSITIONS.map((position) => {
          const playerId = positions[position];
          const coords = positionCoords[position];
          const isSelected = selectedPlayerId === playerId;
          
          return (
            <div
              key={position}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ top: coords.top, left: coords.left }}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, position)}
            >
              {/* Position label */}
              <div className="text-xs font-bold text-white text-center mb-1 bg-navy bg-opacity-75 px-2 py-1 rounded">
                {position}
              </div>
              
              {/* Player chip */}
              {playerId ? (
                <div
                  draggable={gameStarted && !isLocked}
                  onDragStart={(e) => handleDragStart(e, playerId, position)}
                  onClick={() => handlePlayerClick(playerId)}
                  className={`player-chip ${
                    isSelected ? 'ring-4 ring-navy' : ''
                  } ${
                    gameStarted && !isLocked 
                      ? 'cursor-move hover:scale-110' 
                      : 'cursor-pointer'
                  } transition-all`}
                  title={getPlayerName(playerId)}
                >
                  <span className="text-xs font-bold">
                    {getPlayerName(playerId).charAt(0)}
                  </span>
                </div>
              ) : (
                <div className="diamond-position bg-gray-100 border-dashed">
                  <span className="text-gray-400 text-xs">Empty</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Game controls */}
      <div className="mt-4 text-center space-x-4">
        {gameStarted && !isLocked && (
          <p className="text-sm text-gray-600 mb-2">
            Drag players to swap positions
          </p>
        )}
        
        {isLocked && (
          <div className="text-center text-red-600 font-semibold text-sm">
            🔒 Positions Locked
          </div>
        )}
      </div>
    </div>
  );
}