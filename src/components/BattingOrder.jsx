import { useState } from 'react';
import { ROSTER } from '../data/roster';

export default function BattingOrder({ 
  battingOrder, 
  onUpdateBattingOrder, 
  gameStarted,
  onStartGame,
  selectedPlayerId,
  onSelectPlayer 
}) {
  const [editMode, setEditMode] = useState(false);
  const [tempOrder, setTempOrder] = useState([]);

  const getPlayerName = (playerId) => {
    const player = ROSTER.find(p => p.id === playerId);
    return player ? player.name : 'Unknown';
  };

  const handleEditClick = () => {
    setTempOrder([...battingOrder]);
    setEditMode(true);
  };

  const handleSaveOrder = () => {
    onUpdateBattingOrder(tempOrder);
    setEditMode(false);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setTempOrder([]);
  };

  const movePlayer = (fromIndex, toIndex) => {
    const newOrder = [...tempOrder];
    const [movedPlayer] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, movedPlayer);
    setTempOrder(newOrder);
  };

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData('text/plain'));
    if (dragIndex !== dropIndex) {
      movePlayer(dragIndex, dropIndex);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-navy">Batting Order</h2>
        {!gameStarted && !editMode && (
          <button
            onClick={handleEditClick}
            className="btn-secondary text-sm"
          >
            Edit Order
          </button>
        )}
      </div>

      {editMode ? (
        <div>
          <div className="space-y-2 mb-4">
            {tempOrder.map((playerId, index) => (
              <div
                key={`${playerId}-${index}`}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className="flex items-center p-2 bg-white border-2 border-dashed border-gray-300 rounded-lg cursor-move hover:border-columbia-blue transition-colors"
              >
                <span className="w-8 h-8 bg-navy text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <span className="font-semibold">{getPlayerName(playerId)}</span>
                <span className="ml-auto text-gray-400">⋮⋮</span>
              </div>
            ))}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleSaveOrder}
              className="btn-primary text-sm"
            >
              Save Order
            </button>
            <button
              onClick={handleCancelEdit}
              className="px-4 py-2 border-2 border-gray-300 rounded-md text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="space-y-2 mb-4">
            {battingOrder.map((playerId, index) => (
              <div
                key={`${playerId}-${index}`}
                onClick={() => onSelectPlayer?.(playerId)}
                className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                  selectedPlayerId === playerId
                    ? 'bg-lightning-gold border-2 border-navy'
                    : 'bg-white border-2 border-gray-200 hover:border-columbia-blue'
                }`}
              >
                <span className="w-8 h-8 bg-navy text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <span className="font-semibold">{getPlayerName(playerId)}</span>
              </div>
            ))}
          </div>
          
          {!gameStarted && (
            <button
              onClick={onStartGame}
              className="btn-primary w-full"
            >
              Start Game
            </button>
          )}
          
          {gameStarted && (
            <div className="text-center text-green-600 font-semibold">
              ✓ Game Started - Order Locked
            </div>
          )}
        </div>
      )}
    </div>
  );
}