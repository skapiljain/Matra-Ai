import React from 'react';
import { Mic, Cpu, Users, ArrowRight, Heart, Star } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const ThreeStepPlan: React.FC = () => {
  const { language, setActiveTab } = useAppStore();
  const t = translations[language];

  return (
    <section className="py-14 bg-[#0D110F] relative border-b border-[#FAF6F0]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#1E3F20] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider border border-[#FAF6F0]/15">
            <Cpu className="w-3.5 h-3.5 text-[#E5A024]" />
            <span>{t.planBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAF6F0]">
            {t.solutionTitle}
          </h2>
          <p className="text-[#A2AC9E] text-xs sm:text-sm leading-relaxed">
            {t.planDesc}
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative mb-12">
          
          <div className="clean-card p-6 border border-[#FAF6F0]/10 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#B35428] text-white flex items-center justify-center font-bold text-base font-heading">
                01
              </div>
              <h3 className="text-base font-bold text-[#FAF6F0]">{t.step1}</h3>
              <p className="text-[#A2AC9E] text-xs leading-relaxed">{t.step1Desc}</p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#FAF6F0]/10 flex items-center gap-2 text-[#B35428] font-semibold text-xs">
              <Mic className="w-4 h-4" />
              <span>Voice / Photo Input</span>
            </div>
          </div>

          <div className="clean-card p-6 border border-[#FAF6F0]/10 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#1E3F20] text-[#E5A024] flex items-center justify-center font-bold text-base font-heading">
                02
              </div>
              <h3 className="text-base font-bold text-[#FAF6F0]">{t.step2}</h3>
              <p className="text-[#A2AC9E] text-xs leading-relaxed">{t.step2Desc}</p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#FAF6F0]/10 flex items-center gap-2 text-[#E5A024] font-semibold text-xs">
              <Cpu className="w-4 h-4" />
              <span>AI Clinical Matrix</span>
            </div>
          </div>

          <div className="clean-card p-6 border border-[#FAF6F0]/10 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#E5A024] text-[#0D110F] flex items-center justify-center font-bold text-base font-heading">
                03
              </div>
              <h3 className="text-base font-bold text-[#FAF6F0]">{t.step3}</h3>
              <p className="text-[#A2AC9E] text-xs leading-relaxed">{t.step3Desc}</p>
            </div>
            <div className="pt-3 mt-3 border-t border-[#FAF6F0]/10 flex items-center gap-2 text-[#FAF6F0] font-semibold text-xs">
              <Users className="w-4 h-4 text-[#E5A024]" />
              <span>Husband & ASHA Sync</span>
            </div>
          </div>

        </div>

        {/* Goal Card */}
        <div className="clean-card p-6 sm:p-8 rounded-2xl border border-[#FAF6F0]/15 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#B35428]/20 text-[#B35428] border border-[#B35428]/30 text-xs font-bold uppercase">
                <Heart className="w-3 h-3 fill-[#B35428]" />
                <span>{t.storyGoalBadge}</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#FAF6F0]">
                "{t.quoteSuccess}"
              </h3>
              
              <p className="text-[#A2AC9E] text-xs leading-relaxed">
                {t.successDesc}
              </p>

              <div className="flex items-center gap-1 text-[#E5A024]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#E5A024]" />
                ))}
                <span className="text-xs text-[#A2AC9E] ml-2 font-bold">{t.recommendedByAsha}</span>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveTab('MOTHER')}
                  className="px-4 py-2.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow flex items-center gap-2"
                >
                  <span>{t.tryMotherPortal}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                
                <button
                  onClick={() => setActiveTab('HUSBAND')}
                  className="px-4 py-2.5 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#FAF6F0]/15 flex items-center gap-2"
                >
                  <span>{t.tryHusbandPortal}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E5A024]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden shadow border border-[#FAF6F0]/15">
                <img 
                  src="/images/mother_baby.png" 
                  alt="Joyful mother holding her healthy newborn baby"
                  className="w-full h-56 object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
