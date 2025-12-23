import React from 'react';
import { LolAvatar } from '../utils/avatarData';

interface AvatarGridProps {
  avatars: LolAvatar[];
  onSelect: (avatar: LolAvatar) => void;
  t: any;
}

const AvatarGrid: React.FC<AvatarGridProps> = ({ avatars, onSelect, t }) => {
  return (
    <div className="flex-1">
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {avatars.map((avatar) => {
          return (
            <div 
                key={avatar.id}
                onClick={() => onSelect(avatar)}
                className={`
                    group relative cursor-pointer transition-all duration-200
                    flex flex-col border border-gray-200 dark:border-transparent 
                    hover:border-gray-300 dark:hover:border-[#3d4450]
                    bg-white dark:bg-[#1e2329] hover:bg-gray-50 dark:hover:bg-[#28313b]
                    rounded-sm overflow-hidden
                `}
            >
                {/* Image Area */}
                <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-[#101216] transition-colors">
                    <img 
                      src={avatar.url} 
                      alt={avatar.id} 
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                </div>

                {/* Info Area */}
                <div className="p-2 text-center bg-gray-50 dark:bg-[#1b222c] border-t border-gray-200 dark:border-transparent">
                    <span className="text-xs text-[#5c7e10] font-medium uppercase">{t.free}</span>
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

export default AvatarGrid;