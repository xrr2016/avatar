import React, { useRef, useEffect, useState } from 'react';
import { BorderItem } from '../types';

interface EditorProps {
  uploadedImage: string | null;
  selectedBorder: BorderItem;
  setUploadedImage: (img: string | null) => void;
  isOwned: boolean;
  canAfford: boolean;
  onPurchase: () => void;
  onRandomize: () => void;
  t: any;
  categoryLabel: string;
}

const Editor: React.FC<EditorProps> = ({ 
  uploadedImage, 
  selectedBorder, 
  setUploadedImage,
  isOwned,
  canAfford,
  onPurchase,
  onRandomize,
  t,
  categoryLabel
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [downloading, setDownloading] = useState(false);

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const draw = async () => {
      // 1. Draw User Image
      if (uploadedImage) {
        const userImg = new Image();
        // IMPORTANT: Allow cross-origin images (like from LoL CDN) to be drawn and then downloaded
        userImg.crossOrigin = "anonymous"; 
        userImg.src = uploadedImage;
        
        await new Promise((resolve) => {
          userImg.onload = resolve;
          userImg.onerror = resolve; 
        });

        // Steam avatars are square. We fill the canvas.
        ctx.drawImage(userImg, 0, 0, 512, 512);
      } else {
        // Placeholder background
        // Check for dark mode to determine canvas placeholder color
        const isDark = document.documentElement.classList.contains('dark');
        ctx.fillStyle = isDark ? '#171a21' : '#f3f4f6';
        ctx.fillRect(0, 0, 512, 512);
        
        // Draw a placeholder silhouette or text
        ctx.fillStyle = isDark ? '#3d4450' : '#9ca3af';
        ctx.font = 'bold 40px "Motiva Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t.uploadAvatar, 256, 256);
      }

      // 2. Draw Border (Overlay)
      if (selectedBorder && selectedBorder.svgContent) {
        const borderImg = new Image();
        borderImg.src = selectedBorder.svgContent;
        await new Promise((resolve) => {
            borderImg.onload = resolve;
            borderImg.onerror = resolve;
        });
        
        ctx.drawImage(borderImg, 0, 0, 512, 512);
      }
    };

    draw();

  }, [uploadedImage, selectedBorder, t.uploadAvatar]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setDownloading(true);
    
    // Create a temporary link
    try {
        const link = document.createElement('a');
        link.download = `steam-avatar-${selectedBorder.id}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Canvas export failed, likely due to CORS:", error);
        alert("Failed to download. If you are using a network image, CORS might be blocking the download.");
    }
    
    setTimeout(() => setDownloading(false), 1000);
  };

  return (
    <>
      <div className="bg-white dark:bg-[#101822] p-6 rounded-md shadow-lg dark:shadow-xl flex flex-col items-center sticky top-4 border border-gray-200 dark:border-[#1e2329] transition-colors">
        <h2 className="text-gray-800 dark:text-white font-light text-2xl mb-4 w-full text-left border-b border-gray-200 dark:border-[#2e3742] pb-2 transition-colors">
          {t.preview}
        </h2>

        {/* Preview Container */}
        <div className="relative group w-[184px] h-[184px] mb-6 shadow-[0_0_20px_rgba(0,0,0,0.15)] dark:shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <canvas 
              ref={canvasRef} 
              width={512} 
              height={512} 
              className="w-full h-full object-cover bg-gray-100 dark:bg-[#171a21] cursor-pointer rounded-sm transition-colors"
              onClick={() => fileInputRef.current?.click()}
          />
          
          {!uploadedImage && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-black/50 p-2 rounded text-xs text-white backdrop-blur-sm">{t.clickUpload}</div>
              </div>
          )}
        </div>
        
        {/* Item Info */}
        <div className="w-full mb-4">
          <h3 className="text-gray-900 dark:text-white text-lg font-medium transition-colors">{selectedBorder.name}</h3>
          <p className="text-gray-500 text-xs uppercase tracking-wider">{categoryLabel} {t.item}</p>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
          />
          
          <div className="flex gap-2">
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-gray-200 dark:bg-[#2a475e] hover:bg-gray-300 dark:hover:bg-[#3d5f7a] text-gray-700 dark:text-[#66c0f4] hover:text-gray-900 dark:hover:text-white py-2 px-2 rounded-sm transition-colors text-xs font-bold uppercase tracking-wide truncate"
                title={t.uploadAvatar}
            >
                {t.uploadAvatar}
            </button>
          </div>
          
          {/* Random Button */}
          <button 
            onClick={onRandomize}
            className="w-full py-2 bg-[#66c0f4]/10 border border-[#66c0f4]/30 hover:bg-[#66c0f4]/20 text-[#66c0f4] dark:text-[#66c0f4] rounded-sm transition-colors text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
            </svg>
            {t.randomize}
          </button>

          {isOwned ? (
              <button 
                  onClick={handleDownload}
                  disabled={!uploadedImage}
                  className={`
                      w-full py-3 px-4 rounded-sm transition-all text-sm font-bold uppercase tracking-wide flex items-center justify-center gap-2
                      ${uploadedImage 
                          ? 'bg-gradient-to-r from-[#a4d007] to-[#537d0c] hover:brightness-110 text-white shadow-lg' 
                          : 'bg-gray-200 dark:bg-[#212529] text-gray-400 dark:text-gray-500 cursor-not-allowed'}
                  `}
              >
                  <span>{downloading ? t.processing : t.saveAvatar}</span>
              </button>
          ) : (
              <div className="flex flex-col gap-2">
                  <button 
                      onClick={onPurchase}
                      disabled={!canAfford}
                      className={`
                          w-full py-3 px-4 rounded-sm transition-all text-sm font-bold uppercase tracking-wide flex flex-col items-center justify-center gap-0.5
                          ${canAfford 
                              ? 'bg-[#66c0f4] hover:bg-[#4192c0] text-white shadow-lg' 
                              : 'bg-gray-200 dark:bg-[#3d4450] text-gray-400 dark:text-[#707885] cursor-not-allowed'}
                      `}
                  >
                      <span className="leading-none">{selectedBorder.price === 0 ? t.free : t.purchase}</span>
                      {selectedBorder.price > 0 && (
                          <span className={`text-[10px] ${canAfford ? 'text-blue-100 dark:text-[#c6eaff]' : 'text-gray-400 dark:text-[#707885]'}`}>
                              {selectedBorder.price.toLocaleString()} Points
                          </span>
                      )}
                  </button>
                  {!canAfford && (
                      <div className="text-red-500 dark:text-red-400 text-xs text-center bg-red-100 dark:bg-red-900/20 py-1 rounded">
                          {t.notEnough}
                      </div>
                  )}
              </div>
          )}
        </div>

        <div className="mt-4 text-xs text-gray-400 dark:text-[#565e69] text-center w-full border-t border-gray-200 dark:border-[#2e3742] pt-3 transition-colors whitespace-pre-wrap">
          {t.sizeInfo}
        </div>
      </div>
    </>
  );
};

export default Editor;