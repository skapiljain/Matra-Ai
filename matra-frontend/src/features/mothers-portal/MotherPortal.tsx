import React, { useState } from 'react';
import { Mic, Eye, FileText, Sparkles, CheckCircle, AlertCircle, RefreshCw, Volume2, HeartPulse, PlusCircle } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';
import { submitSymptomApi, submitScanApi } from '../../shared/lib/apiClient.js';
import { SchemeMatcherCard } from './SchemeMatcherCard.js';

export const MotherPortal: React.FC = () => {
  const { language, symptomLogs, scans, addSymptomLog, addScanResult, userProfile } = useAppStore();
  const t = translations[language];

  // Custom inputs
  const [customSymptomInput, setCustomSymptomInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'hi' | 'kn' | 'en'>(language);

  // Scanner state
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const sampleTranscriptions = {
    hi: "मुझे कल रात से थोड़ा चक्कर आ रहा है और हाथ-पैरों में सूजन लग रही है।",
    kn: "ನನಗೆ ನಿನ್ನೆಯಿಂದ ತಲೆತಿರುಗುವಿಕೆ ಮತ್ತು ಆಯಾಸ ಅನಿಸುತ್ತಿದೆ.",
    en: "I feel slight headache and dizziness since yesterday morning."
  };

  const handleStartRecording = async () => {
    setIsRecording(true);
    setTimeout(async () => {
      setIsRecording(false);
      const text = sampleTranscriptions[selectedLanguage];
      
      const apiResult = await submitSymptomApi({
        transcription: text,
        language: selectedLanguage,
        inputMode: 'VOICE'
      });

      addSymptomLog(apiResult || {
        id: `sym_${Date.now()}`,
        userId: 'usr_mother_01',
        inputMode: 'VOICE',
        transcription: text,
        language: selectedLanguage,
        urgency: 'MEDIUM',
        flaggedSymptoms: ['Mild Dizziness', 'Fatigue'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 2500);
  };

  const handleCustomSymptomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSymptomInput.trim()) return;

    const text = customSymptomInput.trim();
    setCustomSymptomInput('');

    const apiResult = await submitSymptomApi({
      transcription: text,
      language: selectedLanguage,
      inputMode: 'TEXT'
    });

    addSymptomLog(apiResult || {
      id: `sym_${Date.now()}`,
      userId: 'usr_mother_01',
      inputMode: 'TEXT',
      transcription: text,
      language: selectedLanguage,
      urgency: 'MEDIUM',
      flaggedSymptoms: ['User Reported Symptom'],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const handleSimulateScan = async () => {
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(async () => {
      setIsScanning(false);
      setScanComplete(true);

      const apiResult = await submitScanApi({
        scanType: 'EYELID_PALLOR'
      });

      addScanResult(apiResult || {
        id: `scan_${Date.now()}`,
        userId: 'usr_mother_01',
        scanType: 'EYELID_PALLOR',
        confidence: 0.94,
        aiFindings: {
          pallorScore: 'MODERATE_PALLOR',
          estimatedHbRange: '9.8 - 10.4 g/dL',
          recommendation: 'Increase Spinach, Jaggery, & Pomegranate. Take 100mg oral iron after breakfast.'
        },
        reviewedByAsha: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 3000);
  };

  const latestScan = scans.length > 0 ? scans[0] : null;

  return (
    <div className="py-12 bg-[#0D110F] min-h-screen font-serif text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-2xl bg-[#161C19] border border-[#FAF6F0]/15 shadow-lg">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#E5A024] uppercase tracking-wider">
              <HeartPulse className="w-4 h-4 text-[#B35428]" />
              <span>{t.tryMotherPortal}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#FAF6F0] tracking-tight">
              Welcome, {userProfile?.name || 'Priya Sharma'}
            </h1>
            <p className="text-xs sm:text-sm text-[#A2AC9E] leading-relaxed">
              Gestational Week {userProfile?.gestationalWeek || 24} • Due Date: Dec 1, 2026
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-3 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15 text-right">
              <div className="text-xs text-[#A2AC9E] font-bold uppercase">{t.anaemiaRiskScore}</div>
              <div className="text-sm font-bold text-[#B35428] mt-0.5">
                {latestScan ? latestScan.aiFindings.pallorScore : 'Pending Scan'}
              </div>
            </div>
            <div className="px-4 py-3 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15 text-right">
              <div className="text-xs text-[#A2AC9E] font-bold uppercase">{t.bloodPressure}</div>
              <div className="text-sm font-bold text-[#E5A024] mt-0.5">118 / 76 mmHg</div>
            </div>
          </div>
        </div>

        {/* 2-Column Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Tools */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Voice / Text Logger */}
            <div className="clean-card p-6 sm:p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#B35428]/20 text-[#B35428] flex items-center justify-center font-bold">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#FAF6F0] text-base sm:text-lg">{t.voiceLoggerTitle}</h3>
                    <p className="text-xs text-[#A2AC9E]">{t.speakPreferredLang}</p>
                  </div>
                </div>

                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value as any)}
                  className="bg-[#0D110F] border border-[#FAF6F0]/15 text-xs text-[#E5A024] rounded-lg px-2.5 py-1.5 font-bold"
                >
                  <option value="hi">हिंदी (Hindi)</option>
                  <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div className="text-center py-6 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15 space-y-4">
                <button
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  className={`w-18 h-18 rounded-full mx-auto flex items-center justify-center transition-all ${
                    isRecording
                      ? 'bg-[#B35428] text-white pulsing-record scale-105'
                      : 'bg-[#B35428] hover:bg-[#a04820] text-white shadow-lg'
                  }`}
                >
                  <Mic className={`w-7 h-7 ${isRecording ? 'animate-bounce' : ''}`} />
                </button>
                
                <p className="text-xs text-[#A2AC9E] font-medium px-4 leading-relaxed">
                  {isRecording ? t.listeningVoice : t.voicePrompt}
                </p>

                {/* Text Input Fallback */}
                <form onSubmit={handleCustomSymptomSubmit} className="px-4 space-y-2 pt-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customSymptomInput}
                      onChange={(e) => setCustomSymptomInput(e.target.value)}
                      placeholder="Or type your health symptom here..."
                      className="flex-1 bg-[#161C19] border border-[#FAF6F0]/15 rounded-lg px-3 py-2 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
                    />
                    <button type="submit" className="px-3 py-2 bg-[#1E3F20] text-[#FAF6F0] text-xs font-bold rounded-lg border border-[#FAF6F0]/15 flex items-center gap-1">
                      <PlusCircle className="w-3.5 h-3.5 text-[#E5A024]" />
                      <span>Log</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Recorded Symptoms List */}
              {symptomLogs.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#FAF6F0]/15">
                  <h4 className="text-xs font-bold text-[#A2AC9E] uppercase tracking-wider">Recorded Symptoms ({symptomLogs.length})</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {symptomLogs.map((log) => (
                      <div key={log.id} className="p-3 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/15 text-xs space-y-1">
                        <div className="flex justify-between text-[#E5A024] font-bold">
                          <span>{log.inputMode === 'VOICE' ? '🎙️ Voice' : '📝 Text'}</span>
                          <span>{log.timestamp}</span>
                        </div>
                        <p className="text-[#FAF6F0] leading-relaxed">{log.transcription}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Eye Pallor Camera Scanner */}
            <div className="clean-card p-6 sm:p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E3F20] text-[#E5A024] flex items-center justify-center font-bold">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#FAF6F0] text-base sm:text-lg">{t.scannerTitle}</h3>
                  <p className="text-xs text-[#A2AC9E]">{t.nonInvasiveScreening}</p>
                </div>
              </div>

              <div className="relative aspect-video rounded-xl bg-[#0D110F] border-2 border-dashed border-[#1E3F20] overflow-hidden flex flex-col items-center justify-center p-4">
                {isScanning ? (
                  <div className="text-center space-y-2">
                    <RefreshCw className="w-8 h-8 text-[#E5A024] animate-spin mx-auto" />
                    <p className="text-xs text-[#E5A024] font-bold">{t.scanningProgress}</p>
                  </div>
                ) : scanComplete ? (
                  <div className="text-center space-y-2">
                    <CheckCircle className="w-8 h-8 text-[#E5A024] mx-auto" />
                    <div className="text-xs font-bold text-[#FAF6F0]">{t.scanCompleteMsg}</div>
                    <div className="text-xs text-[#B35428] bg-[#B35428]/15 px-3 py-1 rounded border border-[#B35428]/30 inline-block font-semibold">
                      Moderate Pallor Detected (Hb ~10.2 g/dL)
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 rounded-full border-2 border-[#E5A024]/60 border-t-transparent animate-spin mx-auto pointer-events-none" />
                    <p className="text-xs text-[#A2AC9E] px-4 leading-relaxed">{t.scanPrompt}</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleSimulateScan}
                disabled={isScanning}
                className="w-full py-3 bg-[#1E3F20] hover:bg-[#28502a] text-[#FAF6F0] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#FAF6F0]/15 shadow transition-transform active:scale-98"
              >
                {isScanning ? "Scanning Eyelid..." : t.simScanBtn}
              </button>
            </div>

          </div>

          {/* Right Dynamic Health Report & Government Scheme Matcher */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Health Assessment */}
            <div className="clean-card p-6 sm:p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#FAF6F0]/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E5A024]/20 text-[#E5A024] flex items-center justify-center font-bold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#FAF6F0]">{t.aiMatrixTitle}</h3>
                    <p className="text-xs text-[#A2AC9E]">{t.generatedFor}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded bg-[#0D110F] border border-[#FAF6F0]/15 text-xs font-bold text-[#A2AC9E]">
                  {t.updatedToday}
                </span>
              </div>

              {/* Dynamic Assessment State */}
              {symptomLogs.length === 0 && scans.length === 0 ? (
                <div className="p-6 text-center bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15 space-y-2">
                  <AlertCircle className="w-7 h-7 text-[#E5A024] mx-auto" />
                  <h4 className="text-sm font-bold text-[#FAF6F0]">No Symptoms or Pallor Scans Logged Yet</h4>
                  <p className="text-xs text-[#A2AC9E] max-w-md mx-auto leading-relaxed">
                    Use the Voice Symptom Logger or Eye Pallor Camera Scanner on the left to record your health status!
                  </p>
                </div>
              ) : (
                <>
                  <div className="p-4 rounded-xl bg-[#B35428]/15 border border-[#B35428]/30 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#B35428] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#B35428]">Live Clinical Diagnostic Notice</h4>
                      <p className="text-xs text-[#FAF6F0] mt-1 leading-relaxed">
                        Based on your recent inputs: Moderate haemoglobin deficit detected (~10.2 g/dL). Oral iron supplementation & iron-rich regional foods recommended.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-[#FAF6F0] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#E5A024]" />
                      {t.dailyNutrientMatrix}
                    </h4>
                    <div className="overflow-x-auto rounded-xl border border-[#FAF6F0]/15">
                      <table className="w-full text-left text-xs text-[#FAF6F0]">
                        <thead className="bg-[#0D110F] text-[#A2AC9E] font-semibold border-b border-[#FAF6F0]/15 uppercase tracking-wider">
                          <tr>
                            <th className="p-3">{t.nutrient}</th>
                            <th className="p-3">{t.dailyReq}</th>
                            <th className="p-3">{t.currentIntake}</th>
                            <th className="p-3">{t.status}</th>
                            <th className="p-3">{t.recommendedSources}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#FAF6F0]/15 bg-[#161C19]">
                          <tr>
                            <td className="p-3 font-bold text-[#FAF6F0]">Iron</td>
                            <td className="p-3">35 mg</td>
                            <td className="p-3">22 mg</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-[#B35428]/20 text-[#B35428] font-bold border border-[#B35428]/30">DEFICIT</span>
                            </td>
                            <td className="p-3">Spinach, Jaggery, Lentils</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#FAF6F0]">Folic Acid</td>
                            <td className="p-3">500 mcg</td>
                            <td className="p-3">480 mcg</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-[#1E3F20] text-[#FAF6F0] font-bold border border-[#FAF6F0]/15">OPTIMAL</span>
                            </td>
                            <td className="p-3">Green Veg, Oranges</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-bold text-[#FAF6F0]">Calcium</td>
                            <td className="p-3">1200 mg</td>
                            <td className="p-3">950 mg</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded bg-[#E5A024]/20 text-[#E5A024] font-bold border border-[#E5A024]/30">SLIGHT DEFICIT</span>
                            </td>
                            <td className="p-3">Milk, Curd, Ragi</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Government Maternal Welfare Scheme Matcher */}
            <SchemeMatcherCard />

          </div>

        </div>

      </div>
    </div>
  );
};
