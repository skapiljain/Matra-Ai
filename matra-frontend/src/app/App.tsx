import React, { useEffect } from 'react';
import { Navbar } from '../shared/components/Navbar.js';
import { StoryHero } from '../features/storybrand/StoryHero.js';
import { PregnancyDifficulties } from '../features/storybrand/PregnancyDifficulties.js';
import { StoryGuide } from '../features/storybrand/StoryGuide.js';
import { ThreeStepPlan } from '../features/storybrand/ThreeStepPlan.js';
import { MotherPortal } from '../features/mothers-portal/MotherPortal.js';
import { HusbandDashboard } from '../features/husband-copilot/HusbandDashboard.js';
import { AshaDashboard } from '../features/asha-dashboard/AshaDashboard.js';
import { EmergencySOSModal } from '../features/husband-copilot/EmergencySOSModal.js';
import { AuthModal } from '../features/auth/AuthModal.js';
import { InviteHusbandModal } from '../features/auth/InviteHusbandModal.js';
import { useAppStore } from '../store/appStore.js';
import { translations } from '../i18n/translations.js';
import { HeartPulse } from 'lucide-react';

export const App: React.FC = () => {
  const { 
    activeTab, 
    language, 
    loadBackendData, 
    isAuthModalOpen, 
    closeAuthModal, 
    isInviteHusbandModalOpen, 
    closeInviteHusbandModal 
  } = useAppStore();
  const t = translations[language];

  useEffect(() => {
    loadBackendData();
  }, [loadBackendData]);

  return (
    <div className="min-h-screen bg-[#0D110F] text-[#FAF6F0] flex flex-col selection:bg-[#B35428] selection:text-white font-serif">
      {/* Header */}
      <Navbar />

      {/* Dynamic Workspace */}
      <main className="flex-1">
        {activeTab === 'LANDING' && (
          <>
            <StoryHero />
            <PregnancyDifficulties />
            <StoryGuide />
            <ThreeStepPlan />
          </>
        )}

        {activeTab === 'MOTHER' && <MotherPortal />}

        {activeTab === 'HUSBAND' && <HusbandDashboard />}

        {activeTab === 'ASHA' && <AshaDashboard />}
      </main>

      {/* Authentication & Invitation Modals */}
      <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
      <InviteHusbandModal isOpen={isInviteHusbandModalOpen} onClose={closeInviteHusbandModal} />

      {/* Emergency SOS Overlay */}
      <EmergencySOSModal />

      {/* Footer */}
      <footer className="bg-[#0D110F] border-t border-[#FAF6F0]/15 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <HeartPulse className="w-5 h-5 text-[#B35428]" />
            <span className="font-heading font-extrabold text-xl text-[#FAF6F0]">Matra AI</span>
            <span className="text-xs text-[#A2AC9E]">— {t.brandTagline}</span>
          </div>
          <p className="text-xs text-[#A2AC9E] max-w-xl mx-auto leading-relaxed">
            {t.footerDesc}
          </p>
          <div className="text-xs text-[#A2AC9E]/70">
            {t.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
