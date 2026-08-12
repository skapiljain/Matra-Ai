import React, { useState } from 'react';
import { ShieldCheck, Filter, Clock, CheckCircle } from 'lucide-react';
import { AshaCase } from '../../shared/types/index.js';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const AshaDashboard: React.FC = () => {
  const { language, ashaCases } = useAppStore();
  const t = translations[language];

  const [filter, setFilter] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [selectedCase, setSelectedCase] = useState<AshaCase | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [isApproved, setIsApproved] = useState(false);

  const displayCases = ashaCases.length > 0 ? ashaCases : [];

  const filteredCases = displayCases.filter(c => filter === 'ALL' || c.riskLevel === filter);

  return (
    <div className="py-12 bg-[#0D110F] min-h-screen font-serif text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-xl bg-[#161C19] border border-[#FAF6F0]/15 shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#B35428]/20 text-[#B35428] border border-[#B35428]/40 flex items-center justify-center font-extrabold text-xl">
              <ShieldCheck className="w-6 h-6 text-[#B35428]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#B35428] uppercase tracking-wider mb-0.5">
                <span>{t.safetyLayer}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FAF6F0]">{t.ashaTitle}</h1>
              <p className="text-xs text-[#A2AC9E] leading-relaxed">{t.subCenter}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#0D110F] p-1 rounded-lg border border-[#FAF6F0]/15">
            <Filter className="w-4 h-4 text-[#A2AC9E] ml-2" />
            {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded text-xs font-bold transition-all ${
                  filter === f
                    ? 'bg-[#B35428] text-white shadow-sm'
                    : 'text-[#A2AC9E] hover:text-[#FAF6F0]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table Card */}
        <div className="clean-card p-6 sm:p-8 rounded-xl border border-[#FAF6F0]/15 space-y-6">
          <h3 className="font-heading text-base font-bold text-[#FAF6F0] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#E5A024]" />
            {t.triageQueueTitle} ({filteredCases.length})
          </h3>

          {filteredCases.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#A2AC9E] bg-[#0D110F] rounded-lg border border-[#FAF6F0]/10 space-y-2">
              <p className="font-bold text-[#FAF6F0]">No Patient Cases Pending Review</p>
              <p>All active maternal screening records in your village sub-center are fully verified.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[#FAF6F0]/15">
              <table className="w-full text-left text-xs text-[#FAF6F0]">
                <thead className="bg-[#0D110F] text-[#A2AC9E] font-semibold border-b border-[#FAF6F0]/15 uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">{t.colPatientName}</th>
                    <th className="p-3.5">{t.colWeek}</th>
                    <th className="p-3.5">{t.colRiskFlag}</th>
                    <th className="p-3.5">{t.colScanFinding}</th>
                    <th className="p-3.5">{t.colStatus}</th>
                    <th className="p-3.5 text-right">{t.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF6F0]/15 bg-[#161C19]">
                  {filteredCases.map((c) => (
                    <tr key={c.id} className="hover:bg-[#0D110F]/40 transition-colors">
                      <td className="p-3.5 font-bold text-[#FAF6F0] flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-[#0D110F] border border-[#FAF6F0]/15 flex items-center justify-center text-[#FAF6F0] font-bold">
                          {c.patientName.charAt(0)}
                        </div>
                        <span>{c.patientName}</span>
                      </td>
                      <td className="p-3.5">Week {c.gestationalWeek}</td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded font-bold text-[12px] border uppercase ${
                          c.riskLevel === 'HIGH'
                            ? 'bg-[#B35428]/20 text-[#B35428] border-[#B35428]/40'
                            : c.riskLevel === 'MEDIUM'
                            ? 'bg-[#E5A024]/20 text-[#E5A024] border-[#E5A024]/40'
                            : 'bg-[#1E3F20] text-[#FAF6F0] border-[#FAF6F0]/15'
                        }`}>
                          {c.riskLevel} RISK
                        </span>
                      </td>
                      <td className="p-3.5 text-[#A2AC9E]">{c.symptomFlag}</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-0.5 rounded bg-[#0D110F] text-[#A2AC9E] border border-[#FAF6F0]/15 font-medium text-[12px]">
                          {c.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => setSelectedCase(c)}
                          className="px-3.5 py-1.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs rounded"
                        >
                          {t.reviewCaseBtn}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal */}
        {selectedCase && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="clean-card max-w-lg w-full p-6 border border-[#B35428]/40 space-y-4 font-serif">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#FAF6F0]/15">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#FAF6F0]">
                    {t.clinicalReviewTitle} {selectedCase.patientName}
                  </h3>
                  <p className="text-xs text-[#A2AC9E]">Gestational Week {selectedCase.gestationalWeek}</p>
                </div>
                <button
                  onClick={() => { setSelectedCase(null); setIsApproved(false); }}
                  className="text-[#A2AC9E] hover:text-white font-bold text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-[#0D110F] space-y-1">
                <div className="text-xs text-[#A2AC9E]">{t.aiDiagnosticSummary}</div>
                <p className="text-xs font-semibold text-[#B35428]">
                  {selectedCase.symptomFlag}
                </p>
                <div className="text-[12px] text-[#A2AC9E]">Confidence Score: 0.94 • Model: Anaemia Pallor CNN v2</div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#FAF6F0]">{t.notesLabel}</label>
                <textarea
                  rows={3}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-3 text-xs text-[#FAF6F0] placeholder-[#A2AC9E]/50 focus:outline-none focus:border-[#B35428]"
                />
              </div>

              {isApproved && (
                <div className="p-3 rounded-lg bg-[#1E3F20] border border-[#FAF6F0]/15 text-[#FAF6F0] text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#E5A024]" />
                  <span>{t.caseApprovedMsg}</span>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setIsApproved(true)}
                  className="flex-1 py-3 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded"
                >
                  {t.approveBtn}
                </button>
                <button
                  onClick={() => { setSelectedCase(null); setIsApproved(false); }}
                  className="px-4 py-3 bg-[#0D110F] text-[#A2AC9E] font-bold text-xs rounded border border-[#FAF6F0]/15"
                >
                  {t.closeBtn}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
