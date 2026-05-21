/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle } from 'lucide-react';
import { MealInfo } from '../types';
import { 
  getWeekDates, 
  getWeekOfMonth, 
  formatDateKey, 
  getKoreanDayOfWeek 
} from '../utils/dateUtils';

interface MealScheduleTabProps {
  today: Date;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  meals: MealInfo[];
  allergyWarningsEnabled: boolean;
  userAllergens: string[];
}

export default function MealScheduleTab({
  today,
  selectedDate,
  setSelectedDate,
  meals,
  allergyWarningsEnabled,
  userAllergens,
}: MealScheduleTabProps) {
  // 현재 날짜 기준의 주간 Dates (월~금, 5일치) 구하기
  const weekDates = getWeekDates(today);
  const selectedDateKey = formatDateKey(selectedDate);

  // 선택된 날짜의 "M월 N주차" 계산하기
  const weekTitle = getWeekOfMonth(selectedDate);

  // 선택된 날짜에 매칭되는 중식, 석식 데이터 추출
  const selectedLunch = meals.find((m) => m.dateKey === selectedDateKey && m.mealType === '중식');
  const selectedDinner = meals.find((m) => m.dateKey === selectedDateKey && m.mealType === '석식');

  // 알레르기 경고 감지 함수
  const getMatchedAllergens = (mealAllergens: string[]) => {
    if (!allergyWarningsEnabled) return [];
    return mealAllergens.filter((allergen) => userAllergens.includes(allergen));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Section */}
      <section className="flex flex-col gap-1 px-1">
        <span className="text-[11.5px] font-bold text-[#3c5500] uppercase tracking-widest opacity-80">
          주간 식단
        </span>
        <h2 className="text-[28px] font-bold text-[#201b11]">{weekTitle}</h2>
      </section>

      {/* Date Selector (Horizontal Scroll) */}
      <section className="flex gap-3 overflow-x-auto no-scrollbar py-1 px-1 -mx-5 px-5 snap-x">
        {weekDates.map((date, index) => {
          const isSelected = formatDateKey(date) === selectedDateKey;
          const isToday = formatDateKey(date) === formatDateKey(today);
          const dayLabel = getKoreanDayOfWeek(date);
          const dateNumber = date.getDate();

          return (
            <button
              key={index}
              onClick={() => setSelectedDate(date)}
              className={`flex flex-col items-center justify-center min-w-[64px] h-[72px] rounded-2xl snap-center transition-all duration-200 active:scale-95 border ${
                isSelected
                  ? 'bg-[#3c5500] text-white shadow-md border-[#3c5500] relative'
                  : 'bg-white text-[#444939] border-[#e4d8c9]/50 hover:bg-[#ede1d1]/20'
              }`}
            >
              <span className={`text-[11.5px] font-semibold ${isSelected ? 'opacity-90' : 'opacity-70'}`}>
                {dayLabel}
              </span>
              <span className="text-[18px] font-bold mt-1">
                {dateNumber}
              </span>
              {isToday && !isSelected && (
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#536500] rounded-full"></div>
              )}
              {isSelected && (
                <div className="absolute -bottom-1.5 w-1.5 h-1.5 bg-white rounded-full"></div>
              )}
            </button>
          );
        })}
      </section>

      {/* Meal Cards Container */}
      <section className="flex flex-col gap-4">
        {/* Lunch Card */}
        {selectedLunch ? (
          <article className="bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(83,101,0,0.03)] border border-[#c4c9b4]/30 relative overflow-hidden flex flex-col gap-3">
            {/* Card Header */}
            <div className="flex justify-between items-center pb-2 border-b border-[#ede1d1]/40">
              <span className="bg-[#secondary-container] bg-[#d2ea7a] text-[#576a00] px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide">
                중식
              </span>
              <span className="text-[16px] font-bold text-[#3c5500]">
                {selectedLunch.totalCalories} kcal
              </span>
            </div>

            {/* Menu Titles */}
            <div className="text-[#201b11] py-1">
              <p className="font-bold text-[17px] mb-2 text-[#201b11]">
                {selectedLunch.title}
              </p>
              <p className="text-[14px] text-[#444939] leading-relaxed">
                {selectedLunch.dishes.join(' · ')}
              </p>
            </div>

            {/* Allergy Chips Alert */}
            {getMatchedAllergens(selectedLunch.allergens).length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {getMatchedAllergens(selectedLunch.allergens).map((allergen, idx) => (
                  <span
                    key={idx}
                    className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    간접포함: {allergen}
                  </span>
                ))}
              </div>
            )}

            {/* Protein Progress Bar - material mockup-style */}
            <div className="mt-2 pt-3 border-t border-[#ede1d1]/30">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[12.5px] font-bold text-[#444939]">
                  단백질 권장 달성률
                </span>
                <span className="text-[12.5px] text-[#3c5500] font-bold">
                  {selectedLunch.nutrition.protein >= 34 ? '85%' : '75%'}
                </span>
              </div>
              <div className="w-full h-2 bg-[#ede1d1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#3c5500] rounded-full transition-all duration-1000 ease-out"
                  style={{ width: selectedLunch.nutrition.protein >= 34 ? '85%' : '75%' }}
                ></div>
              </div>
            </div>
          </article>
        ) : (
          <p className="text-center py-8 text-[#444939] bg-white rounded-2xl border border-dashed border-[#c4c9b4]">
            선택하신 식단표 중식 데이터가 없습니다.
          </p>
        )}

        {/* Dinner Card */}
        {selectedDinner ? (
          <article className="bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(83,101,0,0.03)] border border-[#c4c9b4]/30 relative overflow-hidden flex flex-col gap-3">
            {/* Card Header */}
            <div className="flex justify-between items-center pb-2 border-b border-[#ede1d1]/40">
              <span className="bg-[#ede1d1] text-[#53433c] px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide">
                석식
              </span>
              <span className="text-[16px] font-bold text-[#536500]">
                {selectedDinner.totalCalories} kcal
              </span>
            </div>

            {/* Menu Titles */}
            <div className="text-[#201b11] py-1">
              <p className="font-bold text-[17px] mb-2 text-[#201b11]">
                {selectedDinner.title}
              </p>
              <p className="text-[14px] text-[#444939] leading-relaxed">
                {selectedDinner.dishes.join(' · ')}
              </p>
            </div>

            {/* Allergy Chips Alert */}
            {getMatchedAllergens(selectedDinner.allergens).length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {getMatchedAllergens(selectedDinner.allergens).map((allergen, idx) => (
                  <span
                    key={idx}
                    className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    간접포함: {allergen}
                  </span>
                ))}
              </div>
            )}

            {/* Protein Progress Bar - material mockup-style */}
            <div className="mt-2 pt-3 border-t border-[#ede1d1]/30">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[12.5px] font-bold text-[#444939]">
                  단백질 권장 달성률
                </span>
                <span className="text-[12.5px] text-[#536500] font-bold">
                  {selectedDinner.nutrition.protein >= 25 ? '70%' : '60%'}
                </span>
              </div>
              <div className="w-full h-2 bg-[#ede1d1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#536500] opacity-80 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: selectedDinner.nutrition.protein >= 25 ? '70%' : '60%' }}
                ></div>
              </div>
            </div>
          </article>
        ) : (
          <p className="text-center py-8 text-[#444939] bg-white rounded-2xl border border-dashed border-[#c4c9b4]">
            선택하신 식단표 석식 데이터가 없습니다.
          </p>
        )}
      </section>
    </div>
  );
}
