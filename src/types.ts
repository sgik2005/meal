/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MealType = '중식' | '석식';

export interface NutritionInfo {
  kcal: number;
  protein: number; // 단백질 (g)
  carbs: number;   // 탄수화물 (g)
  fat: number;     // 지방 (g)
}

export interface MealInfo {
  id: string;
  schoolName: string;
  date: Date;
  dateKey: string;     // YYYYMMDD
  dayOfWeek: string;   // 월, 화, 수, 목, 금, 토, 일
  mealType: MealType;
  title: string;       // 대표 메뉴명 (예: 치즈돈까스 정식)
  dishes: string[];    // 상세 반찬 리스트
  totalCalories: number;
  nutrition: NutritionInfo;
  allergens: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: '밥류' | '국/찌개' | '반찬' | '디저트';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  allergens: string[];
  description?: string;
}

export type ActiveTab = 'home' | 'schedule' | 'nutrition' | 'profile';
