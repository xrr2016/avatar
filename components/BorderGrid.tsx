import React from 'react';
import { BorderItem } from '../types';

interface BorderGridProps {
  borders: BorderItem[];
  selectedId: string | null;
  onSelect: (border: BorderItem) => void;
  ownedIds: Set<string>;
  t: any;
}

const BorderGrid: React.FC<BorderGridProps> = ({ borders, selectedId, onSelect, ownedIds, t }) => {
  return (
    <div className="flex-1">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {borders.map((border) => {
          const isOwned = ownedIds.has(border.id);
          const isSelected = selectedId === border.id;

          return (
            <div 
                key={border.id}
                onClick={() => onSelect(border)}
                className={`
                    group relative cursor-pointer transition-all duration-200
                    flex flex-col border
                    ${isSelected 
                        ? 'border-steam-highlight bg-gray-50 dark:bg-[#28313b] shadow-[0_0_10px_rgba(102,192,244,0.4)] dark:shadow-[0_0_10px_rgba(102,192,244,0.2)]' 
                        : 'bg-white dark:bg-[#1e2329] border-gray-200 dark:border-transparent hover:border-gray-300 dark:hover:border-[#3d4450] hover:bg-gray-50 dark:hover:bg-[#28313b]'}
                `}
            >
                {/* Image Area */}
                <div className="aspect-square p-4 flex items-center justify-center relative overflow-hidden bg-gray-100 dark:bg-[#101216] transition-colors">
                    {/* Show default avatar placeholder behind border */}
                    <div className="absolute inset-4 bg-gray-300 dark:bg-[#23262e] rounded-sm transition-colors"></div>
                    
                    {/* Border Preview */}
                    {border.svgContent && (
                        <img src={border.svgContent} alt={border.name} className="relative z-10 w-full h-full object-contain drop-shadow-lg transform group-hover:scale-105 transition-transform" />
                    )}

                    {/* Ownership Badge */}
                    {isOwned && border.price > 0 && (
                        <div className="absolute top-2 right-2 bg-white dark:bg-[#212e42] text-[#66c0f4] text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm border border-gray-200 dark:border-[#2a475e]">
                            OWNED
                        </div>
                    )}
                </div>

                {/* Info Area */}
                <div className={`p-3 transition-colors ${isSelected ? 'bg-gray-100 dark:bg-[#1a1d23]' : 'bg-white dark:bg-gradient-to-b dark:from-[#1e2329] dark:to-[#1a1d23]'}`}>
                    <h3 className={`text-sm truncate font-medium transition-colors ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-[#8d9eb3] group-hover:text-gray-900 dark:group-hover:text-white'}`}>
                        {border.name}
                    </h3>
                    <div className="flex justify-between items-center mt-1 h-5">
                        {isOwned ? (
                             <div className="text-xs text-[#5c7e10] font-medium">{t.purchased}</div>
                        ) : (
                             <div className="text-xs text-gray-500">{border.price > 0 ? `${border.price} ${t.points}` : t.free}</div>
                        )}
                        
                        {border.rarity && (
                            <div className={`w-2 h-2 rounded-full 
                                ${border.rarity === 'mythical' ? 'bg-yellow-500 shadow-[0_0_8px_#fbbf24]' : 
                                border.rarity === 'rare' ? 'bg-purple-500' :
                                border.rarity === 'uncommon' ? 'bg-blue-400' : 'bg-gray-400 dark:bg-gray-600'}
                            `} title={border.rarity}></div>
                        )}
                    </div>
                </div>
            </div>
          );
        })}
      </div>
      
      {/* Pagination Mock */}
      <div className="mt-8 flex justify-center gap-2">
          <button className="px-3 py-1 bg-white dark:bg-[#1e2329] text-gray-400 dark:text-[#8d9eb3] hover:text-gray-800 dark:hover:text-white text-sm rounded disabled:opacity-50 transition-colors">&lt; {t.prev}</button>
          <button className="px-3 py-1 bg-[#66c0f4] text-white text-sm rounded font-bold">1</button>
          <button className="px-3 py-1 bg-white dark:bg-[#1e2329] text-gray-400 dark:text-[#8d9eb3] hover:text-gray-800 dark:hover:text-white text-sm rounded transition-colors">2</button>
          <button className="px-3 py-1 bg-white dark:bg-[#1e2329] text-gray-400 dark:text-[#8d9eb3] hover:text-gray-800 dark:hover:text-white text-sm rounded transition-colors">3</button>
          <button className="px-3 py-1 bg-white dark:bg-[#1e2329] text-gray-400 dark:text-[#8d9eb3] hover:text-gray-800 dark:hover:text-white text-sm rounded transition-colors">{t.next} &gt;</button>
      </div>
    </div>
  );
};

export default BorderGrid;