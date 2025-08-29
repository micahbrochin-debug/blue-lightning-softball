export const SCHEDULE = [
  { id: "2025-09-03-804", date: "2025-09-03", opponent: "804", homeAway: "away", field: "804" },
  { id: "2025-09-06-806", date: "2025-09-06", opponent: "Red Lightning", homeAway: "away", field: "806" },
  { id: "2025-09-10-803", date: "2025-09-10", opponent: "Pink Pandas", homeAway: "away", field: "803" },
  { id: "2025-09-13-805", date: "2025-09-13", opponent: "Diamond Divas", homeAway: "home", field: "805" },
  { id: "2025-09-17-801", date: "2025-09-17", opponent: "Red Vipers", homeAway: "away", field: "801" },
  { id: "2025-10-01-804", date: "2025-10-01", opponent: "804", homeAway: "home", field: "" },
  { id: "2025-10-04-808", date: "2025-10-04", opponent: "808", homeAway: "home", field: "" },
  { id: "2025-10-08-803", date: "2025-10-08", opponent: "Pink Pandas", homeAway: "home", field: "" },
  { id: "2025-10-11-807", date: "2025-10-11", opponent: "Green Queens", homeAway: "home", field: "" },
  { id: "2025-10-15-801", date: "2025-10-15", opponent: "Red Vipers", homeAway: "home", field: "" },
  { id: "2025-10-18-806", date: "2025-10-18", opponent: "Red Lightning", homeAway: "away", field: "806" },
  { id: "2025-10-20-804", date: "2025-10-20", opponent: "804", homeAway: "away", field: "804" }
];

export const formatGameDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric'
  });
};

export const getNextGame = () => {
  const now = new Date();
  const upcomingGames = SCHEDULE.filter(game => new Date(game.date) > now);
  return upcomingGames.length > 0 ? upcomingGames[0] : null;
};