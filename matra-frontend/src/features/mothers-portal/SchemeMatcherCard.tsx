import React, { useState } from 'react';
import { Award, CheckCircle, FileCheck, ExternalLink, Filter, Info, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { MATERNAL_SCHEMES, getEligibleSchemes, MaternalScheme } from '../../shared/lib/schemes.js';

export const SchemeMatcherCard: React.FC = () => {
  const { language, userProfile, updateUserProfileCriteria } = useAppStore();

  const incomeCategory = userProfile?.incomeCategory || 'BPL';
  const childCount = userProfile?.childCount || 1;
  const gestationalWeek = userProfile?.gestationalWeek || 24;

  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>('pmmvy');

  const eligibleSchemes = getEligibleSchemes({
    gestationalWeek,
    incomeCategory,
    childCount
  });

  const toggleExpand = (id: string) => {
    setExpandedSchemeId(expandedSchemeId === id ? null : id);
  };

  return (
    <div className="clean-card p-6 sm:p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-6 font-serif">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#FAF6F0]/15">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E5A024]/20 text-[#E5A024] flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-[#FAF6F0]">
              Eligible Government Maternal Welfare Schemes
            </h3>
            <p className="text-xs text-[#A2AC9E]">
              Matched based on your profile criteria (Week {gestationalWeek}, {incomeCategory} Category, Child #{childCount})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/15 text-xs font-bold text-[#E5A024] whitespace-nowrap">
          <ShieldCheck className="w-4 h-4 text-[#E5A024]" />
          <span>{eligibleSchemes.length} Active Schemes Matched</span>
        </div>
      </div>

      {/* Dynamic Filter Controls */}
      <div className="p-4 rounded-xl bg-[#0D110F] border border-[#FAF6F0]/15 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#FAF6F0] uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5 text-[#E5A024]" />
          <span>Adjust Your Profile Criteria to Match Required Schemes:</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          
          <div className="space-y-1">
            <label className="text-[#A2AC9E] text-[11px] font-bold">Income Category:</label>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => updateUserProfileCriteria({ incomeCategory: 'BPL' })}
                className={`flex-1 py-1.5 rounded font-bold transition-all ${
                  incomeCategory === 'BPL'
                    ? 'bg-[#B35428] text-white shadow-sm'
                    : 'bg-[#161C19] text-[#A2AC9E] hover:text-white'
                }`}
              >
                BPL (Low Income)
              </button>
              <button
                type="button"
                onClick={() => updateUserProfileCriteria({ incomeCategory: 'APL' })}
                className={`flex-1 py-1.5 rounded font-bold transition-all ${
                  incomeCategory === 'APL'
                    ? 'bg-[#B35428] text-white shadow-sm'
                    : 'bg-[#161C19] text-[#A2AC9E] hover:text-white'
                }`}
              >
                APL (General)
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[#A2AC9E] text-[11px] font-bold">Pregnancy Delivery #:</label>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => updateUserProfileCriteria({ childCount: 1 })}
                className={`flex-1 py-1.5 rounded font-bold transition-all ${
                  childCount === 1
                    ? 'bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15'
                    : 'bg-[#161C19] text-[#A2AC9E] hover:text-white'
                }`}
              >
                1st Child
              </button>
              <button
                type="button"
                onClick={() => updateUserProfileCriteria({ childCount: 2 })}
                className={`flex-1 py-1.5 rounded font-bold transition-all ${
                  childCount === 2
                    ? 'bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15'
                    : 'bg-[#161C19] text-[#A2AC9E] hover:text-white'
                }`}
              >
                2nd Child
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[#A2AC9E] text-[11px] font-bold">Gestational Week:</label>
            <div className="p-1.5 bg-[#161C19] rounded border border-[#FAF6F0]/15 text-center font-bold text-[#E5A024]">
              Week {gestationalWeek} (Month {Math.ceil(gestationalWeek / 4)})
            </div>
          </div>

        </div>
      </div>

      {/* Scheme Cards */}
      <div className="space-y-4">
        {eligibleSchemes.map((scheme) => {
          const isExpanded = expandedSchemeId === scheme.id;
          const shortDescText = scheme.shortDesc[language] || scheme.shortDesc.en;
          const explanationText = scheme.explanation[language] || scheme.explanation.en;
          const eligibilityText = scheme.eligibilityCriteria[language] || scheme.eligibilityCriteria.en;
          const stepsList = scheme.applicationSteps[language] || scheme.applicationSteps.en;

          return (
            <div
              key={scheme.id}
              className={`rounded-xl border transition-all ${
                isExpanded
                  ? 'bg-[#161C19] border-[#E5A024]/40 shadow-lg'
                  : 'bg-[#0D110F] border-[#FAF6F0]/15 hover:border-[#E5A024]/30'
              }`}
            >
              
              {/* Card Summary Header */}
              <div
                onClick={() => toggleExpand(scheme.id)}
                className="p-5 cursor-pointer flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#1E3F20] text-[#FAF6F0] font-bold text-[10px] uppercase border border-[#FAF6F0]/15">
                      {scheme.code}
                    </span>
                    <span className="text-xs font-bold text-[#E5A024]">{scheme.benefitAmount}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#FAF6F0]">{scheme.name}</h4>
                  <p className="text-xs text-[#A2AC9E] leading-relaxed">{shortDescText}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button className="p-1.5 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/15 text-[#E5A024]">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Detailed Breakdown */}
              {isExpanded && (
                <div className="p-5 pt-0 border-t border-[#FAF6F0]/10 space-y-4">
                  
                  {/* Detailed Explanation */}
                  <div className="p-3.5 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/10 space-y-1">
                    <div className="text-xs font-bold text-[#E5A024] flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5" />
                      <span>Scheme Overview & Explanation:</span>
                    </div>
                    <p className="text-xs text-[#FAF6F0] leading-relaxed">{explanationText}</p>
                  </div>

                  {/* Eligibility & Benefits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    
                    <div className="p-3.5 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/10 space-y-1">
                      <span className="font-bold text-[#B35428] block">Eligibility Requirements:</span>
                      <p className="text-[#A2AC9E] leading-relaxed">{eligibilityText}</p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/10 space-y-1">
                      <span className="font-bold text-[#E5A024] block">Required Documents Checklist:</span>
                      <ul className="space-y-1 text-[#FAF6F0] list-disc list-inside">
                        {scheme.requiredDocuments.map((doc, idx) => (
                          <li key={idx}>{doc}</li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Step-by-Step Instructions */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-[#1E3F20]" />
                      <span>How to Apply (Step-by-Step Guide):</span>
                    </span>
                    <ol className="space-y-1.5 text-xs text-[#A2AC9E] list-decimal list-inside pl-1">
                      {stepsList.map((step, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          <span className="text-[#FAF6F0]">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Official Portal Link */}
                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href={scheme.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] text-xs font-bold rounded-lg border border-[#FAF6F0]/15 inline-flex items-center gap-2 shadow"
                    >
                      <span>Apply on Official Portal ({scheme.officialLink.replace('https://', '')})</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#E5A024]" />
                    </a>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
