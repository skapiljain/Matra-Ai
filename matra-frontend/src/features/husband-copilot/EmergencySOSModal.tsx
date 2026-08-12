import React from 'react';
import { AlertTriangle, Phone, ShieldCheck, MapPin } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const EmergencySOSModal: React.FC = () => {
  const { isSosActive, dismissSos, language } = useAppStore();
  const t = translations[language];

  if (!isSosActive) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 font-serif">
      <div className="clean-card max-w-md w-full p-6 border-2 border-[#B35428] text-center space-y-5">
        
        <div className="w-14 h-14 rounded-full bg-[#B35428]/20 border border-[#B35428] text-[#B35428] flex items-center justify-center mx-auto pulsing-record">
          <AlertTriangle className="w-7 h-7 animate-pulse" />
        </div>

        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#B35428]/20 text-[#B35428] border border-[#B35428]/30 text-[12px] font-bold uppercase tracking-wider">
            {t.sosAlertHeader}
          </span>
          <h2 className="text-xl font-extrabold text-[#FAF6F0] mt-1.5">{t.sosDispatchedTitle}</h2>
          <p className="text-xs text-[#A2AC9E] mt-1 leading-relaxed">
            {t.sosDispatchedDesc}
          </p>
        </div>

        <div className="p-4 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/15 text-left space-y-3">
          <div className="flex items-center justify-between text-xs text-[#FAF6F0]">
            <span className="flex items-center gap-2 font-bold">
              <Phone className="w-4 h-4 text-[#B35428]" />
              {t.ambulanceHotline}
            </span>
            <span className="text-[#B35428] font-bold text-[12px]">{t.connectedStatus}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-[#FAF6F0]">
            <span className="flex items-center gap-2 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#E5A024]" />
              {t.ashaWorkerNotified}
            </span>
            <span className="text-[#E5A024] font-bold text-[12px]">{t.notifiedSms}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-[#FAF6F0]">
            <span className="flex items-center gap-2 font-bold">
              <MapPin className="w-4 h-4 text-[#E5A024]" />
              {t.locationPin}
            </span>
            <span className="text-[#E5A024] font-bold text-[12px]">{t.sentStatus}</span>
          </div>
        </div>

        <button
          onClick={dismissSos}
          className="w-full py-3 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] font-bold text-xs uppercase tracking-wider rounded border border-[#FAF6F0]/15"
        >
          {t.dismissSosBtn}
        </button>

      </div>
    </div>
  );
};
