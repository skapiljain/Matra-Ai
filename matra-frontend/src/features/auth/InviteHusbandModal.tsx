import React, { useState } from 'react';
import { UserPlus, Phone, User, CheckCircle, Copy, Share2, X, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { inviteHusbandApi } from '../../shared/lib/apiClient.js';

interface InviteHusbandModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteHusbandModal: React.FC<InviteHusbandModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, setUserProfile } = useAppStore();

  const [husbandName, setHusbandName] = useState(userProfile?.husbandName || '');
  const [husbandPhone, setHusbandPhone] = useState(userProfile?.husbandPhone || '');
  const [inviteResult, setInviteResult] = useState<{
    code: string;
    connected: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await inviteHusbandApi({
        husbandName: husbandName.trim() || 'Rajesh Sharma',
        husbandPhone: husbandPhone.trim() || '+91 98765 43211'
      });

      setInviteResult({
        code: response.husbandInviteCode,
        connected: true
      });

      setUserProfile({
        ...userProfile,
        husbandName: response.husbandName,
        husbandPhone: response.husbandPhone,
        husbandInviteCode: response.husbandInviteCode,
        husbandConnected: true
      });
    } catch (err) {
      console.error('Invite error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (inviteResult?.code) {
      navigator.clipboard.writeText(inviteResult.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 font-serif">
      <div className="clean-card max-w-md w-full p-8 border border-[#FAF6F0]/20 space-y-6 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A2AC9E] hover:text-white p-1 rounded-lg"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#1E3F20] text-[#FAF6F0] flex items-center justify-center mx-auto border border-[#FAF6F0]/15">
            <UserPlus className="w-6 h-6 text-[#E5A024]" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#FAF6F0] tracking-tight">
            Invite Husband Co-Pilot
          </h2>
          <p className="text-xs sm:text-sm text-[#A2AC9E] leading-relaxed">
            Link your husband or partner to sync daily nutrition tasks, vitals scorecard, & 1-tap SOS emergency dispatch.
          </p>
        </div>

        {inviteResult ? (
          /* Success Screen */
          <div className="space-y-5 text-center">
            <div className="p-4 rounded-xl bg-[#1E3F20] border border-[#FAF6F0]/15 text-[#FAF6F0] space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#E5A024]">
                <CheckCircle className="w-5 h-5" />
                <span>Partner Connection Created!</span>
              </div>
              <p className="text-xs text-[#FAF6F0]">
                {husbandName} ({husbandPhone}) has been added as your pregnancy co-pilot.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0D110F] border border-[#FAF6F0]/15 space-y-2 text-left">
              <div className="text-xs text-[#A2AC9E]">Partner Access Code:</div>
              <div className="flex items-center justify-between bg-[#161C19] p-3 rounded-lg border border-[#FAF6F0]/15">
                <span className="font-mono text-base font-extrabold text-[#E5A024]">{inviteResult.code}</span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 bg-[#1E3F20] text-[#FAF6F0] text-xs font-bold rounded flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-[#B35428] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow"
            >
              Done & Return to Dashboard
            </button>
          </div>
        ) : (
          /* Invite Form */
          <form onSubmit={handleInvite} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-2">
                <User className="w-4 h-4 text-[#E5A024]" />
                <span>Husband / Partner Name</span>
              </label>
              <input
                type="text"
                required
                value={husbandName}
                onChange={(e) => setHusbandName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-xl p-3 text-sm text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#FAF6F0] flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E5A024]" />
                <span>Husband Mobile Number</span>
              </label>
              <input
                type="tel"
                required
                value={husbandPhone}
                onChange={(e) => setHusbandPhone(e.target.value)}
                placeholder="+91 98765 43211"
                className="w-full bg-[#0D110F] border border-[#FAF6F0]/15 rounded-xl p-3 text-sm text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow flex items-center justify-center gap-2 mt-2"
            >
              <Share2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Generating Invite...' : 'Generate & Link Partner Code'}</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
