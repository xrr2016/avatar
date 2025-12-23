import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar, { TabType } from './components/Sidebar';
import Editor from './components/Editor';
import BorderGrid from './components/BorderGrid';
import AvatarGrid from './components/AvatarGrid';
import { BORDERS } from './utils/borderData';
import { LOL_AVATARS } from './utils/avatarData';
import { BorderItem, Language } from './types';
import { translations } from './utils/translations';

const App: React.FC = () => {
  // Default to dark mode for the "Steam" feel
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [language, setLanguage] = useState<Language>('zh');
  
  const [points, setPoints] = useState(12500); // Mock points
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<TabType>('frames');
  const [selectedCategory, setSelectedCategory] = useState('Featured');
  
  const [selectedBorder, setSelectedBorder] = useState<BorderItem>(BORDERS[0]);
  
  // Track owned items by ID. Default 'default' (No Border) is always owned.
  const [ownedBorderIds, setOwnedBorderIds] = useState<Set<string>>(new Set(['default']));

  const t = translations[language];

  // Toggle Dark Mode Class on HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Filter Logic
  const filteredBorders = useMemo(() => {
    if (selectedCategory === 'Featured') {
      return BORDERS.filter(b => b.id !== 'default');
    }
    return BORDERS.filter(b => b.category === selectedCategory);
  }, [selectedCategory]);

  const filteredAvatars = useMemo(() => {
    if (selectedCategory === 'All') {
      return LOL_AVATARS;
    }
    return LOL_AVATARS.filter(a => a.category === selectedCategory);
  }, [selectedCategory]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    // Reset category when switching tabs
    if (tab === 'frames') {
      setSelectedCategory('Featured');
    } else {
      setSelectedCategory('All');
    }
  };

  const handlePurchase = (item: BorderItem) => {
    if (points >= item.price && !ownedBorderIds.has(item.id)) {
      setPoints(prev => prev - item.price);
      setOwnedBorderIds(prev => {
        const newSet = new Set(prev);
        newSet.add(item.id);
        return newSet;
      });
    }
  };

  const handleRandomize = () => {
    // 1. Pick a random border (excluding default usually makes for a better demo, but let's just pick any non-default for visual impact)
    const validBorders = BORDERS.filter(b => b.id !== 'default');
    const randomBorder = validBorders[Math.floor(Math.random() * validBorders.length)];
    
    // 2. Pick a random avatar
    const randomAvatar = LOL_AVATARS[Math.floor(Math.random() * LOL_AVATARS.length)];

    // 3. Update state
    if (randomBorder) setSelectedBorder(randomBorder);
    if (randomAvatar) setUploadedImage(randomAvatar.url);
  };

  // Resolve localized category name for the header
  const categoryLabel = activeTab === 'frames' 
    ? (t.sidebar.categories[selectedCategory] || selectedCategory)
    : (t.sidebar.avatarCategories[selectedCategory] || selectedCategory);

  return (
    <div className="min-h-screen flex flex-col pb-20 transition-colors duration-300 bg-gray-50 dark:bg-[#1b2838] text-gray-900 dark:text-[#c7d5e0]">
      <Navbar 
        points={points} 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        language={language}
        toggleLanguage={() => setLanguage(l => l === 'en' ? 'zh' : 'en')}
        t={t.navbar}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 max-w-[1200px] w-full mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar */}
        <Sidebar 
            activeTab={activeTab}
            onTabChange={handleTabChange}
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
            t={t.sidebar}
        />

        {/* Center Grid */}
        <div className="flex-1">
            <div className="mb-6 border-b border-gray-200 dark:border-[#2e3742] pb-2 flex justify-between items-end">
                <div>
                    <h2 className="text-gray-800 dark:text-white text-2xl font-light uppercase tracking-wide transition-colors">
                      {categoryLabel} {t.app.items}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">{t.app.customize}</p>
                </div>
                
                {/* Search / Filter mock */}
                <div className="hidden sm:block">
                     <input 
                        type="text" 
                        placeholder={t.app.search}
                        className="bg-white dark:bg-[#13171d] border border-gray-300 dark:border-[#262c33] px-3 py-1 text-sm text-gray-700 dark:text-gray-300 focus:border-steam-highlight outline-none rounded-sm w-48 transition-colors"
                     />
                </div>
            </div>

            {activeTab === 'frames' ? (
                <BorderGrid 
                    borders={filteredBorders} 
                    selectedId={selectedBorder.id} 
                    onSelect={setSelectedBorder} 
                    ownedIds={ownedBorderIds}
                    t={t.grid}
                />
            ) : (
                <AvatarGrid 
                    avatars={filteredAvatars}
                    onSelect={(avatar) => setUploadedImage(avatar.url)}
                    t={t.grid}
                />
            )}
        </div>

        {/* Right Editor Panel */}
        <div className="w-full md:w-[320px] flex-shrink-0">
            <Editor 
                uploadedImage={uploadedImage} 
                selectedBorder={selectedBorder} 
                setUploadedImage={setUploadedImage}
                isOwned={ownedBorderIds.has(selectedBorder.id)}
                canAfford={points >= selectedBorder.price}
                onPurchase={() => handlePurchase(selectedBorder)}
                onRandomize={handleRandomize}
                t={t.editor}
                categoryLabel={t.sidebar.categories[selectedBorder.category] || selectedBorder.category}
            />
            
            {/* Help / Info Box */}
            <div className="mt-6 bg-white dark:bg-[#12161c] border border-gray-200 dark:border-transparent p-4 text-xs text-gray-500 leading-5 rounded-sm shadow-sm dark:shadow-none transition-colors">
                <p className="mb-2 text-gray-700 dark:text-gray-400 font-bold uppercase">{t.app.howItWorks}</p>
                <p>{t.app.step1}</p>
                <p>{t.app.step2}</p>
                <p>{t.app.step3}</p>
                <p className="mt-2 text-[#5c7e10]">{t.app.note}</p>
            </div>
        </div>

      </div>
      
      {/* Footer Mock */}
      <div className="bg-white dark:bg-[#171a21] py-12 mt-auto border-t border-gray-200 dark:border-transparent transition-colors">
          <div className="max-w-[960px] mx-auto text-center text-gray-400 dark:text-[#8f98a0] text-xs">
              &copy; {new Date().getFullYear()} Steam 头像框. {t.app.footer}
          </div>
      </div>
    </div>
  );
};

export default App;