import { ROSTER, POSITIONS } from '../data/roster.js';

// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate batting order with variation from previous games
export function generateBattingOrder(gameId, existingGameData = {}) {
  let attempts = 0;
  let bestOrder = shuffleArray(ROSTER.map(p => p.id));
  let bestScore = 0;

  // Try multiple shuffles to find the best variation
  while (attempts < 10) {
    const testOrder = shuffleArray(ROSTER.map(p => p.id));
    let score = 0;
    
    // Score based on variation from previous games
    Object.values(existingGameData).forEach(gameData => {
      if (gameData.battingOrder) {
        testOrder.forEach((playerId, position) => {
          if (gameData.battingOrder[position] !== playerId) {
            score += 1;
          }
        });
      }
    });

    if (score > bestScore) {
      bestScore = score;
      bestOrder = testOrder;
    }
    attempts++;
  }

  return bestOrder;
}

// Generate positions for all 5 innings with fairness
export function generatePositions(gameId, existingGameData = {}) {
  const innings = {};
  const playerPositionCounts = {};
  
  // Initialize position counts
  ROSTER.forEach(player => {
    playerPositionCounts[player.id] = {};
    POSITIONS.forEach(pos => {
      playerPositionCounts[player.id][pos] = 0;
    });
  });

  // Count existing positions from other games
  Object.values(existingGameData).forEach(gameData => {
    if (gameData.positions) {
      Object.values(gameData.positions).forEach(inning => {
        Object.entries(inning).forEach(([position, playerId]) => {
          if (playerPositionCounts[playerId]) {
            playerPositionCounts[playerId][position]++;
          }
        });
      });
    }
  });

  // Generate positions for each inning
  for (let inning = 1; inning <= 5; inning++) {
    const availablePositions = [...POSITIONS];
    const availablePlayers = [...ROSTER.map(p => p.id)];
    const inningPositions = {};

    // Assign positions trying to minimize repeats
    while (availablePositions.length > 0 && availablePlayers.length > 0) {
      const position = availablePositions.pop();
      
      // Find player with lowest count for this position
      let bestPlayer = availablePlayers[0];
      let lowestCount = playerPositionCounts[bestPlayer][position];
      
      availablePlayers.forEach(playerId => {
        if (playerPositionCounts[playerId][position] < lowestCount) {
          bestPlayer = playerId;
          lowestCount = playerPositionCounts[playerId][position];
        }
      });

      // Assign position and update counts
      inningPositions[position] = bestPlayer;
      playerPositionCounts[bestPlayer][position]++;
      
      // Remove assigned player from available list
      const playerIndex = availablePlayers.indexOf(bestPlayer);
      availablePlayers.splice(playerIndex, 1);
    }

    innings[inning] = inningPositions;
  }

  return innings;
}

// Get stored game data from localStorage
export function getStoredGameData() {
  try {
    const stored = localStorage.getItem('blueLightning_gameData');
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error loading game data:', error);
    return {};
  }
}

// Save game data to localStorage
export function saveGameData(gameData) {
  try {
    localStorage.setItem('blueLightning_gameData', JSON.stringify(gameData));
  } catch (error) {
    console.error('Error saving game data:', error);
  }
}

// Initialize game data for a specific game
export function initializeGameData(gameId) {
  const existingData = getStoredGameData();
  
  if (!existingData[gameId]) {
    existingData[gameId] = {
      gameStarted: false,
      battingOrder: generateBattingOrder(gameId, existingData),
      positions: generatePositions(gameId, existingData),
      currentInning: 1
    };
    saveGameData(existingData);
  }
  
  return existingData[gameId];
}