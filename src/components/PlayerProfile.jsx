import { useState, useEffect } from 'react';
import { FOCUS_AREAS, DRILL_LIBRARY } from '../data/drills';

export default function PlayerProfile({ player, onClose }) {
  const [focusAreas, setFocusAreas] = useState(new Set());

  useEffect(() => {
    // Load saved focus areas from localStorage
    const saved = localStorage.getItem(`blueLightning_focus_${player.id}`);
    if (saved) {
      setFocusAreas(new Set(JSON.parse(saved)));
    }
  }, [player.id]);

  const toggleFocusArea = (area) => {
    const newFocusAreas = new Set(focusAreas);
    if (newFocusAreas.has(area)) {
      newFocusAreas.delete(area);
    } else {
      newFocusAreas.add(area);
    }
    
    setFocusAreas(newFocusAreas);
    localStorage.setItem(
      `blueLightning_focus_${player.id}`, 
      JSON.stringify([...newFocusAreas])
    );
  };

  const selectedAreas = [...focusAreas];
  const allDrills = selectedAreas.flatMap(area => 
    DRILL_LIBRARY[area]?.map(drill => ({ ...drill, category: area })) || []
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b-2 border-columbia-blue p-4 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 relative">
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
                  <span className="text-xl font-bold text-navy">
                    {player.name.charAt(0)}
                  </span>
                </div>
                {/* Player initial overlay */}
                <div className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center">
                  <span className="text-xl font-bold text-white drop-shadow-lg">
                    {player.name.charAt(0)}
                  </span>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-navy">{player.name}</h2>
                <p className="text-gray-600">Player Development</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xl font-bold transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Focus Areas */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-navy mb-3">
              Focus Areas {focusAreas.size > 0 && `(${focusAreas.size})`}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FOCUS_AREAS.map((area) => (
                <button
                  key={area}
                  onClick={() => toggleFocusArea(area)}
                  className={`p-3 rounded-lg border-2 font-semibold transition-all touch-target ${
                    focusAreas.has(area)
                      ? 'bg-columbia-blue text-white border-columbia-blue shadow-lg'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-columbia-blue hover:shadow-md'
                  }`}
                >
                  <span className="mr-2">
                    {focusAreas.has(area) ? '⭐' : '☆'}
                  </span>
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Drills */}
          {allDrills.length > 0 ? (
            <div>
              <h3 className="text-lg font-bold text-navy mb-3">
                Recommended Drills ({allDrills.length})
              </h3>
              <div className="space-y-4">
                {allDrills.map((drill, index) => (
                  <div
                    key={`${drill.category}-${index}`}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-navy">{drill.title}</h4>
                      <span className="text-xs bg-columbia-blue text-white px-2 py-1 rounded-full">
                        {drill.category}
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm mb-3">{drill.description}</p>
                    {drill.link && (
                      <a
                        href={drill.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm text-columbia-blue hover:text-navy font-semibold"
                      >
                        🎥 Watch Video
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-1M14 6h6m0 0v6m0-6L10 16" />
                        </svg>
                      </a>
                    )}
                    <div className="mt-3 flex items-center text-xs text-gray-500">
                      <span className="bg-lightning-gold text-navy px-2 py-1 rounded-full mr-2">⚡</span>
                      Try this 5 minutes before dinner!
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">🥎</div>
              <h3 className="font-bold text-navy mb-2">Ready to Practice!</h3>
              <p className="text-gray-600">
                Select focus areas above to see recommended drills for {player.name}.
              </p>
            </div>
          )}

          {focusAreas.size > 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🏆</span>
                <div>
                  <h4 className="font-bold text-navy">Great Job Coach!</h4>
                  <p className="text-sm text-gray-700">
                    You've set {focusAreas.size} focus area{focusAreas.size !== 1 ? 's' : ''} for {player.name}. 
                    Keep practicing these skills!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}