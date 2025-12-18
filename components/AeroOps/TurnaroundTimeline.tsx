
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { TurnaroundTask } from '../../types';
// Fixed: Added missing RefreshCw and Activity imports from lucide-react
import { AlertCircle, MousePointer2, Clock, Info, Hammer, Truck, Check, Filter, RefreshCw, Activity } from 'lucide-react';

interface TurnaroundTimelineProps {
  onTaskDrop?: (gseId: string, taskId: string) => void;
}

const MOCK_TASKS: (TurnaroundTask & { risk?: number })[] = [
  { id: 't1', name: 'Deboarding', start: 0, duration: 15, status: 'complete', risk: 5 },
  { id: 't2', name: 'Security Check', start: 12, duration: 10, status: 'complete', dependencies: ['t1'], risk: 2 },
  { id: 't3', name: 'Cleaning', start: 20, duration: 25, status: 'in-progress', dependencies: ['t2'], risk: 15 },
  { id: 't4', name: 'Catering', start: 22, duration: 20, status: 'pending', dependencies: ['t2'], risk: 45 },
  { id: 't5', name: 'Fueling', start: 15, duration: 35, status: 'delayed', dependencies: ['t1'], risk: 85 },
  { id: 't6', name: 'Boarding', start: 50, duration: 25, status: 'pending', dependencies: ['t3', 't4', 't5'], risk: 30 },
  { id: 't7', name: 'Load Closure', start: 70, duration: 10, status: 'pending', dependencies: ['t6'], risk: 10 },
];

const TurnaroundTimeline: React.FC<TurnaroundTimelineProps> = ({ onTaskDrop }) => {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [draggingTask, setDraggingTask] = useState<string | null>(null);
  const [assignedGSE, setAssignedGSE] = useState<Record<string, string[]>>({});
  const [filter, setFilter] = useState<string>('All');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredTasks = useMemo(() => {
    if (filter === 'All') return tasks;
    return tasks.filter(t => t.status.toLowerCase() === filter.toLowerCase());
  }, [tasks, filter]);

  const handleMouseDown = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task?.status === 'complete') return;
    setDraggingTask(id);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingTask || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = (x / rect.width) * 100;
      const minutes = percent / 1.1;

      setTasks(prev => {
        const updated = [...prev];
        const taskIdx = updated.findIndex(t => t.id === draggingTask);
        if (taskIdx === -1) return prev;

        const newStart = Math.max(0, Math.round(minutes));
        updated[taskIdx] = { ...updated[taskIdx], start: newStart };

        const checkDependencies = (task: TurnaroundTask) => {
          updated.forEach((t, i) => {
            if (t.dependencies?.includes(task.id)) {
              if (t.start < task.start + task.duration) {
                updated[i] = { ...t, start: task.start + task.duration + 2 };
                checkDependencies(updated[i]);
              }
            }
          });
        };
        
        checkDependencies(updated[taskIdx]);
        return updated;
      });
    };

    const handleMouseUp = () => setDraggingTask(null);

    if (draggingTask) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingTask]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnTask = (e: React.DragEvent, taskId: string) => {
    e.preventDefault();
    const gseId = e.dataTransfer.getData('gseId');
    if (!gseId) return;

    setAssignedGSE(prev => {
      const current = prev[taskId] || [];
      if (current.includes(gseId)) return prev;
      return { ...prev, [taskId]: [...current, gseId] };
    });

    if (onTaskDrop) onTaskDrop(gseId, taskId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return 'bg-[#00A86B]';
      case 'in-progress': return 'bg-blue-500';
      case 'delayed': return 'bg-[#C8102E]';
      default: return 'bg-gray-300';
    }
  };

  const getRiskColor = (risk: number) => {
    if (risk >= 70) return 'text-[#C8102E]';
    if (risk >= 40) return 'text-[#FFB81C]';
    return 'text-green-500';
  };

  return (
    <div className="bg-white rounded-[44px] p-10 border border-gray-100 shadow-sm overflow-visible relative">
      <div className="flex flex-col space-y-8 mb-12">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-gray-800 text-lg uppercase tracking-tight">Turnaround Timeline</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black">Gate Operations Orchestration</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[9px] bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold border border-blue-100 shadow-sm">
              <MousePointer2 size={12} />
              <span>INTERACTIVE SEQUENCER</span>
            </div>
          </div>
        </div>

        {/* Task Filters */}
        <div className="flex items-center space-x-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 w-fit">
          {['All', 'Pending', 'In-Progress', 'Delayed', 'Complete'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f ? 'bg-[#2C2C2C] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {f}
            </button>
          ))}
          <div className="w-[1px] h-4 bg-gray-200 mx-2"></div>
          <button onClick={() => { setTasks(MOCK_TASKS); setAssignedGSE({}); }} className="p-2 text-gray-400 hover:text-[#C8102E] transition-colors">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <div ref={containerRef} className="relative mt-4 min-h-[420px] select-none">
        {/* Time Grid Lines */}
        <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20">
          {[0, 20, 40, 60, 80, 100].map(m => (
            <div key={m} className="h-full w-[1px] bg-gray-400 relative">
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400">{m}m</span>
            </div>
          ))}
        </div>

        {/* Task Dependency Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0">
          <defs>
            <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
              <polygon points="0 0, 6 2, 0 4" fill="#cbd5e1" />
            </marker>
          </defs>
          {filteredTasks.map((task, idx) => {
            if (!task.dependencies) return null;
            return task.dependencies.map(depId => {
              const depTask = tasks.find(t => t.id === depId);
              if (!depTask) return null;
              
              const startX = (depTask.start + depTask.duration) * 1.1;
              const startY = tasks.indexOf(depTask) * 50 + 20;
              const endX = task.start * 1.1;
              const endY = tasks.indexOf(task) * 50 + 20;

              return (
                <path 
                  key={`${depId}-${task.id}`}
                  d={`M ${startX}% ${startY} C ${(startX + 3)}% ${startY}, ${(endX - 3)}% ${endY}, ${endX}% ${endY}`} 
                  stroke="#e2e8f0" 
                  strokeWidth="2" 
                  fill="none" 
                  markerEnd="url(#arrowhead)"
                  className="transition-all duration-300"
                />
              );
            });
          })}
        </svg>

        {/* Task Bars */}
        <div className="space-y-4 pt-0 relative z-10">
          {tasks.map((task, idx) => {
            const isVisible = filter === 'All' || task.status.toLowerCase() === filter.toLowerCase();
            return (
              <div key={task.id} className={`h-9 flex items-center transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-10 pointer-events-none'}`}>
                <div 
                  onMouseDown={() => handleMouseDown(task.id)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDropOnTask(e, task.id)}
                  className={`h-full rounded-2xl ${getStatusColor(task.status)} transition-all duration-300 shadow-md flex items-center justify-between px-4 relative group ${task.status === 'complete' ? 'cursor-not-allowed opacity-80' : 'cursor-grab active:cursor-grabbing hover:scale-[1.01]'} border border-white/20`}
                  style={{ 
                    marginLeft: `${task.start * 1.1}%`, 
                    width: `${task.duration * 1.1}%`,
                    zIndex: draggingTask === task.id ? 50 : 10
                  }}
                >
                  <div className="flex items-center space-x-2 overflow-hidden">
                    <span className="text-[10px] font-bold text-white whitespace-nowrap uppercase tracking-tighter">
                      {task.name}
                    </span>
                    
                    {assignedGSE[task.id] && (
                      <div className="flex -space-x-1 items-center">
                        {assignedGSE[task.id].map(gseId => (
                          <div key={gseId} className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-[7px] font-black text-gray-800 shadow-sm border border-gray-100" title={gseId}>
                            {gseId.slice(0, 1)}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Delay Risk Indicator */}
                  {task.risk && task.risk > 40 && (
                    <div className="flex items-center space-x-1 animate-pulse" title={`AI Predicted Delay Risk: ${task.risk}%`}>
                       <AlertCircle size={12} className="text-white" />
                       <span className="text-[8px] font-black text-white">{task.risk}% RISK</span>
                    </div>
                  )}

                  {task.status === 'complete' && <Check size={12} className="text-white opacity-60" />}
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all bg-white text-gray-800 p-5 rounded-[24px] text-[10px] pointer-events-none z-50 w-52 shadow-2xl border border-gray-100 scale-95 group-hover:scale-100">
                    <div className="flex justify-between items-center mb-3">
                      <p className="font-black text-xs uppercase tracking-tight">{task.name}</p>
                      <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(task.status)}`}></div>
                    </div>
                    <div className="space-y-2 font-bold text-gray-500 uppercase tracking-tighter">
                      <div className="flex justify-between">
                        <span>Status</span>
                        <span className="text-gray-800">{task.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delay Risk</span>
                        <span className={`font-black ${getRiskColor(task.risk || 0)}`}>{task.risk}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Assigned GSE</span>
                        <span className="text-[#C8102E]">{assignedGSE[task.id]?.length || 0} UNITS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* STD Indicator */}
        <div 
          className="absolute top-0 bottom-0 w-[3px] bg-[#C8102E] z-20 shadow-[0_0_20px_rgba(200,16,46,0.4)] transition-all"
          style={{ left: `25%` }}
        >
          <div className="absolute -top-3 -left-[7px] w-5 h-5 bg-[#C8102E] rounded-full border-[4px] border-white shadow-lg"></div>
          <span className="absolute -top-12 -left-8 text-[11px] font-black text-white uppercase bg-[#C8102E] px-4 py-2 rounded-2xl shadow-xl whitespace-nowrap border border-white/20">TARGET DEP: 14:20</span>
        </div>
      </div>

      <div className="mt-14 flex items-center justify-between border-t border-gray-100 pt-10">
        <div className="flex space-x-10">
          <div className="flex items-center space-x-3">
            <div className="w-3.5 h-3.5 rounded-full bg-[#00A86B] shadow-[0_0_12px_rgba(0,168,107,0.4)]"></div>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.1em]">Complete</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3.5 h-3.5 rounded-full bg-[#C8102E] shadow-[0_0_12px_rgba(200,16,46,0.4)]"></div>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.1em]">Crit. Path</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 text-blue-600 font-bold bg-blue-50 px-5 py-2.5 rounded-2xl border border-blue-100 shadow-sm">
          <Activity size={20} />
          <span className="text-[10px] uppercase tracking-widest">AI Radar Sync: Active Prediction Mode</span>
        </div>
      </div>
    </div>
  );
};

export default TurnaroundTimeline;
