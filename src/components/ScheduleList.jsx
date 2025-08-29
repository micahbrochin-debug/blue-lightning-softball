import { SCHEDULE, formatGameDate } from '../data/schedule';

export default function ScheduleList({ selectedGameId, onSelectGame }) {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-bold text-navy mb-4">Schedule</h2>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {SCHEDULE.map((game) => (
          <button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className={`w-full p-3 rounded-lg text-left touch-target transition-all ${
              selectedGameId === game.id
                ? 'bg-columbia-blue text-white shadow-lg'
                : 'bg-white border-2 border-gray-200 hover:border-columbia-blue hover:shadow-md'
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">
                  {formatGameDate(game.date)}
                </div>
                <div className="text-sm opacity-90">
                  {game.homeAway === 'home' ? 'vs.' : '@'} {game.opponent}
                </div>
              </div>
              {game.field && (
                <div className="text-xs opacity-75">
                  Field {game.field}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}