
import React from 'react';
import { TrainingStage, TrainingLog } from '../types';

interface Props {
  stage: TrainingStage;
  daysPassed: number;
  history: TrainingLog[];
}

const Stats: React.FC<Props> = ({ stage, daysPassed, history }) => {
  const calculateStreak = () => {
    if (history.length === 0) return 0;
    const sorted = [...history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    let streak = 0;
    let curr = new Date();
    curr.setHours(0,0,0,0);
    const last = new Date(sorted[0].date);
    last.setHours(0,0,0,0);
    if (Math.floor((curr.getTime() - last.getTime()) / 86400000) > 1) return 0;
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0) {
        const d1 = new Date(sorted[i-1].date);
        const d2 = new Date(sorted[i].date);
        if (Math.floor((d1.getTime() - d2.getTime()) / 86400000) !== 1) break;
      }
      streak++;
    }
    return streak;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-[12px] text-red-900 font-bold px-1">
        <span className="animate-pulse">● HAWKINS_LAB_PROTOCOL</span>
        <span>SUB_ID_404</span>
      </div>
      
      <div className="st-card p-5 border-l-4 border-red-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <div className="text-4xl">011</div>
        </div>
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <div className="text-[10px] text-gray-500 uppercase">Current Experiment Phase</div>
            <div className="text-lg st-title flicker-text">{stage}</div>
            <div className="text-[10px] text-red-800">DAYS_SINCE_EXPOSURE: {daysPassed}</div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-white leading-none">{calculateStreak()}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">Streak_Level</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
