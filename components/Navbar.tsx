import React from 'react';
import { Language } from '../types';

interface NavbarProps {
    points: number;
    isDarkMode: boolean;
    toggleTheme: () => void;
    language: Language;
    toggleLanguage: () => void;
    t: any;
}

const Navbar: React.FC<NavbarProps> = ({ points, isDarkMode, toggleTheme, language, toggleLanguage, t }) => {
  return (
    <div className="w-full font-sans shadow-lg relative z-10">
      {/* Points Shop specific sub-header */}
      <div className="bg-white dark:bg-[#212e42] h-[80px] flex items-center justify-center border-b border-gray-200 dark:border-[#2e3742] transition-colors duration-300">
         <div className="max-w-[1200px] w-full px-4 flex justify-between items-center">
             <div className="flex items-center gap-4">
                 <img src="https://store.cloudflare.steamstatic.com/public/images/v6/points_shop_logo.png" alt="Points Shop" className="h-10 opacity-90" />
                 <div className="flex flex-col justify-center">
                    <span className="text-2xl text-gray-800 dark:text-white font-light tracking-wide leading-none transition-colors">{t.title}</span>
                 </div>
             </div>
             
             <div className="flex items-center gap-6">
                 {/* Language Toggle */}
                 <button 
                    onClick={toggleLanguage}
                    className="text-xs font-bold uppercase tracking-wide px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-[#2e3742] text-gray-600 dark:text-[#c7d5e0] transition-colors"
                 >
                    {language === 'en' ? 'EN' : '中文'}
                 </button>

                 {/* Theme Toggle */}
                 <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#2e3742] transition-colors text-gray-600 dark:text-[#c7d5e0]"
                    title="Toggle Theme"
                 >
                    {isDarkMode ? (
                        /* Sun Icon */
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                        </svg>
                    ) : (
                        /* Moon Icon */
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                        </svg>
                    )}
                 </button>

                 <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 bg-gray-50 dark:bg-[#101319] px-4 py-2 rounded-sm border border-gray-300 dark:border-[#2e3742] transition-colors">
                        <span className="text-steam-highlight font-bold text-lg">{points.toLocaleString()}</span>
                        <span className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide">{t.points}</span>
                    </div>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};

export default Navbar;