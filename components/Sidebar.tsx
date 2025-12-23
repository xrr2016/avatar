import React from 'react';
import { CATEGORIES } from '../utils/borderData';
import { AVATAR_CATEGORIES } from '../utils/avatarData';

export type TabType = 'frames' | 'avatars';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  t: any;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  selectedCategory, 
  onSelectCategory, 
  t 
}) => {
  
  const currentCategories = activeTab === 'frames' ? CATEGORIES : AVATAR_CATEGORIES;
  const categoriesTranslation = activeTab === 'frames' ? t.categories : t.avatarCategories;

  return (
    <div className="w-full md:w-[240px] flex-shrink-0 flex flex-col gap-1 p-2 md:p-0">
      {/* Mode Switcher */}
      <div className="flex gap-2 mb-4 px-2">
        <button
          onClick={() => onTabChange('avatars')}
          className={`flex-1 py-1.5 text-xs font-bold uppercase rounded-sm transition-colors border ${
            activeTab === 'avatars'
              ? 'bg-[#66c0f4] border-[#66c0f4] text-white'
              : 'bg-transparent border-gray-400 dark:border-[#4b5563] text-gray-600 dark:text-[#8d9eb3] hover:border-gray-500 dark:hover:border-gray-400 hover:text-gray-800 dark:hover:text-white'
          }`}
        >
          {t.tabs.avatars}
        </button>
        <button
          onClick={() => onTabChange('frames')}
          className={`flex-1 py-1.5 text-xs font-bold uppercase rounded-sm transition-colors border ${
            activeTab === 'frames'
              ? 'bg-[#66c0f4] border-[#66c0f4] text-white'
              : 'bg-transparent border-gray-400 dark:border-[#4b5563] text-gray-600 dark:text-[#8d9eb3] hover:border-gray-500 dark:hover:border-gray-400 hover:text-gray-800 dark:hover:text-white'
          }`}
        >
          {t.tabs.frames}
        </button>
      </div>
      
      <div className="flex overflow-x-auto md:flex-col gap-1 pb-2 md:pb-0 scrollbar-hide">
        {currentCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`
              px-3 py-2 text-left rounded-sm text-sm transition-all whitespace-nowrap md:whitespace-normal
              ${selectedCategory === cat 
                ? 'bg-[#66c0f4] text-white font-bold shadow-md transform scale-[1.02]' 
                : 'text-gray-600 dark:text-[#8d9eb3] hover:bg-gray-200 dark:hover:bg-[#2c3d52] hover:text-gray-900 dark:hover:text-white'}
            `}
          >
            {categoriesTranslation[cat] || cat}
          </button>
        ))}
      </div>
      
      <div className="mt-8 px-2 hidden md:block">
        <div className="text-xs text-gray-500 uppercase font-bold mb-2">{t.yourItems}</div>
        <button className="w-full text-left text-gray-500 dark:text-[#8d9eb3] hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-transparent px-1 rounded transition-colors text-sm py-1">
          {t.equipped}
        </button>
        <button className="w-full text-left text-gray-500 dark:text-[#8d9eb3] hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-transparent px-1 rounded transition-colors text-sm py-1">
          {t.inventory}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;