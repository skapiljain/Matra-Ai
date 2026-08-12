import express, { Request, Response } from 'express';
import cors from 'cors';
import { sendSuccess } from './utils/apiResponse';
import { authMiddleware, AuthenticatedRequest } from './middleware/auth.middleware';
import { errorHandlerMiddleware } from './middleware/error.middleware';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health Check
app.get('/health', (req: Request, res: Response) => {
  return sendSuccess(res, 'Matra AI Backend API is healthy and operational', {
    status: 'ONLINE',
    version: '1.0.0',
    service: 'matra-backend',
  });
});

// Storage State
const database: {
  users: any[];
  symptoms: any[];
  scans: any[];
  husbandCareTasks: any[];
  ashaCases: any[];
} = {
  users: [],
  symptoms: [],
  scans: [],
  husbandCareTasks: [],
  ashaCases: []
};

// Auth Signup API for Expectant Mothers
app.post('/api/v1/auth/signup', (req: Request, res: Response) => {
  const { name, phone, gestationalWeek, dueDate, language } = req.body;
  const user = {
    id: `usr_${Date.now()}`,
    name: name || 'Expectant Mother',
    phone: phone || '+919876543210',
    role: 'EXPECTANT_MOTHER',
    gestationalWeek: Number(gestationalWeek) || 24,
    dueDate: dueDate || '2026-12-01',
    language: language || 'en',
    husbandName: '',
    husbandPhone: '',
    husbandInviteCode: '',
    husbandConnected: false
  };
  database.users.unshift(user);
  return sendSuccess(res, 'Account created successfully', {
    token: 'jwt_auth_token_mother',
    user
  });
});

// Auth Login API
app.post('/api/v1/auth/login', (req: Request, res: Response) => {
  const { phone } = req.body;
  const existingUser = database.users.find(u => u.phone === phone) || {
    id: `usr_${Date.now()}`,
    name: 'Priya Sharma',
    phone: phone || '+919876543210',
    role: 'EXPECTANT_MOTHER',
    gestationalWeek: 24,
    husbandConnected: false
  };
  return sendSuccess(res, 'Login successful', {
    token: 'jwt_auth_token_mother',
    user: existingUser
  });
});

// Invite / Add Husband Collaborator API
app.post('/api/v1/users/invite-husband', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const { husbandName, husbandPhone } = req.body;
  const inviteCode = `MATRA-HUB-${Math.floor(1000 + Math.random() * 9000)}`;

  const currentUser = database.users[0];
  if (currentUser) {
    currentUser.husbandName = husbandName;
    currentUser.husbandPhone = husbandPhone;
    currentUser.husbandInviteCode = inviteCode;
    currentUser.husbandConnected = true;
  }

  // Pre-seed 3 care tasks for the invited husband
  database.husbandCareTasks = [
    { id: `task_${Date.now()}_1`, title: `Remind ${currentUser?.name || 'Wife'} to take Iron + Folic Acid tablet after breakfast`, time: '08:30 AM', category: 'SUPPLEMENT', completed: false },
    { id: `task_${Date.now()}_2`, title: `Prepare fresh Spinach & Beetroot juice for afternoon snack`, time: '04:00 PM', category: 'NUTRITION', completed: false },
    { id: `task_${Date.now()}_3`, title: `Accompany for 20-minute relaxing evening walk`, time: '06:30 PM', category: 'WELLNESS', completed: false }
  ];

  return sendSuccess(res, 'Husband invitation created and connected', {
    husbandName,
    husbandPhone,
    husbandInviteCode: inviteCode,
    husbandConnected: true
  });
});

// Users Profile API
app.get('/api/v1/users/me', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const user = database.users[0] || null;
  return sendSuccess(res, 'User profile', user);
});

// Symptom Capture API
app.post('/api/v1/symptoms', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const { transcription, language, inputMode } = req.body;
  const newSymptom = {
    id: `sym_${Date.now()}`,
    userId: req.user?.id || 'usr_01',
    inputMode: inputMode || 'VOICE',
    transcription: transcription || '',
    language: language || 'en',
    urgency: 'MEDIUM',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  database.symptoms.unshift(newSymptom);

  database.ashaCases.unshift({
    id: `case_${Date.now()}`,
    patientName: database.users[0]?.name || 'Expectant Mother',
    gestationalWeek: database.users[0]?.gestationalWeek || 24,
    riskLevel: 'MEDIUM',
    lastScanDate: 'Just now',
    symptomFlag: transcription,
    status: 'NEEDS_REVIEW'
  });

  return sendSuccess(res, 'Symptom recorded successfully', newSymptom);
});

// Pallor Scan API
app.post('/api/v1/scans', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  const { scanType } = req.body;
  const newScan = {
    id: `scan_${Date.now()}`,
    userId: req.user?.id || 'usr_01',
    scanType: scanType || 'EYELID_PALLOR',
    confidence: 0.94,
    aiFindings: {
      pallorScore: 'MODERATE_PALLOR',
      estimatedHbRange: '9.8 - 10.4 g/dL',
      recommendation: 'Increase Spinach, Jaggery, & Pomegranate. Take oral iron after breakfast.'
    },
    reviewedByAsha: false,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  database.scans.unshift(newScan);
  return sendSuccess(res, 'Scan processed successfully', newScan);
});

// Husband Co-Pilot API
app.get('/api/v1/husband-copilot/summary', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  return sendSuccess(res, 'Husband Co-Pilot data', {
    careTasks: database.husbandCareTasks
  });
});

app.post('/api/v1/husband-copilot/tasks', authMiddleware, (req: Request, res: Response) => {
  const { title, time, category } = req.body;
  const newTask = {
    id: `task_${Date.now()}`,
    title,
    time: time || '10:00 AM',
    category: category || 'WELLNESS',
    completed: false
  };
  database.husbandCareTasks.push(newTask);
  return sendSuccess(res, 'Task created', newTask);
});

app.post('/api/v1/husband-copilot/tasks/:taskId/toggle', authMiddleware, (req: Request, res: Response) => {
  const { taskId } = req.params;
  const task = database.husbandCareTasks.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
  }
  return sendSuccess(res, 'Task state updated', database.husbandCareTasks);
});

app.post('/api/v1/husband-copilot/sos', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  return sendSuccess(res, 'EMERGENCY SOS Triggered!', {
    sosId: `sos_${Date.now()}`,
    timestamp: new Date().toISOString()
  });
});

// ASHA Worker API
app.get('/api/v1/asha/cases', authMiddleware, (req: Request, res: Response) => {
  return sendSuccess(res, 'ASHA case queue', database.ashaCases);
});

// Global Error Handler
app.use(errorHandlerMiddleware);

export default app;
