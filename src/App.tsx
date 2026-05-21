/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import AppHeader from './components/AppHeader';
import BottomNavBar from './components/BottomNavBar';
import HomeTab from './components/HomeTab';
import MealScheduleTab from './components/MealScheduleTab';
import NutritionTab from './components/NutritionTab';
import ProfileTab from './components/ProfileTab';

import { ActiveTab } from './types';
import { getTodayKST, getDefaultSelectedDate } from './utils/dateUtils';
import { generateMealsForCurrentWeek } from './utils/mockData';

export default function App() {
  // 오늘 날짜 KST 기준 동적 계산
  const today = getTodayKST();
  
  // 식단표에서 일자 클릭 등으로 바뀔 수 있는 선택 날짜 (기본 선택: 평일이면 오늘, 주말이면 다음 월요일/직전 금요일)
  const [selectedDate, setSelectedDate] = useState<Date>(() => getDefaultSelectedDate(today));
  
  // 탭 상태 전환
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // 알레르기 글로벌 국가표준 경고 상태
  const [allergyWarningsEnabled, setAllergyWarningsEnabled] = useState(true);
  const [userAllergens, setUserAllergens] = useState<string[]>(['우유', '땅콩', '돼지고기']);

  // 동적 날짜(이번 주 월~금) 기반의 Mock 식단 리스트 로딩 (10개 MealInfo 자동 매핑)
  const meals = generateMealsForCurrentWeek(today);

  // 영양계산 결과 보관 팝업용 리액트 상태
  const handleSaveNutrition = (summary: { kcal: number; protein: number; carbs: number; fat: number }) => {
    console.log('Saved Nutrition Summary:', summary);
  };

  return (
    <div className="min-h-screen bg-[#fff8f3] text-[#201b11] font-sans antialiased flex flex-col pt-14 pb-20 relative overflow-x-hidden select-none">
      {/* App Common Header */}
      <AppHeader />

      {/* Main Container Wrapper */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 py-5 transition-all duration-300">
        {activeTab === 'home' && (
          <HomeTab 
            today={today}
            meals={meals}
            allergyWarningsEnabled={allergyWarningsEnabled}
            userAllergens={userAllergens}
          />
        )}

        {activeTab === 'schedule' && (
          <MealScheduleTab 
            today={today}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            meals={meals}
            allergyWarningsEnabled={allergyWarningsEnabled}
            userAllergens={userAllergens}
          />
        )}

        {activeTab === 'nutrition' && (
          <NutritionTab 
            today={today}
            onSaveNutrition={handleSaveNutrition}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab 
            allergyWarningsEnabled={allergyWarningsEnabled}
            setAllergyWarningsEnabled={setAllergyWarningsEnabled}
            userAllergens={userAllergens}
            setUserAllergens={setUserAllergens}
          />
        )}
      </main>

      {/* DeskTop Sidebar Placeholder / Responsive sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-14 bottom-0 w-64 bg-white border-r border-[#c4c9b4]/30 p-5 pt-8 shadow-sm">
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-bold transition-all text-left ${
              activeTab === 'home' 
                ? 'bg-[#d2ea7a] text-[#576a00]' 
                : 'text-[#444939] hover:bg-[#ede1d1]/20'
            }`}
          >
            <span className="text-[14.5px]">홈</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('schedule')}
            className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-bold transition-all text-left ${
              activeTab === 'schedule' 
                ? 'bg-[#d2ea7a] text-[#576a00]' 
                : 'text-[#444939] hover:bg-[#ede1d1]/20'
            }`}
          >
            <span className="text-[14.5px]">식단표</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('nutrition')}
            className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-bold transition-all text-left ${
              activeTab === 'nutrition' 
                ? 'bg-[#d2ea7a] text-[#576a00]' 
                : 'text-[#444939] hover:bg-[#ede1d1]/20'
            }`}
          >
            <span className="text-[14.5px]">영양계산</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-bold transition-all text-left ${
              activeTab === 'profile' 
                ? 'bg-[#d2ea7a] text-[#576a00]' 
                : 'text-[#444939] hover:bg-[#ede1d1]/20'
            }`}
          >
            <span className="text-[14.5px]">프로필</span>
          </button>
        </nav>
      </aside>

      {/* Adjust Desktop Width via global CSS helper */}
      <style>{`
        @media (min-width: 768px) {
          main {
            margin-left: 16rem;
            max-width: calc(100% - 16rem - 40px);
          }
        }
      `}</style>

      {/* App Bottom NavBar */}
      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
