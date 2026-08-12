const API_BASE_URL = 'http://localhost:5000/api/v1';

export async function loginApi(credentials: { phone: string; password?: string }) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('Backend login fallback:', error);
    return {
      token: 'jwt_demo_token',
      user: {
        id: `usr_${Date.now()}`,
        name: 'Priya Sharma',
        phone: credentials.phone,
        gestationalWeek: 24,
        husbandConnected: false
      }
    };
  }
}

export async function signupApi(motherData: {
  name: string;
  phone: string;
  gestationalWeek: number;
  dueDate?: string;
  language: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(motherData),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('Backend signup fallback:', error);
    return {
      token: 'jwt_demo_token',
      user: {
        id: `usr_${Date.now()}`,
        name: motherData.name,
        phone: motherData.phone,
        gestationalWeek: motherData.gestationalWeek,
        language: motherData.language,
        husbandConnected: false
      }
    };
  }
}

export async function inviteHusbandApi(inviteData: {
  husbandName: string;
  husbandPhone: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/users/invite-husband`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inviteData),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('Backend invite husband fallback:', error);
    return {
      husbandName: inviteData.husbandName,
      husbandPhone: inviteData.husbandPhone,
      husbandInviteCode: `MATRA-HUB-${Math.floor(1000 + Math.random() * 9000)}`,
      husbandConnected: true
    };
  }
}

export async function submitSymptomApi(payload: {
  transcription: string;
  language: string;
  inputMode: 'VOICE' | 'TEXT';
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/symptoms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('Backend symptom fallback:', error);
    return null;
  }
}

export async function submitScanApi(payload: { scanType: string }) {
  try {
    const res = await fetch(`${API_BASE_URL}/scans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('Backend scan fallback:', error);
    return null;
  }
}

export async function fetchHusbandSummaryApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/husband-copilot/summary`);
    const data = await res.json();
    return data.data;
  } catch (error) {
    return null;
  }
}

export async function fetchAshaCasesApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/asha/cases`);
    const data = await res.json();
    return data.data;
  } catch (error) {
    return [];
  }
}
