import React, { useState } from 'react';
import { User, CheckSquare, Square, Heart, Baby, AlertTriangle, ShieldCheck, Phone, CheckCircle2, Plus } from 'lucide-react';
import { useAppStore } from '../../store/appStore.js';
import { translations } from '../../i18n/translations.js';

export const HusbandDashboard: React.FC = () => {
  const { language, husbandTasks, toggleHusbandTask, addHusbandTask, triggerSos } = useAppStore();
  const t = translations[language];

  // Custom task form state
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00 AM');
  const [newCategory, setNewCategory] = useState<'SUPPLEMENT' | 'NUTRITION' | 'WELLNESS' | 'CHECKUP'>('SUPPLEMENT');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addHusbandTask(newTitle.trim(), newTime, newCategory);
    setNewTitle('');
    setIsAddingTask(false);
  };

  return (
    <div className="py-16 lg:py-24 bg-[#0D110F] min-h-screen font-serif text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 lg:p-10 rounded-2xl bg-[#161C19] border border-[#FAF6F0]/15 shadow-lg">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-[#1E3F20] text-[#FAF6F0] border border-[#FAF6F0]/15 flex items-center justify-center font-extrabold text-2xl">
              <User className="w-7 h-7 text-[#E5A024]" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5A024] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.tryHusbandPortal}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#FAF6F0] tracking-tight">{t.husbandWelcome}</h1>
              <p className="text-sm text-[#A2AC9E] leading-relaxed">{t.copilotSubtext}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={triggerSos}
              className="px-5 py-3.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2.5 transition-transform active:scale-95"
            >
              <AlertTriangle className="w-5 h-5 text-[#E5A024]" />
              <span>{t.callSosBtn}</span>
            </button>
          </div>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Week 24 Card */}
            <div className="clean-card p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E5A024] uppercase tracking-wider">
                  <Baby className="w-4 h-4" />
                  <span>{t.week24Badge}</span>
                </div>
                <span className="px-3 py-1 bg-[#1E3F20] text-[#FAF6F0] text-xs font-bold rounded-lg border border-[#FAF6F0]/15">
                  {t.month6}
                </span>
              </div>

              <div className="p-6 rounded-xl bg-[#0D110F] border border-[#FAF6F0]/15 text-center space-y-2">
                <div className="text-5xl">🍆</div>
                <div className="text-xl font-extrabold text-[#FAF6F0] font-heading">
                  {t.eggplantSize}
                </div>
                <p className="text-xs sm:text-sm text-[#A2AC9E]">
                  {t.eggplantDimensions}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#A2AC9E] uppercase tracking-wider">{t.whatsHappening}</h4>
                <ul className="text-xs sm:text-sm text-[#FAF6F0] space-y-2.5 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#E5A024] shrink-0 mt-0.5" />
                    <span>{t.milestone1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#E5A024] shrink-0 mt-0.5" />
                    <span>{t.milestone2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#E5A024] shrink-0 mt-0.5" />
                    <span>{t.milestone3}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Scorecard */}
            <div className="clean-card p-8 rounded-2xl border border-[#FAF6F0]/15 space-y-6">
              <h3 className="font-bold text-[#FAF6F0] text-sm flex items-center gap-2 uppercase tracking-wider">
                <Heart className="w-4 h-4 text-[#B35428]" />
                {t.scorecardTitle}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15">
                  <div className="text-xs text-[#A2AC9E]">{t.haemoglobinStatus}</div>
                  <div className="text-base font-extrabold text-[#B35428] mt-1">10.2 g/dL</div>
                  <div className="text-xs text-[#A2AC9E]">Moderate Pallor</div>
                </div>

                <div className="p-4 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15">
                  <div className="text-xs text-[#A2AC9E]">{t.bloodPressure}</div>
                  <div className="text-base font-extrabold text-[#E5A024] mt-1">118 / 76 mmHg</div>
                  <div className="text-xs text-[#A2AC9E]">Normal Range</div>
                </div>

                <div className="p-4 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15">
                  <div className="text-xs text-[#A2AC9E]">{t.weightGain}</div>
                  <div className="text-base font-extrabold text-[#FAF6F0] mt-1">+6.5 kg</div>
                  <div className="text-xs text-[#A2AC9E]">Healthy Curve</div>
                </div>

                <div className="p-4 bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15">
                  <div className="text-xs text-[#A2AC9E]">{t.assignedAshaWorker}</div>
                  <div className="text-base font-extrabold text-[#FAF6F0] mt-1">Sunita Devi</div>
                  <div className="text-xs text-[#A2AC9E]">+91 98123 45678</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Tasks Column */}
          <div className="lg:col-span-7 space-y-10">
            
            <div className="clean-card p-8 lg:p-10 rounded-2xl border border-[#FAF6F0]/15 space-y-8">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#FAF6F0]/15">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#FAF6F0]">{t.husbandChecklistTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#A2AC9E] mt-1">{t.husbandChecklistSubtext}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 rounded-lg bg-[#1E3F20] border border-[#FAF6F0]/15 text-[#FAF6F0] text-xs font-bold">
                    {husbandTasks.filter(t => t.completed).length} / {husbandTasks.length} {t.taskCompleted}
                  </span>
                  <button
                    onClick={() => setIsAddingTask(!isAddingTask)}
                    className="p-2 rounded-lg bg-[#B35428] hover:bg-[#a04820] text-white transition-transform active:scale-95 shadow"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Add Custom Task Form */}
              {isAddingTask && (
                <form onSubmit={handleAddTask} className="p-5 rounded-xl bg-[#0D110F] border border-[#FAF6F0]/15 space-y-4">
                  <div className="text-xs font-bold text-[#FAF6F0]">Add Custom Daily Care Task</div>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Enter task description (e.g. Bring fresh iron-rich juice)..."
                    className="w-full bg-[#161C19] border border-[#FAF6F0]/15 rounded-lg p-3 text-xs text-[#FAF6F0] focus:outline-none focus:border-[#E5A024]"
                  />
                  <div className="flex flex-wrap gap-3">
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="bg-[#161C19] border border-[#FAF6F0]/15 text-xs text-[#FAF6F0] rounded-lg p-2.5 font-bold"
                    >
                      <option value="SUPPLEMENT">SUPPLEMENT</option>
                      <option value="NUTRITION">NUTRITION</option>
                      <option value="WELLNESS">WELLNESS</option>
                      <option value="CHECKUP">CHECKUP</option>
                    </select>
                    <input
                      type="text"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="bg-[#161C19] border border-[#FAF6F0]/15 text-xs text-[#FAF6F0] rounded-lg p-2.5 w-32"
                    />
                    <button type="submit" className="px-5 py-2.5 bg-[#1E3F20] text-[#FAF6F0] font-bold text-xs rounded-lg shadow">
                      Save Task
                    </button>
                  </div>
                </form>
              )}

              {/* Task Items */}
              <div className="space-y-4">
                {husbandTasks.length === 0 ? (
                  <div className="p-8 text-center text-xs sm:text-sm text-[#A2AC9E] bg-[#0D110F] rounded-xl border border-[#FAF6F0]/15 space-y-2">
                    <p className="font-bold text-[#FAF6F0]">No Care Tasks Added Yet</p>
                    <p>Click the "+" button above to add your first daily partner care task!</p>
                  </div>
                ) : (
                  husbandTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleHusbandTask(task.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        task.completed
                          ? 'bg-[#0D110F]/50 border-[#FAF6F0]/10 opacity-60'
                          : 'bg-[#0D110F] border-[#FAF6F0]/15 hover:border-[#E5A024]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <button className="text-[#E5A024]">
                          {task.completed ? (
                            <CheckSquare className="w-5 h-5 text-[#E5A024]" />
                          ) : (
                            <Square className="w-5 h-5 text-[#A2AC9E]" />
                          )}
                        </button>
                        <div>
                          <p className={`text-xs sm:text-base font-semibold ${task.completed ? 'line-through text-[#A2AC9E]' : 'text-[#FAF6F0]'}`}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-2.5 mt-1">
                            <span className="text-xs text-[#E5A024] font-bold px-2 py-0.5 rounded bg-[#E5A024]/15 border border-[#E5A024]/30 uppercase">
                              {task.category}
                            </span>
                            <span className="text-xs text-[#A2AC9E]">{task.time}</span>
                          </div>
                        </div>
                      </div>

                      <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                        task.completed ? 'bg-[#1E3F20] text-[#FAF6F0]' : 'bg-[#161C19] text-[#A2AC9E]'
                      }`}>
                        {task.completed ? t.taskCompleted : t.taskPending}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Hotline Banner */}
              <div className="p-5 rounded-xl bg-[#B35428]/15 border border-[#B35428]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-[#FAF6F0] flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#B35428]" />
                    {t.emergencyHotlineTitle}
                  </h4>
                  <p className="text-xs text-[#A2AC9E] mt-0.5">
                    {t.emergencyHotlineDesc}
                  </p>
                </div>

                <button
                  onClick={triggerSos}
                  className="px-5 py-2.5 bg-[#B35428] hover:bg-[#a04820] text-white font-bold text-xs rounded-lg uppercase shadow"
                >
                  {t.callSosBtn}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
