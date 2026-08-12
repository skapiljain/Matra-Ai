import React from 'react';
import { Heart, UserCheck, ShieldCheck, ArrowRight, CheckCircle2, UserPlus, LogIn } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const StoryHero: React.FC = () => {
  const { language, setActiveTab, openAuthModal, openInviteHusbandModal, userProfile } = useAppStore();
  const t = translations[language];

  return (
    <section className="relative overflow-hidden bg-[#0D110F] py-10 lg:py-16 border-b border-[#FAF6F0]/15 font-serif">
      
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-[#1E3F20] text-[#FAF6F0] py-2.5 px-4 rounded-xl font-heading font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-between gap-2.5 border border-[#FAF6F0]/15 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E5A024] shrink-0" />
            <span className="leading-snug">{t.trustBanner}</span>
          </div>
          <span className="text-[11px] bg-[#0D110F]/40 px-2.5 py-0.5 rounded text-[#E5A024] font-semibold border border-[#E5A024]/30 whitespace-nowrap shrink-0">
            {t.teamInitiative}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#161C19] border border-[#FAF6F0]/15 text-[#E5A024] text-xs font-semibold">
              <span>{t.frameworkBadge}</span>
            </div>

            {/* Moderate Proportional Typography */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FAF6F0] tracking-tight leading-[1.25]">
              {t.heroTitle} <br className="hidden sm:inline" />
              <span className="text-[#E5A024]">{t.heroSubtitle}</span>
            </h1>

            <p className="text-[#A2AC9E] text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {t.heroDesc}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              
              {/* Mother Sign Up / Login */}
              <button
                onClick={userProfile ? () => setActiveTab('MOTHER') : openAuthModal}
                className="px-6 py-3 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap"
              >
                <LogIn className="w-4 h-4 text-white shrink-0" />
                <span>{userProfile ? `Welcome, ${userProfile.name}` : 'Mother Sign Up / Login'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {/* Invite Husband */}
              <button
                onClick={openInviteHusbandModal}
                className="px-6 py-3 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] font-bold text-sm rounded-xl border border-[#FAF6F0]/15 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4 text-[#E5A024] shrink-0" />
                <span>{userProfile?.husbandConnected ? 'Partner Connected' : 'Invite / Add Husband'}</span>
              </button>

            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-5 text-xs font-medium text-[#A2AC9E] border-t border-[#FAF6F0]/15">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A024] shrink-0" />
                <span>{t.ashaVerified}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A024] shrink-0" />
                <span>{t.voiceFirstLang}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E5A024] shrink-0" />
                <span>{t.sosSync}</span>
              </div>
            </div>

          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-[#FAF6F0]/15">
              <img 
                src="/images/hero_story.png" 
                alt="Happy expectant Indian mother and supportive husband"
                className="w-full h-72 sm:h-80 lg:h-96 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D110F] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-lg bg-[#161C19]/95 border border-[#FAF6F0]/15 shadow-md">
                <p className="text-xs text-[#FAF6F0] font-medium leading-relaxed italic">
                  "{t.quotePriya}"
                </p>
                <div className="text-[11px] text-[#A2AC9E] mt-1 font-bold">
                  — Priya & Rajesh Sharma (Gestational Week 24)
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Impact Numbers Grid */}
        <div className="mt-12 pt-8 border-t border-[#FAF6F0]/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          
          <div className="clean-card p-5">
            <div className="text-2xl font-extrabold text-[#E5A024] font-heading">250,000+</div>
            <div className="text-xs font-bold text-[#FAF6F0] mt-1">{t.mothersSupported}</div>
            <div className="text-[11px] text-[#A2AC9E]">12 Regional Districts</div>
          </div>

          <div className="clean-card p-5">
            <div className="text-2xl font-extrabold text-[#B35428] font-heading">98.4%</div>
            <div className="text-xs font-bold text-[#FAF6F0] mt-1">{t.earlyRiskPrecision}</div>
            <div className="text-[11px] text-[#A2AC9E]">Anaemia & BP Screening</div>
          </div>

          <div className="clean-card p-5">
            <div className="text-2xl font-extrabold text-[#FAF6F0] font-heading">900,000+</div>
            <div className="text-xs font-bold text-[#FAF6F0] mt-1">{t.husbandCareActions}</div>
            <div className="text-[11px] text-[#A2AC9E]">Daily Nutrition Tasks</div>
          </div>

          <div className="clean-card p-5">
            <div className="text-2xl font-extrabold text-[#E5A024] font-heading">0 Sec</div>
            <div className="text-xs font-bold text-[#FAF6F0] mt-1">{t.sosLatency}</div>
            <div className="text-[11px] text-[#A2AC9E]">Instant ASHA Dispatch</div>
          </div>

        </div>

      </div>
    </section>
  );
};
