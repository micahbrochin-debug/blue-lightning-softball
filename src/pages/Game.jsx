import { useState, useEffect } from 'react';
import { SCHEDULE } from '../data/schedule';
import { initializeGameData, getStoredGameData, saveGameData, generateBattingOrder, generatePositions } from '../utils/gameUtils';
import ScheduleList from '../components/ScheduleList';
import BattingOrder from '../components/BattingOrder';
import InningSwitcher from '../components/InningSwitcher';
import DiamondField from '../components/DiamondField';

export default function Game() {
  const [selectedGameId, setSelectedGameId] = useState(SCHEDULE[0]?.id || null);
  const [gameData, setGameData] = useState({});
  const [currentInning, setCurrentInning] = useState(1);
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [undoStack, setUndoStack] = useState([]);

  // Load game data when component mounts or game selection changes
  useEffect(() => {
    if (selectedGameId) {
      const data = initializeGameData(selectedGameId);
      setGameData(data);
      setCurrentInning(data.currentInning || 1);
    }
  }, [selectedGameId]);

  const handleSelectGame = (gameId) => {
    setSelectedGameId(gameId);
    setSelectedPlayerId(null);
  };

  const handleUpdateBattingOrder = (newOrder) => {
    const allData = getStoredGameData();
    const updatedGameData = {
      ...gameData,
      battingOrder: newOrder
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handleStartGame = () => {
    const allData = getStoredGameData();
    const updatedGameData = {
      ...gameData,
      gameStarted: true
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handleInningChange = (inning) => {
    setCurrentInning(inning);
    const allData = getStoredGameData();
    const updatedGameData = {
      ...gameData,
      currentInning: inning
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handleUpdatePositions = (newPositions) => {
    // Save current state to undo stack
    setUndoStack(prev => [...prev.slice(-9), gameData.positions[currentInning]]);
    
    const allData = getStoredGameData();
    const updatedPositions = {
      ...gameData.positions,
      [currentInning]: newPositions
    };
    
    const updatedGameData = {
      ...gameData,
      positions: updatedPositions
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    
    const lastState = undoStack[undoStack.length - 1];
    const newUndoStack = undoStack.slice(0, -1);
    
    setUndoStack(newUndoStack);
    
    const allData = getStoredGameData();
    const updatedPositions = {
      ...gameData.positions,
      [currentInning]: lastState
    };
    
    const updatedGameData = {
      ...gameData,
      positions: updatedPositions
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handleRegenerateLineup = () => {
    const allData = getStoredGameData();
    const newBattingOrder = generateBattingOrder(selectedGameId, allData);
    const newPositions = generatePositions(selectedGameId, allData);
    
    const updatedGameData = {
      ...gameData,
      battingOrder: newBattingOrder,
      positions: newPositions
    };
    
    allData[selectedGameId] = updatedGameData;
    saveGameData(allData);
    setGameData(updatedGameData);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentGame = SCHEDULE.find(g => g.id === selectedGameId);
  const currentPositions = gameData.positions?.[currentInning] || {};

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="print-only mb-4">
        <h1 className="text-2xl font-bold text-center">Blue Lightning 8U</h1>
        {currentGame && (
          <p className="text-center">
            {new Date(currentGame.date).toLocaleDateString()} • 
            {currentGame.homeAway === 'home' ? ' vs. ' : ' @ '}
            {currentGame.opponent}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Schedule and Batting Order */}
        <div className="lg:col-span-1 space-y-6 no-print">
          <ScheduleList 
            selectedGameId={selectedGameId}
            onSelectGame={handleSelectGame}
          />
          
          {gameData.battingOrder && (
            <BattingOrder
              battingOrder={gameData.battingOrder}
              onUpdateBattingOrder={handleUpdateBattingOrder}
              gameStarted={gameData.gameStarted}
              onStartGame={handleStartGame}
              selectedPlayerId={selectedPlayerId}
              onSelectPlayer={setSelectedPlayerId}
            />
          )}

          {!gameData.gameStarted && (
            <button
              onClick={handleRegenerateLineup}
              className="btn-secondary w-full"
            >
              🎲 Regenerate Lineup
            </button>
          )}
        </div>

        {/* Right Column - Diamond and Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="no-print">
            <InningSwitcher 
              currentInning={currentInning}
              onInningChange={handleInningChange}
              gameStarted={gameData.gameStarted}
            />
          </div>

          {gameData.positions && (
            <DiamondField
              positions={currentPositions}
              onUpdatePositions={handleUpdatePositions}
              gameStarted={gameData.gameStarted}
              isLocked={isLocked}
              selectedPlayerId={selectedPlayerId}
              onSelectPlayer={setSelectedPlayerId}
            />
          )}

          {/* Game Controls */}
          {gameData.gameStarted && (
            <div className="flex justify-center space-x-4 no-print">
              <button
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ↶ Undo
              </button>
              
              <button
                onClick={() => setIsLocked(!isLocked)}
                className={`px-4 py-2 rounded-md font-semibold touch-target transition-colors ${
                  isLocked 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                }`}
              >
                {isLocked ? '🔒 Unlock' : '🔓 Lock'}
              </button>

              <button
                onClick={handlePrint}
                className="btn-primary"
              >
                🖨️ Print Lineup
              </button>
            </div>
          )}

          {/* Print-only lineup table */}
          {gameData.battingOrder && gameData.positions && (
            <div className="print-only">
              <h2 className="text-xl font-bold mb-4">Batting Order & Positions</h2>
              
              <div className="mb-6">
                <h3 className="font-bold mb-2">Batting Order:</h3>
                <ol className="list-decimal list-inside">
                  {gameData.battingOrder.map((playerId, index) => {
                    const player = { id: playerId, name: playerId };
                    return (
                      <li key={index}>
                        {player.name.charAt(0).toUpperCase() + player.name.slice(1)}
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div>
                <h3 className="font-bold mb-2">Positions by Inning:</h3>
                <table className="w-full border-collapse border border-gray-300 text-sm">
                  <thead>
                    <tr>
                      <th className="border border-gray-300 p-1">Position</th>
                      <th className="border border-gray-300 p-1">1</th>
                      <th className="border border-gray-300 p-1">2</th>
                      <th className="border border-gray-300 p-1">3</th>
                      <th className="border border-gray-300 p-1">4</th>
                      <th className="border border-gray-300 p-1">5</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['P', 'C', '1B', '2B', '3B', 'SS', 'SF', 'LF', 'RF'].map(position => (
                      <tr key={position}>
                        <td className="border border-gray-300 p-1 font-semibold">{position}</td>
                        {[1, 2, 3, 4, 5].map(inning => {
                          const playerId = gameData.positions[inning]?.[position];
                          const name = playerId ? playerId.charAt(0).toUpperCase() + playerId.slice(1) : '-';
                          return (
                            <td key={inning} className="border border-gray-300 p-1 text-center">
                              {name}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}