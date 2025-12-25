
import React from 'react';
import { MOCK_SCORES } from '../constants';

const ScoreBoard: React.FC = () => {
  return (
    <div className="bg-white border-b overflow-x-auto shadow-sm">
      <div className="flex items-center min-w-max px-4">
        <div className="bg-gray-900 text-white text-[10px] font-bold px-3 py-4 flex items-center justify-center uppercase vertical-text mr-4">
          Latest Scores
        </div>
        {MOCK_SCORES.map((score) => (
          <div key={score.id} className="flex border-r last:border-r-0 px-6 py-4 items-center space-x-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex flex-col space-y-1">
              <div className="flex justify-between items-center space-x-8">
                <span className="text-xs font-bold text-gray-900">{score.homeTeam}</span>
                <span className="text-sm font-black font-oswald">{score.homeScore}</span>
              </div>
              <div className="flex justify-between items-center space-x-8">
                <span className="text-xs font-bold text-gray-900">{score.awayTeam}</span>
                <span className="text-sm font-black font-oswald">{score.awayScore}</span>
              </div>
            </div>
            <div className="flex flex-col items-center text-[10px] font-bold">
              <span className={score.status === 'LIVE' ? 'text-red-600 animate-pulse' : 'text-gray-400'}>
                {score.status}
              </span>
              <span className="text-gray-500">{score.time}</span>
            </div>
          </div>
        ))}
        <button className="flex items-center px-4 text-xs font-bold text-gray-500 hover:text-red-600">
          ALL SCORES <i className="fa-solid fa-chevron-right ml-2"></i>
        </button>
      </div>
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
      `}</style>
    </div>
  );
};

export default ScoreBoard;
