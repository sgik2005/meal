/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  AlertTriangle, 
  BellRing, 
  ChevronRight, 
  LogOut, 
  Plus, 
  X, 
  HelpCircle, 
  ShieldAlert, 
  Utensils, 
  Pencil 
} from 'lucide-react';

interface ProfileTabProps {
  allergyWarningsEnabled: boolean;
  setAllergyWarningsEnabled: (b: boolean) => void;
  userAllergens: string[];
  setUserAllergens: (allergens: string[]) => void;
}

export default function ProfileTab({
  allergyWarningsEnabled,
  setAllergyWarningsEnabled,
  userAllergens,
  setUserAllergens,
}: ProfileTabProps) {
  const [dailyNotifyEnabled, setDailyNotifyEnabled] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // 추가 가능한 알레르기 유발 물질 목록 (식품안전의학처 지정 알레르기 정보)
  const availableAllergens = [
    '난류', '우유', '메밀', '땅콩', '대두', '밀', '고등어', 
    '게', '새우', '돼지고기', '복숭아', '토마토', '아황산류', 
    '호두', '닭고기', '쇠고기', '오징어', '조개류'
  ];

  // 알레르겐 제거 칩 클릭시
  const handleRemoveAllergen = (allergen: string) => {
    setUserAllergens(userAllergens.filter(a => a !== allergen));
  };

  // 신규 알레르겐 추가시
  const handleAddAllergen = (allergen: string) => {
    if (!userAllergens.includes(allergen)) {
      setUserAllergens([...userAllergens, allergen]);
    }
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 relative">
      {/* Profile Card */}
      <section className="mb-4">
        <div className="rounded-[24px] shadow-[0_4px_12px_rgba(83,101,0,0.03)] bg-white p-5 relative overflow-hidden border border-[#ede1d1]/60">
          {/* Decorative Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#ede1d1]/10 z-0"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#ede1d1] flex items-center justify-center overflow-hidden border border-[#c4c9b4]/30 pointer-events-none">
                <img 
                  alt="Profile Avatar" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAbiW8kDvN4B4wBGl1DdWdAFkZg_ewuInKSKU3gKEl-L717zLKekQnxQjDDUKWC4og8OlCqC8-fgk9YfcPbg8Y9L2OcmSEpbzw2EMxr7BhATv2M5jJFLNw40Vfhj6qgwi18rfYsgc0hO9B_k373tzZ2CTeZ3faQ-ARk7Hx01sWoEIbx-GSsPdbZ-bdtrdtdX7iUxN4lahKDSuRJnCNF8PUZogpsWuThdtMTlRV-AHhmYAbW5bXzEVVPS4lJU6rYjZjMROpk14z_1E" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h2 className="text-[20px] font-bold text-[#201b11]">김학생</h2>
                <p className="text-[13.5px] font-medium text-[#444939] mt-0.5">2학년 3반 15번</p>
              </div>
            </div>
            <button className="bg-[#ede1d1]/50 text-[#444939] p-2.5 rounded-full hover:bg-[#ede1d1]/80 transition-colors">
              <Pencil className="w-4 h-4 text-[#201b11]" />
            </button>
          </div>
        </div>
      </section>

      {/* Settings Grid */}
      <section className="space-y-4">
        {/* Allergy Settings */}
        <div className="rounded-[24px] shadow-[0_4px_12px_rgba(83,101,0,0.03)] bg-white p-5 border border-[#ede1d1]/60">
          <div className="flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h3 className="text-[16px] font-bold text-[#201b11]">알레르기 경고 알림</h3>
              </div>
              <p className="text-[12.5px] font-medium text-[#444939] leading-relaxed">
                설정된 알레르기 유발 물질이 포함된 급식 메뉴가 있을 경우 요약 및 주의 경고를 화면에 즉각 표시합니다.
              </p>
            </div>
            
            {/* Toggle switch */}
            <button
              onClick={() => setAllergyWarningsEnabled(!allergyWarningsEnabled)}
              className={`w-11 h-6 shrink-0 rounded-full transition-colors relative duration-200 mt-1 ${
                allergyWarningsEnabled ? 'bg-[#3c5500]' : 'bg-[#c4c9b4]'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-200 ${
                  allergyWarningsEnabled ? 'left-6' : 'left-1'
                }`}
              ></div>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4 pt-1.5">
            {userAllergens.map((allergen) => (
              <div 
                key={allergen}
                className="bg-red-50 text-red-700 px-3 py-1.5 rounded-full text-[12.5px] font-bold flex items-center gap-1.5 border border-red-100"
              >
                {allergen}
                <button 
                  onClick={() => handleRemoveAllergen(allergen)}
                  className="text-red-700/60 hover:text-red-800 p-0.5 rounded-full hover:bg-red-100 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-white border border-dashed border-[#c4c9b4] text-[#444939] px-3.5 py-1.5 rounded-full text-[12.5px] font-bold flex items-center gap-1 hover:bg-[#ede1d1]/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> 추가
            </button>
          </div>
        </div>

        {/* Daily Notification Setting */}
        <div className="rounded-[24px] shadow-[0_4px_12px_rgba(83,101,0,0.03)] bg-white p-5 border border-[#ede1d1]/60 flex justify-between items-center gap-4">
          <div className="pr-2">
            <div className="flex items-center gap-2 mb-1">
              <BellRing className="w-5 h-5 text-[#3c5500]" />
              <h3 className="text-[16px] font-bold text-[#201b11]">일일 식단 알림</h3>
            </div>
            <p className="text-[12.5px] font-medium text-[#444939] leading-relaxed">
              매일 아침 오늘 급식이 시작되기 전 오늘의 추천 식단을 푸시 알림으로 받아보세요.
            </p>
          </div>
          
          {/* Toggle Switch */}
          <button
            onClick={() => setDailyNotifyEnabled(!dailyNotifyEnabled)}
            className={`w-11 h-6 shrink-0 rounded-full transition-colors relative duration-200 ${
              dailyNotifyEnabled ? 'bg-[#3c5500]' : 'bg-[#c4c9b4]'
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-200 ${
                dailyNotifyEnabled ? 'left-6' : 'left-1'
              }`}
            ></div>
          </button>
        </div>

        {/* Links list */}
        <div className="rounded-[24px] shadow-[0_4px_12px_rgba(83,101,0,0.03)] bg-white overflow-hidden border border-[#ede1d1]/60">
          <button className="w-full flex items-center justify-between p-4.5 border-b border-[#ede1d1]/40 hover:bg-[#ede1d1]/10 transition-colors text-left group">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-[#444939] group-hover:text-[#3c5500] transition-colors" />
              <span className="text-[14.5px] font-bold text-[#201b11]">고객센터 / 문의하기</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#c4c9b4]" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4.5 border-b border-[#ede1d1]/40 hover:bg-[#ede1d1]/10 transition-colors text-left group">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#444939] group-hover:text-[#3c5500] transition-colors" />
              <span className="text-[14.5px] font-bold text-[#201b11]">이용약관</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#c4c9b4]" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4.5 hover:bg-red-50/50 transition-colors text-left group">
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-red-500" />
              <span className="text-[14.5px] font-bold text-red-500">로그아웃</span>
            </div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 mb-4 text-center px-4 flex flex-col items-center justify-center gap-2">
        <Utensils className="w-8 h-8 text-[#3c5500]/40" />
        <p className="text-[12.5px] font-bold text-[#444939]">© 2024 씨마스고등학교 급식</p>
        <p className="text-[11.5px] text-[#c4c9b4] font-medium">건강하고 맛있는 학교 식단을 지원합니다.</p>
      </footer>

      {/* Add Allergen Dialog / Modal overlay */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#201b11]/60 blur-sm z-50 flex items-center justify-center p-5">
          <div className="bg-white rounded-[24px] max-w-sm w-full p-6 shadow-2xl relative animate-scale-in">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#444939] hover:bg-[#ede1d1]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h4 className="text-[17px] font-bold text-[#201b11] mb-1">알레르기 유발 물질 추가</h4>
            <p className="text-[12.5px] text-[#444939] mb-4">식단표 및 오늘의 메뉴에 경고할 성분을 선택하세요.</p>

            <div className="grid grid-cols-3 gap-1.5 max-h-[220px] overflow-y-auto pr-1 no-scrollbar pt-1">
              {availableAllergens.map((allergen) => {
                const isAlreadySelected = userAllergens.includes(allergen);
                return (
                  <button
                    key={allergen}
                    onClick={() => handleAddAllergen(allergen)}
                    disabled={isAlreadySelected}
                    className={`px-2.5 py-2 rounded-xl text-[12.5px] font-bold transition-all border ${
                      isAlreadySelected
                        ? 'bg-[#ede1d1]/50 text-[#c4c9b4] border-[#ede1d1] cursor-not-allowed'
                        : 'bg-white text-[#201b11] border-[#e4d8c9] hover:border-[#3c5500] hover:bg-[#3c5500]/5active:scale-95'
                    }`}
                  >
                    {allergen}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
