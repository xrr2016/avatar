import React, { useState } from 'react';
import { LOL_AVATARS, AVATAR_CATEGORIES } from '../utils/avatarData';

interface AvatarSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  t: any;
}

const AvatarSelector: React.FC<AvatarSelectorProps> = ({ isOpen, onClose, onSelect, t }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const filteredAvatars = selectedCategory === 'All' 
    ? LOL_AVATARS 
    : LOL_AVATARS.filter(a => a.category === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#1b2838] w-full max-w-2xl rounded-sm shadow-2xl border border-gray-200 dark:border-[#2e3742] flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-[#2e3742] bg-gray-50 dark:bg-[#212e42] flex-shrink-0">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-800 dark:text-white text-lg font-light tracking-wide uppercase">
                {t.lolAvatarTitle}
            </h3>
            <button 
                onClick={onClose}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {AVATAR_CATEGORIES.map(cat => (
                <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`
                        px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap
                        ${selectedCategory === cat 
                            ? 'bg-[#66c0f4] text-white' 
                            : 'bg-gray-200 dark:bg-[#3d4450] text-gray-600 dark:text-[#8d9eb3] hover:bg-gray-300 dark:hover:bg-[#4b5563]'}
                    `}
                >
                    {t.categories[cat]}
                </button>
            ))}
          </div>
        </div>

        {/* Grid Content */}
        <div className="p-4 overflow-y-auto custom-scrollbar flex-1 bg-gray-100 dark:bg-[#101319]">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
            {filteredAvatars.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => {
                  onSelect(avatar.url);
                  onClose();
                }}
                className="aspect-square relative group overflow-hidden rounded-sm border-2 border-transparent hover:border-steam-highlight transition-all"
              >
                <img 
                  src={avatar.url} 
                  alt={avatar.id} 
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-[#2e3742] bg-gray-50 dark:bg-[#212e42] flex justify-end flex-shrink-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-[#3d4450] text-gray-700 dark:text-white rounded-sm hover:bg-gray-300 dark:hover:bg-[#4b5563] transition-colors text-sm font-bold uppercase"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvatarSelector;