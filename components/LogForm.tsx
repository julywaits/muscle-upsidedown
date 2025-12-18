
import React, { useState } from 'react';
import { MuscleGroup } from '../types';

interface Props {
  onLog: (groups: MuscleGroup[]) => void;
  completed: boolean;
}

const LogForm: React.FC<Props> = ({ onLog, completed }) => {
  const [selected, setSelected] = useState<MuscleGroup[]>([]);

  const toggleGroup = (group: MuscleGroup) => {
    if (completed) return;
    setSelected(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  return (
    <div className="st-card p-6 border-2 border-red-900/30">
      <h3 className="text-sm text-red-600 mb-6 flex items-center gap-2 uppercase font-bold tracking-widest">
        <span className="w-2 h-2 bg-red-600 animate-ping"></span>
        Subject_Calibration
      </h3>
      
      <div className="grid grid-cols-1 gap-3 mb-8">
        {[
          { id: 'LEGS', label: 'LEG_QUOTA', icon: 'L' },
          { id: 'BACK', label: 'BACK_QUOTA', icon: 'B' },
          { id: 'CHEST', label: 'CORE_QUOTA', icon: 'C' }
        ].map(item => (
          <div 
            key={item.id}
            onClick={() => toggleGroup(item.id as MuscleGroup)}
            className={`flex items-center p-3 border transition-all cursor-pointer ${
              selected.includes(item.id as MuscleGroup) 
                ? 'border-red-600 bg-red-900/20 text-white shadow-[0_0_10px_rgba(231,34,46,0.3)]' 
                : 'border-white/5 text-gray-500 hover:border-white/20'
            } ${completed ? 'opacity-30' : ''}`}
          >
            <span className="text-xs mr-4 px-2 border border-current">{item.icon}</span>
            <span className="text-sm font-bold uppercase tracking-widest">{item.label}</span>
            {selected.includes(item.id as MuscleGroup) && (
              <div className="ml-auto text-red-600">★</div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => onLog(selected)}
        disabled={completed || selected.length === 0}
        className={`w-full py-4 font-bold text-lg tracking-[0.2em] uppercase transition-all shadow-xl ${
          completed 
            ? 'bg-gray-900 border border-gray-800 text-gray-700' 
            : selected.length > 0 
              ? 'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98] shadow-red-900/50' 
              : 'bg-black border border-red-900/50 text-red-900 cursor-not-allowed'
        }`}
      >
        {completed ? 'LOG_STORED' : 'Confirm_Sacrifice'}
      </button>
    </div>
  );
};

export default LogForm;
