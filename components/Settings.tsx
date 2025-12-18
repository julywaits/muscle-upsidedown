
import React, { useState } from 'react';

interface Props {
  settings: { weight: number, age: number };
  onUpdate: (weight: number, age: number) => void;
  onReset: () => void;
}

const Settings: React.FC<Props> = ({ settings, onUpdate, onReset }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [weight, setWeight] = useState(settings.weight);
  const [age, setAge] = useState(settings.age);

  return (
    <div className="mt-8 border-t border-red-900/20 pt-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-red-900 text-[10px] font-bold hover:text-red-600 uppercase tracking-widest"
      >
        {isOpen ? 'Close_Access_Panel' : 'Open_Laboratory_Settings'}
      </button>

      {isOpen && (
        <div className="mt-4 st-card p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-gray-600 font-bold mb-1 uppercase">Mass_KG</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full p-2 bg-black border border-red-900/50 text-red-500 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-600 font-bold mb-1 uppercase">Age_Years</label>
              <input 
                type="number" 
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full p-2 bg-black border border-red-900/50 text-red-500 text-sm focus:outline-none focus:border-red-600"
              />
            </div>
          </div>
          <button 
            onClick={() => onUpdate(weight, age)}
            className="w-full py-2 bg-red-900/20 border border-red-900 text-red-600 text-xs font-bold hover:bg-red-900/40 transition-colors"
          >
            UPDATE_BIOMETRICS
          </button>
          
          <div className="pt-4 border-t border-red-900/20">
            <button 
              onClick={onReset}
              className="text-red-500 text-[10px] font-bold hover:text-white uppercase"
            >
              ☢ INITIALIZE_DATA_PURGE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
