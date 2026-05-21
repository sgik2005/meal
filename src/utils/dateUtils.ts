/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * 한국 시간(KST, Asia/Seoul) 기준 오늘 Date 객체를 계산하여 반환합니다.
 * 서버/클라이언트의 환경 시간대가 달라도 일관되게 +09:00 시차를 적용하여 오늘 날짜를 특정합니다.
 */
export function getTodayKST(): Date {
  const now = new Date();
  // UTC 타임스탬프 계산 후 KST (+9시간) 오프셋 가산
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const kstTime = utc + (9 * 60 * 60 * 1000);
  return new Date(kstTime);
}

/**
 * Date 객체를 "M월 D일 요일" 형식으로 변환합니다. (예: "5월 15일 금요일")
 */
export function formatKoreanDate(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const dayOfWeek = dayNames[date.getDay()];
  return `${month}월 ${day}일 ${dayOfWeek}`;
}

/**
 * Date 객체를 "YYYYMMDD" 형식의 문자열로 변환합니다. (NEIS API 연동용 규격)
 */
export function formatDateKey(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

/**
 * 해당 날짜의 한국어 요일 한 글자를 반환합니다. (예: "월", "화")
 */
export function getKoreanDayOfWeek(date: Date): string {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[date.getDay()];
}

/**
 * 파라미터 날짜가 포함된 주의 월요일부터 금요일까지 5일간의 Date 객체 배열을 반환합니다.
 */
export function getWeekDates(date: Date): Date[] {
  const currentDay = date.getDay(); // 0(일) ~ 6(토)
  
  // ISO 기준 (월요일=1, ..., 일요일=7)로 계산하여 오프셋 추적
  // 일요일(0)의 경우 이전 주의 월요일로 가도록 설정
  const dayOffsetValue = currentDay === 0 ? -6 : 1 - currentDay;
  
  const monday = new Date(date);
  monday.setDate(date.getDate() + dayOffsetValue);
  
  const weekDates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const tempDate = new Date(monday);
    tempDate.setDate(monday.getDate() + i);
    weekDates.push(tempDate);
  }
  return weekDates;
}

/**
 * 해당 날짜가 해당 월의 몇째 주인지 계산하여 "M월 N주차" 문자열을 반환합니다.
 */
export function getWeekOfMonth(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  // 해당 월의 1일 날짜 객체 생성
  const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const firstDayOfWeek = firstDayOfMonth.getDay(); // 0: 일, 1: 월, ..., 6: 토
  
  // 첫 주 보정식에 따른 주차 계산
  const week = Math.ceil((day + firstDayOfWeek) / 7);
  return `${month}월 ${week}주차`;
}

/**
 * 오늘 요일에 따른 기본 선택 날짜 결정
 * - 오늘이 평일(월~금)이면 오늘 날짜 반환
 * - 오늘이 토요일 또는 일요일이면 다음 월요일 또는 직전 금요일 반환
 *   - 토요일(6): 직전 금요일(금요일은 1일 전) 반환
 *   - 일요일(0): 다음 월요일(월요일은 1일 후) 반환
 */
export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day === 6) { // 토요일
    const prevFriday = new Date(today);
    prevFriday.setDate(today.getDate() - 1);
    return prevFriday;
  }
  if (day === 0) { // 일요일
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + 1);
    return nextMonday;
  }
  return today;
}
