/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Utensils, Bell } from 'lucide-react';

interface AppHeaderProps {
  onNotificationClick?: () => void;
}

export default function AppHeader({ onNotificationClick }: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 flex justify-between items-center px-5 h-14 bg-[#fff8f3] shadow-sm border-b border-[#e4d8c9]/40">
      <button 
        aria-label="급식 아이콘"
        className="flex items-center justify-center p-2 rounded-full text-[#3c5500] hover:bg-[#3c5500]/5 transition-colors active:scale-95 duration-200"
      >
        <Utensils className="w-6 h-6" />
      </button>
      
      <h1 className="text-[18px] font-bold text-[#201b11] tracking-tight text-center flex-1">
        씨마스고등학교 급식
      </h1>
      
      <button 
        onClick={onNotificationClick}
        aria-label="알림"
        className="flex items-center justify-center p-2 rounded-full text-[#444939] hover:bg-[#444939]/5 transition-colors active:scale-95 duration-200 relative"
      >
        <Bell className="w-6 h-6" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>
    </header>
  );
}
