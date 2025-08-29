export default function InningSwitcher({ currentInning, onInningChange, gameStarted }) {
  const innings = [1, 2, 3, 4, 5];

  return (
    <div className="flex justify-center mb-4">
      <div className="flex bg-gray-200 rounded-lg p-1">
        {innings.map((inning) => (
          <button
            key={inning}
            onClick={() => onInningChange(inning)}
            disabled={!gameStarted}
            className={`px-4 py-2 rounded-md font-semibold transition-colors touch-target ${
              currentInning === inning
                ? 'bg-navy text-white shadow-lg'
                : gameStarted
                ? 'text-gray-700 hover:bg-white hover:shadow-md'
                : 'text-gray-400 cursor-not-allowed'
            }`}
          >
            {inning}
          </button>
        ))}
      </div>
    </div>
  );
}