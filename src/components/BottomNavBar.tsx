/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Calendar, Calculator, User } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function BottomNavBar({ activeTab, setActiveTab }: BottomNavBarProps) {
  const navItems = [
    { id: 'home' as ActiveTab, label: '홈', icon: Home },
    { id: 'schedule' as ActiveTab, label: '식단표', icon: Calendar },
    { id: 'nutrition' as ActiveTab, label: '영양계산', icon: Calculator },
    { id: 'profile' as ActiveTab, label: '프로필', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-white rounded-t-2xl shadow-[0_-4px_16px_rgba(0,0,0,0.03)] border-t border-[#c4c9b4]/30 h-[80px]">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-95 ${
              isActive
                ? 'bg-[#d2ea7a] text-[#576a00] rounded-full px-5 py-2 shadow-sm font-bold'
                : 'text-[#444939] hover:bg-[#ede1d1]/30 rounded-xl px-4 py-1.5'
            }`}
          >
            <IconComponent className={`w-5.5 h-5.5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
            <span className={`text-[10.5px] mt-1 tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
