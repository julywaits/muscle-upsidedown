
import React from 'react';
import { TrainingLog } from '../types';

interface Props {
  history: TrainingLog[];
}

const History: React.FC<Props> = ({ history }) => {
  const recentLogs = history.slice(0, 7);

  return (
    <div className="space-y-3">
      <h3 className="text-gray-600 text-[10px] font-bold flex items-center gap-2 uppercase tracking-[0.2em]">
        <span className="w-1 h-3 bg-red-900"></span>
        Recent_Logs_History
      </h3>
      {recentLogs.length === 0 ? (
        <div className="st-card p-4 text-center text-gray-700 text-xs italic">
          No experiments logged yet.
        </div>
      ) : (
        <div className="space-y-2">
          {recentLogs.map((log, idx) => (
            <div key={idx} className="st-card p-3 flex justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
              <span className="text-red-900 text-xs font-bold">{log.date}</span>
              <div className="flex gap-2">
                {log.groups.map(g => (
                  <span key={g} className="text-[10px] text-white/60 border-b border-red-900 px-1">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
