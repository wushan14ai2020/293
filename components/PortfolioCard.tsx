
import React from 'react';
import { ChevronDown, Terminal, Code2, CheckCircle2, GitPullRequest } from 'lucide-react';
import { Task } from '../types';

const mockTasks: Task[] = [
  { 
    id: '1', 
    title: 'Scan the entire repository and flag any variables, parameters, or properties whose n...', 
    date: 'May 2 - monorepo', 
    project: 'monorepo', 
    status: 'Open', 
    changes: { add: 57, del: 27 } 
  },
  { 
    id: '2', 
    title: 'Convert non-critical components to React.lazy with Suspense fallbacks', 
    date: '2 hours ago - monorepo', 
    project: 'monorepo', 
    status: 'Merged', 
    changes: { add: 134, del: 45 } 
  },
  { 
    id: '3', 
    title: 'Create a CI workflow that runs ESLint on every PR and blocks on violations...', 
    date: '2 hours ago - monorepo', 
    project: 'monorepo', 
    status: 'Open', 
    changes: { add: 89, del: 33 } 
  },
  { 
    id: '4', 
    title: 'Look at my config in sudo_documentation and import terminal sizes from terminal_emulator', 
    date: '3 hours ago - monorepo', 
    project: 'monorepo', 
    status: 'Open', 
    changes: { add: 93, del: 58 } 
  },
];

export const PortfolioCard: React.FC = () => {
  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 pt-32 pb-20">
      <div className="bg-white/95 rounded-[48px] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.1)] border border-white p-16 overflow-hidden transition-all duration-700 hover:shadow-3xl backdrop-blur-sm">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-10 tracking-tighter">What should we code next?</h1>
          
          <div className="relative mb-6">
            <textarea 
              className="w-full h-40 p-8 rounded-3xl bg-gray-50/50 border border-gray-100 text-gray-800 font-medium text-lg focus:outline-none focus:ring-4 focus:ring-black/5 resize-none placeholder:text-gray-400 shadow-inner"
              placeholder="In my current project, find a bug in the last 5 commits and fix it"
              defaultValue="In my current project, find a bug in the last 5 commits and fix it"
            />
            
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                  <Terminal size={14} className="text-gray-400" />
                  monorepo
                  <ChevronDown size={12} className="text-gray-400" />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                  <GitPullRequest size={14} className="text-gray-400" />
                  main
                  <ChevronDown size={12} className="text-gray-400" />
                </button>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-2 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                  Ask
                </button>
                <button className="px-6 py-2 bg-black rounded-full text-xs font-bold text-white hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-lg">
                  <Code2 size={16} />
                  Code
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs and Task List */}
        <div className="mt-12">
          <div className="flex gap-8 border-b border-gray-100 mb-8 px-4">
            <button className="pb-5 text-sm font-black text-black border-b-4 border-black transition-all">Tasks</button>
            <button className="pb-5 text-sm font-bold text-gray-300 hover:text-gray-500 transition-colors">Archive</button>
          </div>

          <div className="space-y-2">
            {mockTasks.map((task) => (
              <div key={task.id} className="group flex items-center justify-between p-6 rounded-2xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100 cursor-pointer">
                <div className="flex-1 min-w-0 pr-6">
                  <h3 className="text-base font-bold text-gray-900 truncate mb-1 group-hover:text-black transition-colors">{task.title}</h3>
                  <p className="text-[11px] text-gray-400 uppercase font-black tracking-widest">{task.date}</p>
                </div>
                <div className="flex items-center gap-8">
                  {task.status === 'Open' ? (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100/50 text-green-600 text-[10px] font-black uppercase tracking-wider">
                      <Terminal size={12} />
                      Open
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100/50 text-purple-600 text-[10px] font-black uppercase tracking-wider">
                      <CheckCircle2 size={12} />
                      Merged
                    </span>
                  )}
                  <div className="flex items-center gap-4 text-xs font-black w-24 justify-end">
                    <span className="text-green-500">+{task.changes.add}</span>
                    <span className="text-red-400">-{task.changes.del}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
