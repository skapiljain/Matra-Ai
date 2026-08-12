import React from 'react';
import { Heart, User, ShieldCheck, HeartPulse, Globe, AlertTriangle, UserPlus, LogIn } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';
import { LanguageCode } from '../types/index.js';

export const Navbar: React.FC = () => {
  const { 
    language, 
    setLanguage, 
    triggerSos, 
    activeTab, 
    setActiveTab, 
    userProfile, 
    openAuthModal, 
    openInviteHusbandModal 
  } = useAppStore();
  const t = translations[language];

  return (
    <header className="sticky top-0 z-50 bg-[#0D110F]/95 backdrop-blur-md border-b border-[#FAF6F0]/15 shadow-md font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 overflow-x-auto">
        
        {/* Brand Logo (Left) */}
        <div 
          onClick={() => setActiveTab('LANDING')} 
          className="flex items-center gap-2 cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[#1E3F20] border border-[#FAF6F0]/20 flex items-center justify-center text-[#FAF6F0] shrink-0">
            <HeartPulse className="w-4 h-4 text-[#B35428]" />
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-heading font-extrabold text-lg text-[#FAF6F0] tracking-tight">Matra</span>
            <span className="font-heading font-bold text-[9px] bg-[#B35428] text-white px-1.5 py-0.5 rounded uppercase">AI</span>
          </div>
        </div>

        {/* Center Tabs (Middle) */}
        <nav className="flex items-center gap-1 bg-[#161C19] p-1 rounded-lg border border-[#FAF6F0]/15 shrink-0">
          <button
            onClick={() => setActiveTab('LANDING')}
            className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap shrink-0 ${
              activeTab === 'LANDING'
                ? 'bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15'
                : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
            }`}
          >
            {t.storyTab}
          </button>
          
          <button
            onClick={() => setActiveTab('MOTHER')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap shrink-0 ${
              activeTab === 'MOTHER'
                ? 'bg-[#B35428] text-white shadow-sm'
                : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 shrink-0 text-[#B35428]" />
            <span>{t.motherTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('HUSBAND')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap shrink-0 ${
              activeTab === 'HUSBAND'
                ? 'bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15'
                : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
            }`}
          >
            <User className="w-3.5 h-3.5 shrink-0 text-[#E5A024]" />
            <span>{t.husbandTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('ASHA')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap shrink-0 ${
              activeTab === 'ASHA'
                ? 'bg-[#B35428] text-white shadow-sm'
                : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{t.ashaTab}</span>
          </button>
        </nav>

        {/* Right Action Controls (Right - All in one horizontal line) */}
        <div className="flex items-center gap-2 shrink-0">
          
          {/* Invite Husband Button */}
          <button
            onClick={openInviteHusbandModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] text-xs font-bold rounded-lg border border-[#FAF6F0]/15 whitespace-nowrap shrink-0"
          >
            <UserPlus className="w-3.5 h-3.5 text-[#E5A024] shrink-0" />
            <span>{userProfile?.husbandConnected ? 'Partner' : 'Invite Husband'}</span>
          </button>

          {/* Login/Signup Button */}
          {userProfile ? (
            <div 
              onClick={openAuthModal}
              className="px-3 py-1.5 bg-[#161C19] border border-[#FAF6F0]/15 rounded-lg text-xs text-[#FAF6F0] font-bold cursor-pointer hover:border-[#E5A024] whitespace-nowrap shrink-0"
            >
              👩 {userProfile.name}
            </div>
          ) : (
            <button
              onClick={openAuthModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] font-bold text-xs rounded-lg border border-[#FAF6F0]/15 whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5 text-[#E5A024] shrink-0" />
              <span>Login</span>
            </button>
          )}

          {/* Language Switcher */}
          <div className="flex items-center gap-0.5 bg-[#161C19] border border-[#FAF6F0]/15 rounded-lg p-0.5 shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#A2AC9E] ml-1 shrink-0" />
            {(['en', 'hi', 'kn'] as LanguageCode[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase whitespace-nowrap shrink-0 ${
                  language === lang
                    ? 'bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15'
                    : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Emergency SOS Button */}
          <button
            onClick={triggerSos}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-[#FAF6F0]/20 whitespace-nowrap shrink-0"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#E5A024] shrink-0" />
            <span>SOS</span>
          </button>

        </div>

      </div>
    </header>
  );
};
