import { create } from 'zustand';
import { LanguageCode, CareTask, SymptomLog, ScanResult, AshaCase } from '../shared/types/index.js';
import { fetchHusbandSummaryApi, fetchAshaCasesApi } from '../shared/lib/apiClient.js';

export type ActiveTab = 'LANDING' | 'MOTHER' | 'HUSBAND' | 'ASHA';

export interface UserProfile {
  id?: string;
  name?: string;
  phone?: string;
  gestationalWeek?: number;
  dueDate?: string;
  language?: LanguageCode;
  incomeCategory?: 'BPL' | 'APL';
  childCount?: number;
  stateLocation?: string;
  husbandName?: string;
  husbandPhone?: string;
  husbandInviteCode?: string;
  husbandConnected?: boolean;
}

interface AppState {
  language: LanguageCode;
  isSosActive: boolean;
  activeTab: ActiveTab;
  
  // Auth & Profile
  userProfile: UserProfile | null;
  isAuthModalOpen: boolean;
  isInviteHusbandModalOpen: boolean;

  symptomLogs: SymptomLog[];
  scans: ScanResult[];
  husbandTasks: CareTask[];
  ashaCases: AshaCase[];
  
  // Actions
  setLanguage: (lang: LanguageCode) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setUserProfile: (profile: UserProfile | null) => void;
  updateUserProfileCriteria: (criteria: Partial<UserProfile>) => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openInviteHusbandModal: () => void;
  closeInviteHusbandModal: () => void;
  
  toggleHusbandTask: (taskId: string) => void;
  addHusbandTask: (title: string, time: string, category: CareTask['category']) => void;
  addSymptomLog: (log: SymptomLog) => void;
  addScanResult: (scan: ScanResult) => void;
  triggerSos: () => void;
  dismissSos: () => void;
  loadBackendData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
  language: 'en',
  isSosActive: false,
  activeTab: 'LANDING',
  
  userProfile: {
    name: 'Priya Sharma',
    phone: '+919876543210',
    gestationalWeek: 24,
    incomeCategory: 'BPL',
    childCount: 1,
    stateLocation: 'Uttar Pradesh',
    husbandConnected: false
  },
  isAuthModalOpen: false,
  isInviteHusbandModalOpen: false,

  symptomLogs: [],
  scans: [],
  husbandTasks: [],
  ashaCases: [],

  setLanguage: (lang) => set({ language: lang }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  setUserProfile: (profile) => set({ userProfile: profile }),
  updateUserProfileCriteria: (criteria) => set((state) => ({
    userProfile: state.userProfile ? { ...state.userProfile, ...criteria } : (criteria as UserProfile)
  })),

  openAuthModal: () => set({ isAuthModalOpen: true }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
  openInviteHusbandModal: () => set({ isInviteHusbandModalOpen: true }),
  closeInviteHusbandModal: () => set({ isInviteHusbandModalOpen: false }),

  toggleHusbandTask: (taskId) => set((state) => ({
    husbandTasks: state.husbandTasks.map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    )
  })),

  addHusbandTask: (title, time, category) => set((state) => ({
    husbandTasks: [
      ...state.husbandTasks,
      {
        id: `task_${Date.now()}`,
        title,
        time: time || '10:00 AM',
        category: category || 'WELLNESS',
        completed: false
      }
    ]
  })),

  addSymptomLog: (log) => set((state) => ({
    symptomLogs: [log, ...state.symptomLogs]
  })),

  addScanResult: (scan) => set((state) => ({
    scans: [scan, ...state.scans]
  })),

  triggerSos: () => set({ isSosActive: true }),
  dismissSos: () => set({ isSosActive: false }),

  loadBackendData: async () => {
    try {
      const summary = await fetchHusbandSummaryApi();
      const cases = await fetchAshaCasesApi();
      if (summary && summary.careTasks) {
        set({ husbandTasks: summary.careTasks });
      }
      if (cases && cases.length > 0) {
        set({ ashaCases: cases });
      }
    } catch (e) {
      console.warn('Backend connection deferred:', e);
    }
  }
}));
