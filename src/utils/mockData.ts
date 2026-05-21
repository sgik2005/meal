/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealInfo, MenuItem } from '../types';
import { getWeekDates, formatDateKey, getKoreanDayOfWeek } from './dateUtils';

// 요일별 대표 메뉴 템플릿 정의 (중식 & 석식)
const MEAL_TEMPLATES = {
  // 월요일
  1: {
    lunch: {
      title: '돈육김치찌개 & 수제함박',
      dishes: ['혼합잡곡밥', '돈육김치찌개', '수제함박스테이크', '숙주미나리무침', '깍두기', '콘드레싱샐러드'],
      totalCalories: 850,
      nutrition: { kcal: 850, protein: 34, carbs: 110, fat: 26 },
      allergens: ['대두', '밀', '돼지고기', '쇠고기', '우유', '토마토'],
      menuItems: [
        { id: 'mon_l_1', name: '혼합잡곡밥', category: '밥류', calories: 300, protein: 6, carbs: 65, fat: 1, allergens: [] },
        { id: 'mon_l_2', name: '돈육김치찌개', category: '국/찌개', calories: 180, protein: 12, carbs: 8, fat: 10, allergens: ['돼지고기', '대두'] },
        { id: 'mon_l_3', name: '수제함박스테이크', category: '반찬', calories: 280, protein: 13, carbs: 20, fat: 13, allergens: ['대두', '밀', '돼지고기', '쇠고기', '우유', '토마토'] },
        { id: 'mon_l_4', name: '숙주미나리무침', category: '반찬', calories: 35, protein: 1, carbs: 5, fat: 1, allergens: [] },
        { id: 'mon_l_5', name: '깍두기', category: '반찬', calories: 15, protein: 0, carbs: 4, fat: 0, allergens: [] },
        { id: 'mon_l_6', name: '콘드레싱샐러드', category: '디저트', calories: 40, protein: 2, carbs: 8, fat: 1, allergens: ['대두', '밀', '우유'] }
      ]
    },
    dinner: {
      title: '참치마요덮밥 & 미니우동',
      dishes: ['참치마요덮밥', '미니우동', '단무지무침', '배추김치', '요구르트'],
      totalCalories: 720,
      nutrition: { kcal: 720, protein: 22, carbs: 98, fat: 21 },
      allergens: ['난류', '우유', '대두', '밀', '메밀'],
      menuItems: [
        { id: 'mon_d_1', name: '참치마요덮밥', category: '밥류', calories: 450, protein: 14, carbs: 68, fat: 12, allergens: ['난류', '대두', '밀'] },
        { id: 'mon_d_2', name: '미니우동', category: '국/찌개', calories: 200, protein: 6, carbs: 22, fat: 7, allergens: ['대두', '밀', '메밀'] },
        { id: 'mon_d_3', name: '단무지무침', category: '반찬', calories: 20, protein: 1, carbs: 4, fat: 1, allergens: [] },
        { id: 'mon_d_4', name: '배추김치', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] },
        { id: 'mon_d_5', name: '요구르트', category: '디저트', calories: 35, protein: 1, carbs: 1, fat: 1, allergens: ['우유'] }
      ]
    }
  },
  // 화요일
  2: {
    lunch: {
      title: '치즈돈까스 정식',
      dishes: ['친환경현미밥', '쇠고기미역국', '치즈돈까스', '매콤돈육강정', '숙주미나리무침', '배추김치'],
      totalCalories: 845,
      nutrition: { kcal: 845, protein: 32, carbs: 110, fat: 25 },
      allergens: ['대두', '밀', '쇠고기', '돼지고기', '우유', '난류'],
      menuItems: [
        { id: 'tue_l_1', name: '친환경현미밥', category: '밥류', calories: 300, protein: 6, carbs: 60, fat: 1, allergens: [] },
        { id: 'tue_l_2', name: '쇠고기미역국', category: '국/찌개', calories: 120, protein: 8, carbs: 5, fat: 6, allergens: ['쇠고기', '대두'] },
        { id: 'tue_l_3', name: '치즈돈까스', category: '반찬', calories: 250, protein: 11, carbs: 25, fat: 12, allergens: ['돼지고기', '우유', '대두', '밀'] },
        { id: 'tue_l_4', name: '매콤돈육강정', category: '반찬', calories: 125, protein: 6, carbs: 12, fat: 5, allergens: ['돼지고기', '대두', '밀', '난류'] },
        { id: 'tue_l_5', name: '숙주미나리무침', category: '반찬', calories: 35, protein: 1, carbs: 5, fat: 1, allergens: [] },
        { id: 'tue_l_6', name: '배추김치', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] }
      ]
    },
    dinner: {
      title: '치킨마요덮밥 & 유부장국',
      dishes: ['야채치킨덮밥', '유부장국', '떡볶이', '깍두기', '매실푸딩'],
      totalCalories: 690,
      nutrition: { kcal: 690, protein: 24, carbs: 95, fat: 18 },
      allergens: ['난류', '대두', '밀', '닭고기'],
      menuItems: [
        { id: 'tue_d_1', name: '야채치킨덮밥', category: '밥류', calories: 420, protein: 15, carbs: 64, fat: 10, allergens: ['닭고기', '난류', '대두', '밀'] },
        { id: 'tue_d_2', name: '유부장국', category: '국/찌개', calories: 80, protein: 4, carbs: 8, fat: 4, allergens: ['대두', '밀'] },
        { id: 'tue_d_3', name: '떡볶이', category: '반찬', calories: 140, protein: 4, carbs: 19, fat: 3, allergens: ['대두', '밀'] },
        { id: 'tue_d_4', name: '깍두기', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] },
        { id: 'tue_d_5', name: '매실푸딩', category: '디저트', calories: 35, protein: 1, carbs: 1, fat: 1, allergens: [] }
      ]
    }
  },
  // 수요일
  3: {
    lunch: {
      title: '마파두부덮밥 & 꿔바로우',
      dishes: ['마파두부덮밥', '맑은계란국', '수제꿔바로우', '짜사이무침', '배추김치', '요구르트'],
      totalCalories: 810,
      nutrition: { kcal: 810, protein: 29, carbs: 115, fat: 22 },
      allergens: ['대두', '밀', '돼지고기', '난류', '조개류'],
      menuItems: [
        { id: 'wed_l_1', name: '마파두부덮밥', category: '밥류', calories: 410, protein: 13, carbs: 70, fat: 9, allergens: ['대두', '밀', '돼지고기', '조개류'] },
        { id: 'wed_l_2', name: '맑은계란국', category: '국/찌개', calories: 60, protein: 4, carbs: 2, fat: 4, allergens: ['난류'] },
        { id: 'wed_l_3', name: '수제꿔바로우', category: '반찬', calories: 290, protein: 11, carbs: 38, fat: 8, allergens: ['돼지고기', '밀', '대두'] },
        { id: 'wed_l_4', name: '짜사이무침', category: '반찬', calories: 25, protein: 1, carbs: 4, fat: 1, allergens: [] },
        { id: 'wed_l_5', name: '배추김치', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] },
        { id: 'wed_l_6', name: '요구르트', category: '디저트', calories: 10, protein: 0, carbs: -2, fat: 0, allergens: [] }
      ]
    },
    dinner: {
      title: '스팸김치볶음밥 & 계란후라이',
      dishes: ['스팸김치볶음밥', '어묵국', '계란후라이', '단무지', '감자샐러드'],
      totalCalories: 740,
      nutrition: { kcal: 740, protein: 26, carbs: 102, fat: 20 },
      allergens: ['돼지고기', '난류', '대두', '밀'],
      menuItems: [
        { id: 'wed_d_1', name: '스팸김치볶음밥', category: '밥류', calories: 430, protein: 12, carbs: 73, fat: 10, allergens: ['돼지고기', '대두', '밀'] },
        { id: 'wed_d_2', name: '어묵국', category: '국/찌개', calories: 110, protein: 5, carbs: 12, fat: 4, allergens: ['대두', '밀'] },
        { id: 'wed_d_3', name: '계란후라이', category: '반찬', calories: 85, protein: 6, carbs: 1, fat: 5, allergens: ['난류'] },
        { id: 'wed_d_4', name: '감자샐러드', category: '반찬', calories: 100, protein: 3, carbs: 12, fat: 1, allergens: ['난류', '대두'] },
        { id: 'wed_d_5', name: '단무지', category: '디저트', calories: 15, protein: 0, carbs: 4, fat: 0, allergens: [] }
      ]
    }
  },
  // 목요일
  4: {
    lunch: {
      title: '소고기샤브국수 & 모둠튀김',
      dishes: ['추가공기밥', '소고기샤브국수', '수제고추어묵튀김', '김말이튀김', '부추오이무침', '석박지'],
      totalCalories: 890,
      nutrition: { kcal: 890, protein: 35, carbs: 122, fat: 28 },
      allergens: ['대두', '밀', '쇠고기'],
      menuItems: [
        { id: 'thu_l_1', name: '추가공기밥', category: '밥류', calories: 150, protein: 3, carbs: 32, fat: 1, allergens: [] },
        { id: 'thu_l_2', name: '소고기샤브국수', category: '국/찌개', calories: 480, protein: 22, carbs: 68, fat: 12, allergens: ['쇠고기', '밀', '대두'] },
        { id: 'thu_l_3', name: '수제고추어묵튀김', category: '반찬', calories: 150, protein: 7, carbs: 12, fat: 8, allergens: ['대두', '밀'] },
        { id: 'thu_l_4', name: '김말이튀김', category: '반찬', calories: 65, protein: 2, carbs: 6, fat: 5, allergens: ['밀'] },
        { id: 'thu_l_5', name: '부추오이무침', category: '반찬', calories: 30, protein: 1, carbs: 3, fat: 2, allergens: [] },
        { id: 'thu_l_6', name: '석박지', category: '디저트', calories: 15, protein: 0, carbs: 1, fat: 0, allergens: [] }
      ]
    },
    dinner: {
      title: '수제빅새우버거 & 감자튀김',
      dishes: ['수제빅새우버거', '크림스프', '양념감자튀김', '코슬로우', '탄산음료'],
      totalCalories: 820,
      nutrition: { kcal: 820, protein: 20, carbs: 99, fat: 36 },
      allergens: ['토마토', '새우', '대두', '밀', '난류', '우유'],
      menuItems: [
        { id: 'thu_d_1', name: '수제빅새우버거', category: '밥류', calories: 480, protein: 14, carbs: 54, fat: 22, allergens: ['새우', '대두', '밀', '난류', '우유'] },
        { id: 'thu_d_2', name: '크림스프', category: '국/찌개', calories: 120, protein: 3, carbs: 15, fat: 5, allergens: ['우유', '밀'] },
        { id: 'thu_d_3', name: '양념감자튀김', category: '반찬', calories: 160, protein: 2, carbs: 24, fat: 8, allergens: [] },
        { id: 'thu_d_4', name: '코슬로우', category: '반찬', calories: 45, protein: 1, carbs: 5, fat: 1, allergens: ['난류'] },
        { id: 'thu_d_5', name: '탄산음료', category: '디저트', calories: 15, protein: 0, carbs: 1, fat: 0, allergens: [] }
      ]
    }
  },
  // 금요일
  5: {
    lunch: {
      title: '참치야채비빔밥 & 닭다리구이',
      dishes: ['보리비빔밥', '참치야채고추장', '시원한팽이버섯국', '수제오븐닭다리구이', '갈릭버터오징어실채', '배추김치'],
      totalCalories: 825,
      nutrition: { kcal: 825, protein: 38, carbs: 104, fat: 23 },
      allergens: ['대두', '밀', '닭고기', '우유', '오징어'],
      menuItems: [
        { id: 'fri_l_1', name: '보리비빔밥', category: '밥류', calories: 280, protein: 5, carbs: 60, fat: 1, allergens: [] },
        { id: 'fri_l_2', name: '참치야채고추장', category: '반찬', calories: 110, protein: 10, carbs: 12, fat: 3, allergens: ['대두', '밀'] },
        { id: 'fri_l_3', name: '시원한팽이버섯국', category: '국/찌개', calories: 45, protein: 3, carbs: 5, fat: 2, allergens: ['대두'] },
        { id: 'fri_l_4', name: '수제오븐닭다리구이', category: '반찬', calories: 290, protein: 18, carbs: 14, fat: 14, allergens: ['닭고기'] },
        { id: 'fri_l_5', name: '갈릭버터오징어실채', category: '반찬', calories: 85, protein: 2, carbs: 10, fat: 3, allergens: ['우유', '오징어'] },
        { id: 'fri_l_6', name: '배추김치', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] }
      ]
    },
    dinner: {
      title: '낙지비빔밥 & 계란찜',
      dishes: ['매콤낙지비빔밥', '맑은어묵국', '급식계란찜', '부추오이생채', '깍두기', '오렌지'],
      totalCalories: 710,
      nutrition: { kcal: 710, protein: 28, carbs: 100, fat: 19 },
      allergens: ['조개류', '난류', '대두', '밀'],
      menuItems: [
        { id: 'fri_d_1', name: '매콤낙지비빔밥', category: '밥류', calories: 410, protein: 13, carbs: 70, fat: 8, allergens: ['조개류', '대두', '밀'] },
        { id: 'fri_d_2', name: '맑은어묵국', category: '국/찌개', calories: 100, protein: 4, carbs: 12, fat: 4, allergens: ['대두', '밀'] },
        { id: 'fri_d_3', name: '급식계란찜', category: '반찬', calories: 110, protein: 9, carbs: 4, fat: 7, allergens: ['난류'] },
        { id: 'fri_d_4', name: '부추오이생채', category: '반찬', calories: 35, protein: 2, carbs: 11, fat: 0, allergens: [] },
        { id: 'fri_d_5', name: '배추김치', category: '반찬', calories: 15, protein: 0, carbs: 3, fat: 0, allergens: [] },
        { id: 'fri_d_6', name: '오렌지', category: '디저트', calories: 40, protein: 0, carbs: 0, fat: 0, allergens: [] }
      ]
    }
  }
};

/**
 * 앱이 구동되는 시점의 현재 날짜를 기반으로 해당 주의 월요일~금요일까지의 식단 리스트를 생성합니다.
 */
export function generateMealsForCurrentWeek(referenceDate: Date): MealInfo[] {
  const weekDates = getWeekDates(referenceDate);
  const meals: MealInfo[] = [];

  weekDates.forEach((date) => {
    const dayOfWeekNumber = date.getDay(); // 1(월) ~ 5(금)
    const template = MEAL_TEMPLATES[dayOfWeekNumber as 1 | 2 | 3 | 4 | 5];
    if (!template) return;

    const dateStr = formatDateKey(date);
    const dayName = getKoreanDayOfWeek(date);

    // 중식 데이터 추가
    meals.push({
      id: `${dateStr}_lunch`,
      schoolName: '씨마스고등학교',
      date: date,
      dateKey: dateStr,
      dayOfWeek: dayName,
      mealType: '중식',
      title: template.lunch.title,
      dishes: template.lunch.dishes,
      totalCalories: template.lunch.totalCalories,
      nutrition: template.lunch.nutrition,
      allergens: template.lunch.allergens
    });

    // 석식 데이터 추가
    meals.push({
      id: `${dateStr}_dinner`,
      schoolName: '씨마스고등학교',
      date: date,
      dateKey: dateStr,
      dayOfWeek: dayName,
      mealType: '석식',
      title: template.dinner.title,
      dishes: template.dinner.dishes,
      totalCalories: template.dinner.totalCalories,
      nutrition: template.dinner.nutrition,
      allergens: template.dinner.allergens
    });
  });

  return meals;
}

/**
 * 특정 날짜와 식단 유형(중식/석식)에 매핑되는 영양계산용 세부 반찬 메뉴 리스트를 반환합니다.
 */
export function generateMenuItemsForMeal(referenceDate: Date, mealType: '중식' | '석식'): MenuItem[] {
  const dayOfWeekNumber = referenceDate.getDay();
  // 주말은 템플릿이 없어서 월(1) 또는 금(5)의 데이터로 처리하거나 예방 안전 장치
  let resolvedDay = dayOfWeekNumber;
  if (dayOfWeekNumber === 0 || dayOfWeekNumber === 6) {
    resolvedDay = 1; // 기본은 월요일 템플릿 반환
  }
  
  const template = MEAL_TEMPLATES[resolvedDay as 1 | 2 | 3 | 4 | 5];
  if (!template) {
    return [];
  }
  
  return (mealType === '중식' ? template.lunch.menuItems : template.dinner.menuItems) as MenuItem[];
}
