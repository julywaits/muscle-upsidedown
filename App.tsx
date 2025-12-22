
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { UserData, TrainingLog, MuscleGroup, TrainingStage, DAILY_GAINS, TARGET_WEIGHT } from './types';
import HourglassCard from './components/HourglassCard';
import LogForm from './components/LogForm';
import Stats from './components/Stats';
import History from './components/History';
import Settings from './components/Settings';
import { saveToSupabase, loadFromSupabase, getDeviceId } from './src/utils/supabase';

const INITIAL_DATA: UserData = {
  startDate: new Date().toISOString(),
  accumulated: { LEGS: 0, BACK: 0, CHEST: 0 },
  history: [],
  settings: { weight: 70, age: 25 }
};

// 1. 字母灯墙背景组件
const AlphabetWall = () => {
  const rows = [
    "ABCDEFGH",
    "IJKLMNOPQ",
    "RSTUVWXYZ"
  ];
  const colors = ["#E7222E", "#4CAF50", "#2196F3", "#FFEB3B", "#FFFFFF", "#9C27B0"];

  return (
    <div className="alphabet-wall">
      {rows.map((row, idx) => (
        <div key={idx} className="alphabet-row">
          <div className="wire" style={{ transform: `rotate(${idx % 2 === 0 ? '0.5deg' : '-0.5deg'})` }}></div>
          {row.split('').map((char, cidx) => {
            const color = colors[(idx * row.length + cidx) % colors.length];
            return (
              <div key={cidx} className="relative group">
                <span className="opacity-40">{char}</span>
                <div 
                  className="light-bulb" 
                  style={{ 
                    '--color': color, 
                    '--d': `${Math.random() * 3 + 1}s`,
                    backgroundColor: color 
                  } as any}
                ></div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// 2. 底部镜像世界 Logo 组件
const UpsideDownLogo = () => (
  <div className="flex flex-col items-center py-12 opacity-60 mt-4 select-none">
    {/* 上部分：少年骑行剪影 */}
    <div className="flex gap-4 mb-2">
       <svg width="45" height="28" viewBox="0 0 100 60" fill="white">
         <circle cx="20" cy="45" r="10" stroke="white" strokeWidth="2" fill="none"/>
         <circle cx="65" cy="45" r="10" stroke="white" strokeWidth="2" fill="none"/>
         <path d="M20 45 L40 20 L65 45 M40 20 L40 8 M32 8 L48 8" stroke="white" strokeWidth="3" fill="none"/>
         <circle cx="40" cy="5" r="4" fill="white"/>
       </svg>
       <svg width="45" height="28" viewBox="0 0 100 60" fill="white" className="ml-[-10px]">
         <circle cx="25" cy="45" r="8" stroke="white" strokeWidth="2" fill="none"/>
         <circle cx="60" cy="45" r="8" stroke="white" strokeWidth="2" fill="none"/>
         <path d="M25 45 L42 25 L60 45 M42 25 L42 12" stroke="white" strokeWidth="3" fill="none"/>
         <circle cx="42" cy="7" r="4" fill="white"/>
       </svg>
    </div>
    
    <div className="text-[11px] font-black text-white tracking-[0.3em] mb-1 italic opacity-80">WELCOME TO THE</div>
    
    {/* 镜像线 */}
    <div className="w-48 h-[1px] bg-red-600 shadow-[0_0_8px_rgba(231,34,46,0.6)] my-1"></div>
    
    <div className="text-[11px] font-black text-red-600 tracking-[0.3em] scale-y-[-1] mb-2 italic">UPSIDE DOWN</div>
    
    {/* 下部分：魔神剪影 */}
    <div className="flex gap-4 opacity-90 scale-y-[-1]">
       <svg width="40" height="40" viewBox="0 0 100 100" fill="#E7222E">
         <path d="M50 20 L42 2 L58 2 Z M50 20 L75 8 L85 35 Z M50 20 L25 8 L15 35 Z M50 20 L42 45 L58 45 Z" />
         <rect x="46" y="45" width="8" height="35" />
         <path d="M46 80 L30 100 M54 80 L70 100" stroke="#E7222E" strokeWidth="5" strokeLinecap="round"/>
       </svg>
    </div>
  </div>
);

const App: React.FC = () => {
  const [data, setData] = useState<UserData>(INITIAL_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'syncing' | 'synced' | 'offline'>('syncing');
  const [floaters, setFloaters] = useState<{id: number, text: string, x: number, y: number}[]>([]);
  const [isFlashing, setIsFlashing] = useState(false);

  // 初始化时从 Supabase 加载数据
  useEffect(() => {
    async function initData() {
      setSyncStatus('syncing');
      const cloudData = await loadFromSupabase();
      
      if (cloudData) {
        setData(cloudData);
        setSyncStatus('synced');
      } else {
        setData(INITIAL_DATA);
        await saveToSupabase(INITIAL_DATA);
        setSyncStatus('synced');
      }
      
      setIsLoading(false);
    }
    
    initData();
  }, []);

  // 数据变化时保存到 Supabase
  useEffect(() => {
    if (!isLoading) {
      async function syncData() {
        setSyncStatus('syncing');
        const success = await saveToSupabase(data);
        setSyncStatus(success ? 'synced' : 'offline');
      }
      syncData();
    }
  }, [data, isLoading]);

  const daysPassed = useMemo(() => {
    const start = new Date(data.startDate);
    const now = new Date();
    return Math.floor(Math.abs(now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }, [data.startDate]);

  const stage = daysPassed >= 180 ? TrainingStage.ADVANCED : TrainingStage.NEWBIE;

  const handleLogTraining = useCallback((selectedGroups: MuscleGroup[]) => {
    const today = new Date().toISOString().split('T')[0];
    if (data.history.some(log => log.date === today)) return;

    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 600);

    const newAccumulated = { ...data.accumulated };
    const newFloaters: any[] = [];
    
    selectedGroups.forEach(group => {
      const gain = DAILY_GAINS[stage][group];
      newAccumulated[group] += gain;
      newFloaters.push({
        id: Date.now() + Math.random(),
        text: `+${gain.toFixed(1)}g`,
        x: group === 'LEGS' ? 20 : group === 'BACK' ? 50 : 80,
        y: 40
      });
    });

    setFloaters(prev => [...prev, ...newFloaters]);
    setTimeout(() => {
      setFloaters(prev => prev.filter(f => !newFloaters.find(nf => nf.id === f.id)));
    }, 1500);

    const newLog: TrainingLog = { date: today, groups: selectedGroups };
    setData(prev => ({
      ...prev,
      accumulated: newAccumulated,
      history: [newLog, ...prev.history]
    }));
  }, [data, stage]);

  const todayCompleted = data.history.some(log => log.date === new Date().toISOString().split('T')[0]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600 text-xl font-bold animate-pulse flicker-text">
          INITIALIZING HAWKINS PROTOCOL...
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative overflow-x-hidden ${isFlashing ? 'flash-active' : ''}`}>
      {/* 同步状态指示器 */}
      <div className="fixed top-4 right-4 z-50 bg-black/80 border border-red-900/30 px-3 py-2 rounded text-xs flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${
          syncStatus === 'synced' ? 'bg-green-500 shadow-[0_0_8px_#4CAF50]' : 
          syncStatus === 'syncing' ? 'bg-yellow-500 animate-pulse' : 
          'bg-red-500'
        }`} />
        <span className="text-gray-400 uppercase tracking-wider">
          {syncStatus === 'synced' ? 'SYNCED' : 
           syncStatus === 'syncing' ? 'SYNCING...' : 
           'OFFLINE'}
        </span>
      </div>

      {/* 字母灯背景 */}
      <AlphabetWall />
      
      <div className="max-w-md mx-auto p-6 space-y-8 pb-10 relative z-10">
        <Stats stage={stage} daysPassed={daysPassed} history={data.history} />
        
        <div className="grid grid-cols-3 gap-3">
          <HourglassCard label="LEGS" value={data.accumulated.LEGS} target={TARGET_WEIGHT} />
          <HourglassCard label="BACK" value={data.accumulated.BACK} target={TARGET_WEIGHT} />
          <HourglassCard label="CHEST" value={data.accumulated.CHEST} target={TARGET_WEIGHT} />
        </div>

        <LogForm onLog={handleLogTraining} completed={todayCompleted} />

        <History history={data.history} />

        <Settings 
          settings={data.settings} 
          onUpdate={(w, a) => setData(p => ({...p, settings: {weight:w, age:a}}))} 
          onReset={() => {
            if (window.confirm("☢ WARNING: ERASE ALL BIOMETRIC DATA?")) {
              setData(INITIAL_DATA);
            }
          }}
        />

        {/* 设备同步码 */}
        <div className="st-card p-4 border border-red-900/20">
          <div className="text-[10px] text-gray-600 mb-2 uppercase tracking-widest">Device_Sync_Code:</div>
          <div className="text-red-600 font-mono text-xs break-all mb-3 bg-black/50 p-2 border border-red-900/30">
            {getDeviceId()}
          </div>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(getDeviceId());
              alert('Sync code copied to clipboard!');
            }}
            className="text-[10px] text-red-900 hover:text-red-600 uppercase tracking-widest font-bold"
          >
            ⚡ COPY_SYNC_CODE
          </button>
        </div>

        {/* 底部经典 Logo */}
        <UpsideDownLogo />
      </div>

      {/* 浮动数值反馈 */}
      {floaters.map(f => (
        <div 
          key={f.id} 
          className="fixed pointer-events-none text-red-500 font-black text-2xl z-50 animate-bounce transition-all"
          style={{ 
            left: `${f.x}%`, 
            top: `${f.y}%`, 
            fontFamily: 'VT323',
            textShadow: '0 0 10px rgba(231,34,46,0.8)' 
          }}
        >
          {f.text}
        </div>
      ))}
    </div>
  );
};

export default App;
