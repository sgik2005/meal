/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Calendar as CalendarIcon, Info } from 'lucide-react';
import { MealInfo } from '../types';
import { formatKoreanDate, formatDateKey } from '../utils/dateUtils';

interface HomeTabProps {
  today: Date;
  meals: MealInfo[];
  allergyWarningsEnabled: boolean;
  userAllergens: string[];
}

export default function HomeTab({ today, meals, allergyWarningsEnabled, userAllergens }: HomeTabProps) {
  const [isLiked, setIsLiked] = useState(false);
  const dayOfWeek = today.getDay(); // 0: 일, 1: 월, ..., 6: 토
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  // 기본 노출할 날짜 확인 (주말 처리 로직 - 방식 B)
  let displayDate = new Date(today);
  let isNextMealDay = false;

  if (isWeekend) {
    isNextMealDay = true;
    displayDate = new Date(today);
    if (dayOfWeek === 6) {
      // 토요일 -> 다음 월요일 (+2일)
      displayDate.setDate(today.getDate() + 2);
    } else {
      // 일요일 -> 다음 월요일 (+1일)
      displayDate.setDate(today.getDate() + 1);
    }
  }

  // 표시할 날짜의 YYYYMMDD 키
  const displayDateKey = formatDateKey(displayDate);

  // 해당 일자의 중식과 석식 추출
  const todayLunch = meals.find(m => m.dateKey === displayDateKey && m.mealType === '중식');
  const todayDinner = meals.find(m => m.dateKey === displayDateKey && m.mealType === '석식');

  // 치즈돈까스 정식 이미지 (제공된 식단 사진 URL 활용)
  const heroImageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuAzuwVT9Yf-z5cc11TsngwK78dApikb_Ia1fhTwfJsukXxW4ouF_hbV44hyHSB_cq7OrPfDH7XLTLe0lk6bv1w9YTpVWGGwmmfHkd1k3ta-7ZTEOxQfDnDwUNuDZhVIe7JmHIFDDDBN1qpMK--vk3lZMtYjABRANG2tWYHzxXRFL6MCgsdj4J6uhycIB0UDaJ5kc_zyqQ8B0BgCGlVAZCdCoppnuYJ3wccvN5nRrPmiUmDorqBy3fr18Bh-rzUWIYY1SS5fIhNuMgk";

  // 대표 급식명은 중식이 있으면 중식 타이틀, 없으면 석식 타이틀, 실패시 디폴트
  const heroTitle = todayLunch ? todayLunch.title : (todayDinner ? todayDinner.title : '치즈돈까스 정식');
  const heroKcal = todayLunch ? todayLunch.totalCalories : (todayDinner ? todayDinner.totalCalories : 845);

  const totalDailyCalories = (todayLunch?.totalCalories || 0) + (todayDinner?.totalCalories || 0);

  // 알레르기 경고 감지 함수
  const hasAllergyWarning = (mealAllergens: string[]) => {
    if (!allergyWarningsEnabled) return false;
    return mealAllergens.some(allergen => userAllergens.includes(allergen));
  };

  const getMatchedAllergens = (mealAllergens: string[]) => {
    return mealAllergens.filter(allergen => userAllergens.includes(allergen));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 주말 알림 배널 */}
      {isWeekend && (
        <div className="bg-[#f5ded4]/85 border border-[#5a4a43]/10 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
          <Info className="w-5 h-5 text-[#5a4a43] shrink-0 mt-0.5" />
          <div className="text-[#251913]">
            <p className="font-bold text-[14.5px]">오늘은 활기찬 주말입니다! ✨</p>
            <p className="text-[13px] mt-0.5 opacity-90 leading-relaxed">
              주말에는 급식이 운영되지 않아 <strong className="font-bold text-[#3c5500]">다음 급식일(월요일)</strong>의 예정 식단을 미리 보여드려요.
            </p>
          </div>
        </div>
      )}

      {/* Hero Card */}
      <section className="bg-white rounded-2xl shadow-[0_4px_12px_rgba(83,101,0,0.04)] overflow-hidden relative border border-[#e4d8c9]/30">
        <div className="h-48 w-full relative bg-[#ede1d1]/50">
          <img
            src={heroImageUrl}
            alt="오늘의 급식 사진"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-[#3c5500]/90 text-white text-[12px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm flex items-center gap-1.5">
            {isNextMealDay ? (
              <span className="flex items-center gap-1 bg-red-600 px-1.5 py-0.5 rounded text-[10.5px] uppercase font-black text-white shrink-0 shadow-sm animate-pulse">
                다음 급식일
              </span>
            ) : (
              <span>오늘의 추천 급식</span>
            )}
          </div>
          <button
            onClick={() => setIsLiked(!isLiked)}
            aria-label="찜하기"
            className="absolute top-4 right-4 bg-white/80 p-2.5 rounded-full text-[#3c5500] hover:bg-white transition-all shadow-sm backdrop-blur-sm active:scale-90"
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 stroke-red-500' : ''}`} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[#444939] text-[13px] font-semibold">
            <CalendarIcon className="w-4 h-4 text-[#3c5500]" />
            <span>{formatKoreanDate(displayDate)}</span>
          </div>
          <div className="flex justify-between items-end mt-1">
            <h2 className="text-[20px] font-bold text-[#201b11] tracking-tight">
              {heroTitle}
            </h2>
            <span className="text-[#3c5500] font-bold text-[15.5px] bg-[#c9f17c]/40 px-3 py-1 rounded-lg">
              {heroKcal} kcal
            </span>
          </div>
        </div>
      </section>

      {/* Today's Menu List */}
      <section className="space-y-4">
        <div className="flex justify-between items-baseline px-1">
          <h3 className="text-[18px] font-bold text-[#201b11]">오늘의 급식</h3>
          <span className="text-[12.5px] text-[#444939] font-medium">
            일일 칼로리 합계:{' '}
            <strong className="text-[#3c5500] font-bold">{totalDailyCalories} kcal</strong>
          </span>
        </div>

        <div className="space-y-4">
          {/* Lunch Card */}
          {todayLunch ? (
            <article className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_12px_rgba(83,101,0,0.03)] flex flex-col gap-3 relative overflow-hidden border border-[#c4c9b4]/30">
              {/* Decorative side shape */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#d2ea7a]/10 rounded-bl-full -z-0"></div>

              <div className="flex justify-between items-center pb-2.5 border-b border-[#ede1d1]/50 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="bg-[#536500] text-white text-[12px] font-bold px-3 py-1 rounded-lg shadow-sm">
                    중식
                  </span>
                  {hasAllergyWarning(todayLunch.allergens) && (
                    <span className="bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      ⚠️ 알레르기 주의
                    </span>
                  )}
                </div>
                <span className="text-[#3c5500] font-bold text-[15px]">
                  {todayLunch.totalCalories} kcal
                </span>
              </div>

              {/* Dishes itemized */}
              <ul className="text-[15px] text-[#201b11] leading-relaxed space-y-1.5 py-1 relative z-10 font-medium">
                {todayLunch.dishes.map((dish, idx) => {
                  const isMain = idx === 2; // 대표 반찬 볼드 표시 (수제 함박, 돈까스 등)
                  return (
                    <li
                      key={idx}
                      className={`flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:mr-3 ${
                        isMain
                          ? 'font-bold text-[#3c5500] before:bg-[#536500]'
                          : 'before:bg-[#3c5500]'
                      }`}
                    >
                      {dish}
                    </li>
                  );
                })}
              </ul>

              {/* Allergens block */}
              <div className="pt-2.5 border-t border-[#ede1d1]/50 flex flex-wrap gap-1.5 items-center relative z-10">
                <span className="text-[11.5px] font-bold text-[#444939] mr-1">알레르기 정보:</span>
                {todayLunch.allergens.map((allergen, idx) => {
                  const isMatch = allergyWarningsEnabled && userAllergens.includes(allergen);
                  return (
                    <span
                      key={idx}
                      className={`text-[10.5px] px-2 py-0.5 rounded-md text-medium border ${
                        isMatch
                          ? 'bg-red-100 text-red-700 border-red-300 font-bold animate-pulse'
                          : 'bg-[#ede1d1]/50 text-[#444939] border-[#c4c9b4]/50'
                      }`}
                    >
                      {allergen}
                    </span>
                  );
                })}
              </div>
            </article>
          ) : (
            <p className="text-center py-6 text-[#444939] bg-white rounded-2xl border border-dashed border-[#c4c9b4] text-[14px]">
              지정된 날짜의 중식 데이터가 없습니다.
            </p>
          )}

          {/* Dinner Card */}
          {todayDinner ? (
            <article className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_12px_rgba(83,101,0,0.03)] flex flex-col gap-3 relative overflow-hidden border border-[#c4c9b4]/30">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#5a4a43]/5 rounded-bl-full -z-0"></div>

              <div className="flex justify-between items-center pb-2.5 border-b border-[#ede1d1]/50 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="bg-[#5a4a43] text-white text-[12px] font-bold px-3 py-1 rounded-lg shadow-sm">
                    석식
                  </span>
                  {hasAllergyWarning(todayDinner.allergens) && (
                    <span className="bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      ⚠️ 알레르기 주의
                    </span>
                  )}
                </div>
                <span className="text-[#3c5500] font-bold text-[15px]">
                  {todayDinner.totalCalories} kcal
                </span>
              </div>

              {/* Dishes itemized */}
              <ul className="text-[15px] text-[#201b11] leading-relaxed space-y-1.5 py-1 relative z-10 font-medium">
                {todayDinner.dishes.map((dish, idx) => {
                  const isMain = idx === 0; // 대표 석식 덮밥류 볼드 표시
                  return (
                    <li
                      key={idx}
                      className={`flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:mr-3 ${
                        isMain
                          ? 'font-bold text-[#536500] before:bg-[#536500]'
                          : 'before:bg-[#3c5500]'
                      }`}
                    >
                      {dish}
                    </li>
                  );
                })}
              </ul>

              {/* Allergens block */}
              <div className="pt-2.5 border-t border-[#ede1d1]/50 flex flex-wrap gap-1.5 items-center relative z-10">
                <span className="text-[11.5px] font-bold text-[#444939] mr-1">알레르기 정보:</span>
                {todayDinner.allergens.map((allergen, idx) => {
                  const isMatch = allergyWarningsEnabled && userAllergens.includes(allergen);
                  return (
                    <span
                      key={idx}
                      className={`text-[10.5px] px-2 py-0.5 rounded-md text-medium border ${
                        isMatch
                          ? 'bg-red-100 text-red-700 border-red-300 font-bold animate-pulse'
                          : 'bg-[#ede1d1]/50 text-[#444939] border-[#c4c9b4]/50'
                      }`}
                    >
                      {allergen}
                    </span>
                  );
                })}
              </div>
            </article>
          ) : (
            <p className="text-center py-6 text-[#444939] bg-white rounded-2xl border border-dashed border-[#c4c9b4] text-[14px]">
              지정된 날짜의 석식 데이터가 없습니다.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
