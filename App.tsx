
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import ChatMentor from './components/ChatMentor';
import DeploymentWizard from './components/DeploymentWizard';
import { LESSONS } from './constants';

const App: React.FC = () => {
  const [activeLessonId, setActiveLessonId] = useState(LESSONS[0].id);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const activeLesson = useMemo(() => 
    LESSONS.find(l => l.id === activeLessonId) || LESSONS[0],
  [activeLessonId]);

  const progress = useMemo(() => 
    (completedLessons.length / LESSONS.length) * 100,
  [completedLessons]);

  const toggleComplete = (id: string) => {
    setCompletedLessons(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    const currentIndex = LESSONS.findIndex(l => l.id === activeLessonId);
    if (currentIndex < LESSONS.length - 1) {
      if (!completedLessons.includes(activeLessonId)) {
        toggleComplete(activeLessonId);
      }
      setActiveLessonId(LESSONS[currentIndex + 1].id);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans">
      <Sidebar 
        activeLessonId={activeLessonId} 
        onSelectLesson={setActiveLessonId} 
        progress={progress}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header Content Area */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span className="hover:text-indigo-600 cursor-pointer">Dashboard</span>
            <i className="fas fa-chevron-right text-[10px]"></i>
            <span className="font-semibold text-slate-800">{activeLesson.title}</span>
          </div>
          <div className="flex gap-3">
            <button className="text-slate-500 hover:text-slate-800 p-2">
              <i className="far fa-bell"></i>
            </button>
            <button className="text-slate-500 hover:text-slate-800 p-2">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 max-w-5xl mx-auto w-full">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${
                  completedLessons.includes(activeLesson.id) ? 'bg-green-100 text-green-600' : 'bg-indigo-100 text-indigo-600'
                }`}>
                  <i className={`fas ${activeLesson.icon}`}></i>
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{activeLesson.title}</h2>
                  <p className="text-slate-500 mt-1">{activeLesson.description}</p>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg">
                  {activeLesson.content.split('\n').map((line, i) => {
                    if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-slate-800 mt-6 mb-4">{line.replace('# ', '')}</h1>;
                    if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-slate-800 mt-8 mb-3">{line.replace('### ', '')}</h3>;
                    if (line.startsWith('1. ') || line.startsWith('- ')) return <div key={i} className="ml-4 mb-2 flex gap-2"><span>•</span> <span>{line.substring(2)}</span></div>;
                    if (line.startsWith('**')) return <p key={i} className="mb-4 font-semibold text-indigo-700">{line}</p>;
                    return <p key={i} className="mb-4">{line}</p>;
                  })}
                </div>
              </div>

              {activeLessonId === 'export' && (
                <div className="mt-8 p-6 bg-indigo-600 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold mb-1">Peur du déploiement ?</h4>
                    <p className="text-indigo-100 text-sm">Laisse-moi te guider pas à pas avec mon assistant interactif.</p>
                  </div>
                  <button 
                    onClick={() => setIsWizardOpen(true)}
                    className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform shrink-0"
                  >
                    Lancer l'assistant pas à pas
                  </button>
                </div>
              )}

              {activeLesson.commands && (
                <div className="mt-10 bg-slate-900 rounded-xl p-6 relative group border border-slate-800">
                  <p className="text-xs font-mono text-slate-500 uppercase mb-4 tracking-widest">Terminal / Git Commands</p>
                  <div className="space-y-3">
                    {activeLesson.commands.map((cmd, i) => (
                      <div key={i} className="flex items-center gap-3 font-mono text-sm text-indigo-300">
                        <span className="text-slate-600 font-bold">$</span>
                        <span>{cmd}</span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => {
                      const text = activeLesson.commands?.join('\n') || "";
                      navigator.clipboard.writeText(text);
                    }}
                    className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-2 bg-white/5 rounded-lg"
                  >
                    <i className="far fa-copy"></i>
                  </button>
                </div>
              )}
            </div>

            <div className="bg-slate-50 px-10 py-6 border-t border-slate-200 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="complete" 
                  checked={completedLessons.includes(activeLesson.id)}
                  onChange={() => toggleComplete(activeLesson.id)}
                  className="w-5 h-5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer transition-colors"
                />
                <label htmlFor="complete" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
                  Marquer comme terminé
                </label>
              </div>
              
              <button 
                onClick={handleNext}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all flex items-center gap-2"
              >
                Cours Suivant
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                <i className="fas fa-fire"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{completedLessons.length}</p>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Leçons Finies</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <i className="fas fa-star"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">Niveau 1</p>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Badge Apprenti</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <i className="fas fa-trophy"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{Math.round(progress)}%</p>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Score Total</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {isWizardOpen && <DeploymentWizard onClose={() => setIsWizardOpen(false)} />}
      <ChatMentor />
    </div>
  );
};

export default App;
