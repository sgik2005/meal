/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Leaf, Check, Save } from 'lucide-react';
import { MenuItem } from '../types';
import { generateMenuItemsForMeal } from '../utils/mockData';

interface NutritionTabProps {
  today: Date;
  onSaveNutrition: (summary: { kcal: number; protein: number; carbs: number; fat: number }) => void;
}

type FilterCategory = '전체' | '밥류' | '국/찌개' | '반찬' | '디저트';

export default function NutritionTab({ today, onSaveNutrition }: NutritionTabProps) {
  // 오늘이 주말이면 다음 월요일 날짜 기준으로 음식 데이터 바인딩 (안정적인 방식 B 연동)
  const dayOfWeek = today.getDay();
  let refDate = new Date(today);
  if (dayOfWeek === 0) { // 일요일
    refDate.setDate(today.getDate() + 1);
  } else if (dayOfWeek === 6) { // 토요일
    refDate.setDate(today.getDate() + 2);
  }

  // 오늘(혹은 대체 월요일) 날짜의 중식 메뉴 데이터 로드
  const initialMenuItemsFromMock = generateMenuItemsForMeal(refDate, '중식');

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('전체');
  const [isSaved, setIsSaved] = useState(false);

  // 초기 로드 시 템플릿 로딩 및 기본 선택 처리 (전체 선택된 상태로 세팅)
  useEffect(() => {
    if (initialMenuItemsFromMock && initialMenuItemsFromMock.length > 0) {
      setMenuItems(initialMenuItemsFromMock);
      // 디폴트값으로 상위 몇개 또는 전체 반찬을 선택된 상태로 정해둡니다.
      setSelectedItemIds(initialMenuItemsFromMock.map(item => item.id));
    }
  }, [refDate.toDateString()]);

  // 카테고리 정의
  const categories: FilterCategory[] = ['전체', '밥류', '국/찌개', '반찬', '디저트'];

  // 선택된 메뉴들
  const selectedItems = menuItems.filter(item => selectedItemIds.includes(item.id));

  // 영양 성분 합산 계산
  const totals = selectedItems.reduce(
    (acc, item) => {
      acc.kcal += item.calories;
      acc.protein += item.protein;
      acc.carbs += item.carbs;
      acc.fat += item.fat;
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  // 영양 성분 권장값 대비 퍼센트 (고등학생 한 끼 권장 추정치)
  // 칼로리 기준치: 약 850kcal, 단백질: 약 55g, 탄수화물: 약 130g, 지방: 약 28g
  const proteinGoal = 55;
  const carbsGoal = 130;
  const fatGoal = 28;

  const proteinPct = Math.min(100, Math.round((totals.protein / proteinGoal) * 100));
  const carbsPct = Math.min(100, Math.round((totals.carbs / carbsGoal) * 100));
  const fatPct = Math.min(100, Math.round((totals.fat / fatGoal) * 100));

  // 토글 선택 처리
  const handleToggleItem = (id: string) => {
    setIsSaved(false);
    if (selectedItemIds.includes(id)) {
      setSelectedItemIds(selectedItemIds.filter(itemId => itemId !== id));
    } else {
      setSelectedItemIds([...selectedItemIds, id]);
    }
  };

  // 필터링된 메뉴 리스트
  const filteredMenuItems = menuItems.filter(item => {
    if (activeCategory === '전체') return true;
    return item.category === activeCategory;
  });

  const handleSaveClick = () => {
    onSaveNutrition(totals);
    setIsSaved(true);
    // 3초 후 토스트 팝업 리셋
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-24">
      {/* Nutrition Summary Bento Card */}
      <section className="bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(83,101,0,0.03)] border border-[#c4c9b4]/30 relative overflow-hidden">
        {/* Decorative subtle ambient shade */}
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#d2ea7a]/30 rounded-full blur-3xl opacity-60"></div>
        
        <div className="relative z-10">
          <h2 className="text-[17px] font-bold text-[#201b11] mb-2 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-[#3c5500] fill-[#3c5500]/10" />
            오늘의 선택 영양
          </h2>
          
          <div className="mt-4 mb-5 flex items-baseline gap-1">
            <span className="text-[36px] font-bold text-[#3c5500] leading-none tracking-tight">
              {totals.kcal}
            </span>
            <span className="text-[14px] font-semibold text-[#444939]">kcal</span>
          </div>

          <div className="space-y-4">
            {/* Protein */}
            <div>
              <div className="flex justify-between items-end mb-1">
                <span className="text-[12.5px] font-bold text-[#444939]">단백질</span>
                <span className="text-[13px] text-[#201b11] font-bold">{totals.protein}g</span>
              </div>
              <div className="h-2 w-full bg-[#ede1d1] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#536500] rounded-full transition-all duration-300" 
                  style={{ width: `${proteinPct}%` }}
                ></div>
              </div>
            </div>

            {/* Carbs */}
            <div>
              <div className="flex justify-between items-end mb-1">
                <span className="text-[12.5px] font-bold text-[#444939]">탄수화물</span>
                <span className="text-[13px] text-[#201b11] font-bold">{totals.carbs}g</span>
              </div>
              <div className="h-2 w-full bg-[#ede1d1] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#3c5500] rounded-full transition-all duration-300" 
                  style={{ width: `${carbsPct}%` }}
                ></div>
              </div>
            </div>

            {/* Fat */}
            <div>
              <div className="flex justify-between items-end mb-1">
                <span className="text-[12.5px] font-bold text-[#444939]">지방</span>
                <span className="text-[13px] text-[#201b11] font-bold">{totals.fat}g</span>
              </div>
              <div className="h-2 w-full bg-[#ede1d1] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#5a4a43] rounded-full transition-all duration-300" 
                  style={{ width: `${fatPct}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Chips */}
      <section className="-mx-5 px-5 overflow-x-auto no-scrollbar py-1">
        <div className="flex gap-2 min-w-max">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-[13px] font-bold tracking-tight transition-all duration-200 active:scale-95 border ${
                  isActive
                    ? 'bg-[#3c5500] text-white border-[#3c5500] shadow-sm'
                    : 'bg-white text-[#444939] border-[#e4d8c9]/50 hover:bg-[#ede1d1]/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Menu List */}
      <section className="flex flex-col gap-3">
        {filteredMenuItems.map((item) => {
          const isSelected = selectedItemIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => handleToggleItem(item.id)}
              className={`group rounded-xl p-4 border transition-all duration-200 cursor-pointer flex justify-between items-center relative overflow-hidden ${
                isSelected
                  ? 'bg-white border-2 border-[#3c5500] shadow-[0_4px_12px_rgba(83,101,0,0.06)]'
                  : 'bg-white border-[#e4d8c9]/60 hover:bg-[#ede1d1]/10'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#c9f17c]/10 rounded-bl-full -z-0"></div>
              )}
              
              <div className="relative z-10 flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  {isSelected && (
                    <span className="px-2 py-0.5 bg-[#d2ea7a] text-[#576a00] text-[10px] font-extrabold rounded-sm">
                      선택됨
                    </span>
                  )}
                  <h3 className="text-[15.5px] font-bold text-[#201b11]">
                    {item.name}
                  </h3>
                </div>
                <p className="text-[13px] text-[#444939] font-medium">
                  {item.calories} kcal • 탄수화물 {item.carbs}g • 단백질 {item.protein}g
                </p>
              </div>

              <div 
                className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-[#3c5500] text-white shadow-sm'
                    : 'border-2 border-[#c4c9b4] bg-transparent'
                }`}
              >
                {isSelected && <Check className="w-4 h-4 stroke-[2.5px]" />}
              </div>
            </div>
          );
        })}
      </section>

      {/* Floating Action Area */}
      <div className="fixed bottom-[88px] left-0 right-0 px-5 z-40 bg-gradient-to-t from-[#fff8f3] via-[#fff8f3]/95 to-transparent pt-6 pb-2">
        <button
          onClick={handleSaveClick}
          className="w-full bg-[#3c5500] text-white py-4 rounded-2xl text-[16px] font-bold shadow-[0_8px_16px_rgba(60,85,0,0.15)] hover:bg-[#3c5500]/95 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          계산 결과 저장하기
        </button>
      </div>

      {/* Toast Notification */}
      {isSaved && (
        <div className="fixed top-18 left-1/2 -translate-x-1/2 bg-[#536500] text-white text-[13px] font-bold py-3 px-6 rounded-full shadow-lg z-50 animate-bounce flex items-center gap-2">
          <span>💾 오늘의 선택 식단 영양이 성공적으로 기록되었습니다!</span>
        </div>
      )}
    </div>
  );
}
