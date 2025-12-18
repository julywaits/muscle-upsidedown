
import React, { useMemo } from 'react';
import { TOTAL_FRAGMENTS } from '../types';

interface Props {
  label: string;
  value: number;
  target: number;
}

const HourglassCard: React.FC<Props> = ({ label, value, target }) => {
  const activeCount = useMemo(() => {
    return Math.min(Math.floor((value / target) * TOTAL_FRAGMENTS), TOTAL_FRAGMENTS);
  }, [value, target]);

  const renderMatrix = (isActiveMatrix: boolean) => {
    const pixels = [];
    for (let i = 0; i < TOTAL_FRAGMENTS; i++) {
      const isPixelActive = isActiveMatrix ? i < activeCount : i >= activeCount;
      pixels.push(
        <div 
          key={i} 
          className={`w-full h-full transition-all duration-1000 ${
            isPixelActive 
              ? (isActiveMatrix ? 'pixel-active' : 'bg-red-900/20') 
              : 'pixel-inactive'
          }`}
          style={{
            transitionDelay: `${(isActiveMatrix ? i : (TOTAL_FRAGMENTS - i)) * 1.5}ms`,
            clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
          }}
        />
      );
    }
    return pixels;
  };

  return (
    <div className="st-card rounded-none p-4 flex flex-col items-center border-t-2 border-b-2 border-red-900/40">
      <div className="w-full text-center mb-4">
        <span className="text-[12px] st-title flicker-text block leading-none">{label}</span>
      </div>
      
      <div className="flex flex-col items-center">
        {/* 顶部矩阵 */}
        <div 
          className="grid grid-cols-8 gap-[1px] w-20 h-24 rotate-180"
          style={{ clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)' }}
        >
          {renderMatrix(false)}
        </div>

        {/* 裂缝连接 */}
        <div className="h-4 w-[2px] bg-red-600 shadow-[0_0_10px_red]"></div>

        {/* 底部矩阵 */}
        <div 
          className="grid grid-cols-8 gap-[1px] w-20 h-24"
          style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
        >
          {renderMatrix(true)}
        </div>
      </div>

      <div className="mt-4 text-center">
        <div className="text-[18px] text-red-600 font-bold leading-none">
          {((activeCount / TOTAL_FRAGMENTS) * 100).toFixed(0)}%
        </div>
        <div className="text-[10px] text-gray-600 uppercase mt-1">Stored_Mass</div>
      </div>
    </div>
  );
};

export default HourglassCard;
