import React, { useState } from 'react';
import { HeartPulse, User, Phone, Calendar, Lock, Globe, X, ArrowRight, Award } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { signupApi, loginApi } from '../../shared/lib/apiClient.js';
import { LanguageCode } from '../../shared/types/index.js';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { setLanguage, setUserProfile } = useAppStore();
  const [mode, setMode] = useState<'SIGNUP' | 'LOGIN'>('SIGNUP');

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [gestationalWeek, setGestationalWeek] = useState(24);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');
  const [incomeCategory, setIncomeCategory] = useState<'BPL' | 'APL'>('BPL');
  const [childCount, setChildCount] = useState<number>(1);
  const [stateLocation, setStateLocation] = useState('Uttar Pradesh');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (mode === 'SIGNUP') {
        const response = await signupApi({
          name: name.trim() || 'Expectant Mother',
          phone: phone.trim(),
          gestationalWeek: Number(gestationalWeek),
          language: selectedLanguage
        });

        setUserProfile({
          id: response.user.id,
          name: response.user.name,
          phone: response.user.phone,
          gestationalWeek: response.user.gestationalWeek,
          language: selectedLanguage,
          incomeCategory,
          childCount: Number(childCount),
          stateLocation,
          husbandConnected: false
        });
        setLanguage(selectedLanguage);
      } else {
        const response = await loginApi({ phone: phone.trim(), password });
        setUserProfile({
          id: response.user.id,
          name: response.user.name || 'Priya Sharma',
          phone: response.user.phone,
          gestationalWeek: response.user.gestationalWeek || 24,
          language: selectedLanguage,
          incomeCategory: 'BPL',
          childCount: 1,
          stateLocation: 'Uttar Pradesh',
          husbandConnected: !!response.user.husbandConnected,
          husbandName: response.user.husbandName,
          husbandPhone: response.user.husbandPhone
        });
      }
      onClose();
    } catch (err) {
      console.error('Auth error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 font-serif">
      <div className="clean-card max-w-lg w-full p-6 sm:p-8 border border-[#FAF6F0]/20 space-y-5 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#A2AC9E] hover:text-white p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1.5">
          <div className="w-10 h-10 rounded-xl bg-[#1E3F20] text-[#FAF6F0] flex items-center justify-center mx-auto border border-[#FAF6F0]/15">
            <HeartPulse className="w-5 h-5 text-[#B35428]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#FAF6F0] tracking-tight">
            {mode === 'SIGNUP' ? 'Expectant Mother Registration' : 'Welcome Back to Matra AI'}
          </h2>
          <p className="text-xs text-[#A2AC9E] leading-relaxed">
            {mode === 'SIGNUP'
              ? 'Enter your details to track health & automatically match eligible Govt Welfare Schemes.'
              : 'Sign in to access your maternal clinical dashboard.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          {mode === 'SIGNUP' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#E5A024]" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-2.5 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E5A024]" />
              <span>Mobile Phone Number</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-2.5 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
            />
          </div>

          {mode === 'SIGNUP' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E5A024]" />
                    <span>Gestational Week</span>
                  </label>
                  <select
                    value={gestationalWeek}
                    onChange={(e) => setGestationalWeek(Number(e.target.value))}
                    className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-2.5 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
                  >
                    {[...Array(40)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Week {i + 1} ({Math.ceil((i + 1) / 4)} Month)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#E5A024]" />
                    <span>Preferred Language</span>
                  </label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value as LanguageCode)}
                    className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-2.5 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिंदी (Hindi)</option>
                    <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  </select>
                </div>
              </div>

              {/* Welfare Scheme Matching Criteria */}
              <div className="p-3 rounded-lg bg-[#0D110F] border border-[#FAF6F0]/15 space-y-2.5">
                <div className="text-[11px] font-bold text-[#E5A024] uppercase flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Scheme Matcher Details (For Direct Cash Benefits):</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="space-y-1">
                    <label className="text-[#A2AC9E] text-[10px] font-bold">Ration Card Category:</label>
                    <select
                      value={incomeCategory}
                      onChange={(e) => setIncomeCategory(e.target.value as any)}
                      className="w-full bg-[#161C19] border border-[#FAF6F0]/15 rounded p-2 text-xs text-[#FAF6F0]"
                    >
                      <option value="BPL">BPL (Below Poverty Line)</option>
                      <option value="APL">APL (Above Poverty Line / General)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#A2AC9E] text-[10px] font-bold">Child Delivery Number:</label>
                    <select
                      value={childCount}
                      onChange={(e) => setChildCount(Number(e.target.value))}
                      className="w-full bg-[#161C19] border border-[#FAF6F0]/15 rounded p-2 text-xs text-[#FAF6F0]"
                    >
                      <option value={1}>1st Child Delivery</option>
                      <option value={2}>2nd Child Delivery</option>
                      <option value={3}>3rd+ Child Delivery</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#E5A024]" />
              <span>Security Password</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-lg p-2.5 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg flex items-center justify-center gap-2 mt-2 transition-transform active:scale-98"
          >
            <span>{isSubmitting ? 'Processing...' : mode === 'SIGNUP' ? 'Create Account & Match Govt Schemes' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>

        {/* Mode Toggle */}
        <div className="text-center pt-2 border-t border-[#FAF6F0]/10">
          {mode === 'SIGNUP' ? (
            <p className="text-xs text-[#A2AC9E]">
              Already registered?{' '}
              <button
                onClick={() => setMode('LOGIN')}
                className="text-[#E5A024] font-bold underline hover:text-white"
              >
                Sign In to Your Account
              </button>
            </p>
          ) : (
            <p className="text-xs text-[#A2AC9E]">
              New expectant mother?{' '}
              <button
                onClick={() => setMode('SIGNUP')}
                className="text-[#E5A024] font-bold underline hover:text-white"
              >
                Create New Mother Account
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
