import React from 'react';
import { AlertCircle, FileText, UserX, HeartOff } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const PregnancyDifficulties: React.FC = () => {
  const { language } = useAppStore();
  const t = translations[language];

  return (
    <section className="py-20 lg:py-28 bg-[#0D110F] relative border-b border-[#FAF6F0]/15 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#B35428]/20 text-[#B35428] text-xs font-bold uppercase tracking-wider border border-[#B35428]/30">
            <AlertCircle className="w-4 h-4" />
            <span>{t.villainBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FAF6F0] tracking-tight">
            {t.difficultiesTitle}
          </h2>
          <p className="text-[#A2AC9E] text-base sm:text-lg leading-relaxed">
            {t.difficultiesDesc}
          </p>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="clean-card p-8 border border-[#FAF6F0]/15 space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[#B35428]/20 flex items-center justify-center text-[#B35428]">
              <HeartOff className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FAF6F0]">{t.problem1Title}</h3>
            <p className="text-[#A2AC9E] text-sm leading-relaxed">
              {t.problem1Desc}
            </p>
            <div className="pt-4 border-t border-[#FAF6F0]/15 flex items-center justify-between text-xs text-[#B35428] font-bold">
              <span>{t.riskSevere}</span>
              <span className="px-2.5 py-1 rounded bg-[#B35428]/15 border border-[#B35428]/30">{t.highPriority}</span>
            </div>
          </div>

          <div className="clean-card p-8 border border-[#FAF6F0]/15 space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[#1E3F20] flex items-center justify-center text-[#E5A024]">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FAF6F0]">{t.problem2Title}</h3>
            <p className="text-[#A2AC9E] text-sm leading-relaxed">
              {t.problem2Desc}
            </p>
            <div className="pt-4 border-t border-[#FAF6F0]/15 flex items-center justify-between text-xs text-[#E5A024] font-bold">
              <span>{t.impactMissed}</span>
              <span className="px-2.5 py-1 rounded bg-[#1E3F20] border border-[#FAF6F0]/15">{t.communicationGap}</span>
            </div>
          </div>

          <div className="clean-card p-8 border border-[#FAF6F0]/15 space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[#E5A024]/20 flex items-center justify-center text-[#E5A024]">
              <UserX className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FAF6F0]">{t.problem3Title}</h3>
            <p className="text-[#A2AC9E] text-sm leading-relaxed">
              {t.problem3Desc}
            </p>
            <div className="pt-4 border-t border-[#FAF6F0]/15 flex items-center justify-between text-xs text-[#E5A024] font-bold">
              <span>{t.solutionHusband}</span>
              <span className="px-2.5 py-1 rounded bg-[#E5A024]/15 border border-[#E5A024]/30">{t.partnerEngagement}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
