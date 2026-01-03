
import React from 'react';
import { LESSONS } from '../constants';
import { Lesson } from '../types';

interface SidebarProps {
  activeLessonId: string;
  onSelectLesson: (id: string) => void;
  progress: number;
}

const Sidebar: React.FC<SidebarProps> = ({ activeLessonId, onSelectLesson, progress }) => {
  return (
    <aside className="w-80 bg-white border-r border-slate-200 h-full flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <i className="fab fa-github text-xl"></i>
          </div>
          <div>
            <h1 className="font-bold text-slate-800">GitHub Master</h1>
            <p className="text-xs text-slate-500 font-medium tracking-wider uppercase">Zéro à Héros</p>
          </div>
        </div>
        
        <div className="bg-slate-100 rounded-full h-2 w-full mt-4">
          <div 
            className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-slate-500 mt-2 text-right">{Math.round(progress)}% complété</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <p className="px-3 text-xs font-semibold text-slate-400 uppercase mb-2">Cours Fondamentaux</p>
        {LESSONS.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => onSelectLesson(lesson.id)}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all ${
              activeLessonId === lesson.id 
                ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <i className={`fas ${lesson.icon} w-5 text-center`}></i>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{lesson.title}</p>
              <p className="text-[11px] text-slate-500 truncate">{lesson.description}</p>
            </div>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
          <img src="https://picsum.photos/40/40?random=1" className="w-8 h-8 rounded-full" alt="avatar" />
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold text-slate-800">Apprenti Dev</p>
            <p className="text-[10px] text-green-600 font-medium">En ligne</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
