import React from 'react';
import { Mic, Eye, Utensils, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const StoryGuide: React.FC = () => {
  const { language } = useAppStore();
  const t = translations[language];

  return (
    <section className="py-14 bg-[#0D110F] relative border-b border-[#FAF6F0]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#FAF6F0]/15">
              <img 
                src="/images/asha_trust.png" 
                alt="ASHA healthcare worker consulting pregnant mother"
                className="w-full h-[400px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D110F] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#161C19]/90 border border-[#FAF6F0]/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-[#1E3F20] text-[#FAF6F0] flex items-center justify-center font-bold">
                    <HeartHandshake className="w-4 h-4 text-[#E5A024]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#FAF6F0] text-xs">{t.localSafetyNet}</h5>
                    <p className="text-[10px] text-[#A2AC9E]">Rampur Sub-Center • 24/7 Escalation</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-[#1E3F20] text-[#FAF6F0] text-[10px] font-bold rounded border border-[#FAF6F0]/10">
                  {t.verifiedGuide}
                </span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-6 space-y-5">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#1E3F20] border border-[#FAF6F0]/15 text-[#FAF6F0] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5A024]" />
              <span>{t.guideBadge}</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAF6F0] leading-tight">
              {t.guideTitle}
            </h2>
            
            <p className="text-[#A2AC9E] text-xs sm:text-sm leading-relaxed">
              {t.guideDesc}
            </p>

            <div className="space-y-3 pt-1">
              
              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#161C19] border border-[#FAF6F0]/10">
                <div className="w-8 h-8 rounded bg-[#B35428]/20 flex items-center justify-center text-[#B35428] shrink-0 mt-0.5">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#FAF6F0]">{t.voiceCapabilityTitle}</h4>
                  <p className="text-[11px] text-[#A2AC9E] mt-0.5">{t.voiceCapabilityDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#161C19] border border-[#FAF6F0]/10">
                <div className="w-8 h-8 rounded bg-[#1E3F20] flex items-center justify-center text-[#E5A024] shrink-0 mt-0.5">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#FAF6F0]">{t.scanCapabilityTitle}</h4>
                  <p className="text-[11px] text-[#A2AC9E] mt-0.5">{t.scanCapabilityDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#161C19] border border-[#FAF6F0]/10">
                <div className="w-8 h-8 rounded bg-[#E5A024]/20 flex items-center justify-center text-[#E5A024] shrink-0 mt-0.5">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#FAF6F0]">{t.nutritionCapabilityTitle}</h4>
                  <p className="text-[11px] text-[#A2AC9E] mt-0.5">{t.nutritionCapabilityDesc}</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
