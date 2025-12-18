
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Users, Map as MapIcon, Settings, Search, AlertCircle, 
  Fuel, Clock, Wind, Activity, Plane, CheckCircle2, RefreshCw, Database, 
  X, ShieldAlert, Hammer, Truck, TrendingDown, Eye, Info, ChevronRight, Globe,
  Wifi, Zap, Server, ArrowRight
} from 'lucide-react';
import { BRAND, FLIGHTS_MOCK } from '../../constants';
import AIConfidence from '../../components/AIConfidence';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import TurnaroundTimeline from '../../components/AeroOps/TurnaroundTimeline';
import { predictFlightDelay } from '../../services/geminiService';
import { Flight } from '../../types';

const MOCK_CREW = [
  { id: 'c1', name: 'Capt. Mwanga', role: 'Pilot', fatigue: 82, status: 'Critical' },
  { id: 'c2', name: 'F/O Odongo', role: 'Co-Pilot', fatigue: 24, status: 'Clear' },
  { id: 'c3', name: 'S. Akello', role: 'Purser', fatigue: 45, status: 'Warning' },
  { id: 'c4', name: 'J. Okello', role: 'Cabin Crew', fatigue: 12, status: 'Clear' },
];

const AeroOpsDashboard: React.FC = () => {
  const [activeFlight, setActiveFlight] = useState(FLIGHTS_MOCK[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info' | 'alert'} | null>(null);
  const [selectedGSE, setSelectedGSE] = useState<string | null>(null);
  const [aiDelayPrediction, setAiDelayPrediction] = useState<string>('Analyzing radar telemetry...');
  const searchRef = useRef<HTMLDivElement>(null);

  // API Health Mock State
  const [apiHealth] = useState({
    amadeus: 'green',
    sap: 'yellow',
    radar24: 'green',
    iata_ndc: 'green'
  });

  useEffect(() => {
    const getPrediction = async () => {
      setAiDelayPrediction('Syncing with Radar24...');
      const radar = { alt: 32000, spd: 450, wind: '12kts NW', route: 'Direct' };
      const prediction = await predictFlightDelay(activeFlight.flightNo, radar);
      setAiDelayPrediction(prediction);
    };
    getPrediction();
  }, [activeFlight]);

  // Handle clicks outside search dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    return FLIGHTS_MOCK.filter(f => 
      f.flightNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.origin.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const showToast = (message: string, type: 'success' | 'info' | 'alert' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleGSEDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('gseId', id);
    setSelectedGSE(id);
  };

  const getReliabilityColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 75) return 'text-[#FFB81C]';
    return 'text-[#C8102E]';
  };

  const getFatigueColor = (score: number) => {
    if (score >= 75) return 'bg-[#C8102E]';
    if (score >= 40) return 'bg-[#FFB81C]';
    return 'bg-green-500';
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'green': return 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]';
      case 'yellow': return 'bg-[#FFB81C] shadow-[0_0_8px_rgba(255,184,28,0.6)]';
      case 'red': return 'bg-[#C8102E] shadow-[0_0_8px_rgba(200,16,46,0.6)]';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5] overflow-hidden font-sans text-gray-800">
      {/* Sidebar */}
      <div className="w-20 bg-[#2C2C2C] flex flex-col items-center py-6 space-y-8 z-50 shadow-2xl shrink-0">
        <div className="w-12 h-12 bg-[#C8102E] rounded-xl flex items-center justify-center p-2 mb-4 cursor-pointer hover:rotate-12 transition-transform shadow-lg group">
          <img src="https://picsum.photos/seed/ua/100/100" alt="Logo" className="rounded-md" />
          <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase font-bold tracking-widest z-50">Home</div>
        </div>
        <nav className="flex flex-col space-y-6">
          <button onClick={() => showToast("Dashboard Refreshed", "info")} className="p-3 bg-[#C8102E] text-white rounded-xl shadow-lg hover:scale-105 transition-all relative group">
            <LayoutDashboard size={24} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase font-bold tracking-widest">Dashboard</div>
          </button>
          <button onClick={() => showToast("Crew Roster Module Opened", "info")} className="p-3 text-gray-500 hover:text-white transition-colors relative group">
            <Users size={24} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase font-bold tracking-widest">Crew</div>
          </button>
          <button onClick={() => showToast("Entebbe Map Loaded", "info")} className="p-3 text-gray-500 hover:text-white transition-colors relative group">
            <MapIcon size={24} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase font-bold tracking-widest">Maps</div>
          </button>
          <button onClick={() => showToast("Fuel Analysis Tools Active", "info")} className="p-3 text-gray-500 hover:text-white transition-colors relative group">
            <Fuel size={24} />
            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity uppercase font-bold tracking-widest">Fuel</div>
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-[100] shadow-sm">
          <div className="flex items-center space-x-12 flex-1">
            <div className="flex items-center space-x-3 shrink-0">
               <Zap className="text-[#C8102E]" size={20} />
               <h2 className="font-serif text-xl font-bold text-gray-800">AeroOps AI</h2>
            </div>
            
            {/* SEARCH COMPONENT */}
            <div className="relative flex-1 max-w-lg" ref={searchRef}>
              <div className="relative group">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#C8102E] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Quick flight search (e.g. UR202, Dubai...)" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-xs focus:ring-2 focus:ring-[#C8102E] focus:bg-white focus:outline-none shadow-inner transition-all placeholder:text-gray-400 font-medium"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => setShowSearchDropdown(true)}
                />
              </div>

              {/* Search Dropdown */}
              {showSearchDropdown && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 z-[110]">
                  <div className="p-3 bg-gray-50/50 border-b border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Search Results</p>
                  </div>
                  {searchResults.length > 0 ? (
                    <div className="p-2 max-h-[350px] overflow-y-auto custom-scrollbar">
                      {searchResults.map((f) => (
                        <div 
                          key={f.id}
                          onClick={() => {
                            setActiveFlight(f);
                            setShowSearchDropdown(false);
                            setSearchQuery('');
                            showToast(`Selected Flight ${f.flightNo}`, "info");
                          }}
                          className="flex items-center justify-between p-4 hover:bg-red-50 rounded-2xl cursor-pointer transition-all group border border-transparent hover:border-red-100 mb-1 last:mb-0"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-[#C8102E] border border-gray-100 group-hover:scale-110 transition-transform">
                              <Plane size={18} />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-black text-gray-800">{f.flightNo}</p>
                                <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase ${
                                  f.status === 'On-Time' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>{f.status}</span>
                              </div>
                              {/* Fixed: ArrowRight is now imported from lucide-react */}
                              <p className="text-[10px] text-gray-400 uppercase font-black tracking-tighter">{f.origin} <ArrowRight size={10} className="inline mx-1"/> {f.destination}</p>
                            </div>
                          </div>
                          <div className="text-right">
                             <p className="text-xs font-bold text-gray-700">{f.departureTime}</p>
                             <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Gate {f.gate}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                       <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                         <Search size={20} className="text-gray-300" />
                       </div>
                       <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">No matching operations</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* API Health Indicators - ENHANCED */}
            <div className="flex items-center bg-gray-50 border border-gray-100 rounded-2xl px-6 py-2 space-x-8">
              <div className="flex flex-col space-y-2">
                 <div className="flex items-center justify-between min-w-[120px]">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-4">Amadeus</span>
                    <div className={`w-2.5 h-2.5 rounded-full ${getStatusDot(apiHealth.amadeus)}`}></div>
                 </div>
                 <div className="flex items-center justify-between min-w-[120px]">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-4">SAP Cloud</span>
                    <div className={`w-2.5 h-2.5 rounded-full ${getStatusDot(apiHealth.sap)}`}></div>
                 </div>
              </div>
              <div className="w-[1px] h-10 bg-gray-200"></div>
              <div className="flex flex-col space-y-2">
                 <div className="flex items-center justify-between min-w-[120px]">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-4">Radar24</span>
                    <div className={`w-2.5 h-2.5 rounded-full ${getStatusDot(apiHealth.radar24)}`}></div>
                 </div>
                 <div className="flex items-center justify-between min-w-[120px]">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-4">IATA NDC</span>
                    <div className={`w-2.5 h-2.5 rounded-full ${getStatusDot(apiHealth.iata_ndc)}`}></div>
                 </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6 ml-8">
            <LanguageSwitcher />
            <div className="h-10 w-[1px] bg-gray-200"></div>
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-900 uppercase tracking-tight group-hover:text-[#C8102E] transition-colors">James Mugisha</p>
                <p className="text-[8px] text-[#C8102E] font-bold uppercase tracking-widest">Supervisor</p>
              </div>
              <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-[#C8102E] overflow-hidden group-hover:ring-4 group-hover:ring-red-50 transition-all shadow-md">
                <img src="https://picsum.photos/seed/james/100/100" alt="User" />
              </div>
            </div>
          </div>
        </header>

        {/* Toast Notification Container */}
        {toast && (
          <div className={`fixed top-24 right-8 z-[200] px-6 py-4 rounded-2xl shadow-2xl border border-white/20 flex items-center space-x-3 animate-in slide-in-from-right-10 ${
            toast.type === 'success' ? 'bg-[#00A86B] text-white' : 
            toast.type === 'alert' ? 'bg-[#C8102E] text-white' : 'bg-[#2C2C2C] text-white'
          }`}>
            {toast.type === 'success' ? <CheckCircle2 size={20} /> : 
             toast.type === 'alert' ? <ShieldAlert size={20} /> : <RefreshCw size={20} className="animate-spin" />}
            <span className="text-sm font-bold">{toast.message}</span>
          </div>
        )}

        {/* Main Dashboard Layout */}
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50 custom-scrollbar">
          <div className="grid grid-cols-12 gap-8 max-w-[1600px] mx-auto">
            
            {/* LEFT COLUMN - FLIGHTS & RADAR */}
            <div className="col-span-3 space-y-6">
              <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center space-x-2">
                     <Globe size={16} className="text-blue-500" />
                     <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Global Telemetry</h3>
                   </div>
                   <div className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[8px] font-black uppercase flex items-center space-x-1">
                     <Wifi size={10} className="animate-pulse" />
                     <span>Live Feed</span>
                   </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-[10px] font-medium text-gray-600 leading-relaxed italic border-l-4 border-l-[#C8102E]">
                  "{aiDelayPrediction}"
                </div>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 mb-2">Arrival/Departure Board</h4>
                {FLIGHTS_MOCK.map((f) => (
                  <div 
                    key={f.id}
                    onClick={() => setActiveFlight(f)}
                    className={`p-5 rounded-[28px] border-2 transition-all cursor-pointer group relative overflow-hidden ${
                      activeFlight.id === f.id 
                      ? 'bg-white border-[#C8102E] shadow-xl translate-x-2' 
                      : 'bg-white border-transparent hover:border-gray-200 shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className={`text-xl font-bold transition-colors ${activeFlight.id === f.id ? 'text-[#C8102E]' : 'text-gray-800'}`}>{f.flightNo}</p>
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-tight">{f.origin} → {f.destination}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                        f.status === 'On-Time' ? 'bg-green-50 text-green-700 border-green-100' :
                        f.status === 'At-Risk' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                        'bg-red-50 text-red-700 border-red-100'
                      }`}>
                        {f.status}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                       <div className="flex items-center space-x-2 text-gray-500 font-bold bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                          <Plane size={12} className="rotate-90 text-[#FFB81C]" />
                          <span className="text-[10px]">GATE {f.gate}</span>
                       </div>
                       <div className="flex items-center space-x-2 text-gray-400 font-black">
                          <Clock size={12} />
                          <span className="text-[10px]">{f.departureTime}</span>
                       </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI INSIGHTS CARD */}
              <div className="ai-gradient-border rounded-[32px] p-8 bg-white shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-50 rounded-full blur-3xl group-hover:bg-blue-50 transition-colors duration-700"></div>
                <div className="relative z-10">
                  <h4 className="text-[11px] font-black uppercase text-gray-800 tracking-widest mb-6 flex items-center space-x-2">
                    <Activity size={16} className="text-purple-600" />
                    <span>Sequence Engine</span>
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed mb-8">
                     Optimizer suggests <span className="font-bold text-[#C8102E]">Fueling</span> overlap with <span className="font-bold text-blue-600">Catering</span> for 8 min gain on STD.
                  </p>
                  <div className="flex items-center justify-between mb-8">
                     <AIConfidence score={92} label="AI Confidence Score" />
                  </div>
                  <button 
                    onClick={() => showToast("Applied AI sequencing strategy", "success")}
                    className="w-full py-4 bg-[#2C2C2C] text-white text-[10px] font-bold rounded-2xl shadow-xl hover:bg-black active:scale-[0.98] transition-all uppercase tracking-widest flex items-center justify-center space-x-2"
                  >
                    <span>Apply Orchestration</span>
                  </button>
                </div>
              </div>
            </div>

            {/* CENTER COLUMN - MAIN TIMELINE */}
            <div className="col-span-6 space-y-8">
              <TurnaroundTimeline onTaskDrop={(gseId, taskId) => showToast(`Assigned ${gseId} to ${taskId}`, "success")} />
              
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[44px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Environment</h3>
                    <Wind size={16} className="text-blue-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-gray-800">28°C</span>
                      <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest">Ramp Temp</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-2xl font-black text-gray-800">12kt NW</span>
                      <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest">Wind Velocity</span>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-50 flex items-center space-x-3 text-[9px] font-black text-green-600 uppercase tracking-wider">
                    <CheckCircle2 size={16} />
                    <span>Conditions optimal for heavy fueling</span>
                  </div>
                </div>
                
                <div className="bg-white p-8 rounded-[44px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Fuel Metrics</h3>
                    <TrendingDown size={16} className="text-green-500" />
                  </div>
                  <div className="flex items-end space-x-2 h-16">
                    {[40, 65, 95, 55, 75].map((h, i) => (
                      <div 
                        key={i} 
                        className={`flex-1 rounded-t-xl transition-all duration-1000 ${i === 2 ? 'bg-[#C8102E]' : 'bg-gray-100 group-hover:bg-gray-200'}`}
                        style={{ height: `${h}%` }}
                      ></div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between text-[8px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Mon</span><span>Tue</span><span className="text-[#C8102E]">Today</span><span>Thu</span><span>Fri</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - GSE & CREW */}
            <div className="col-span-3 space-y-6">
              {/* CREW COCKPIT */}
              <div className="bg-white rounded-[44px] p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Crew Cockpit</h3>
                  <div className="px-3 py-1 bg-red-50 text-[#C8102E] rounded-lg text-[9px] font-black tracking-widest uppercase flex items-center space-x-1">
                    <AlertCircle size={10} />
                    <span>2 Alerts</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {MOCK_CREW.map(crew => (
                    <div key={crew.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all border-2 border-transparent hover:border-red-50/20 group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-200 overflow-hidden shadow-inner border border-gray-100">
                          <img src={`https://picsum.photos/seed/${crew.id}/100/100`} alt={crew.name} className="object-cover w-full h-full" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-gray-800 group-hover:text-[#C8102E] transition-colors">{crew.name}</p>
                          <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest">{crew.role}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="flex items-center space-x-2 mb-1.5">
                          <span className="text-[9px] font-black text-gray-500 uppercase">{crew.fatigue}% Load</span>
                          <div className={`w-2.5 h-2.5 rounded-full ${getFatigueColor(crew.fatigue)}`}></div>
                        </div>
                        <div className="h-1.5 w-16 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${getFatigueColor(crew.fatigue)}`}
                            style={{ width: `${crew.fatigue}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => showToast("Mitigated crew fatigue pairings", "success")}
                  className="w-full mt-8 py-4 bg-gray-50 border border-gray-100 text-[#C8102E] text-[10px] font-black rounded-2xl shadow-sm hover:bg-red-50 hover:border-red-100 uppercase tracking-widest transition-all"
                >
                  Authorize Reroster
                </button>
              </div>

              {/* GSE FLEET HUB */}
              <div className="bg-white rounded-[44px] p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Fleet Assets</h3>
                  <div className="px-3 py-1 bg-gray-100 rounded-lg text-[9px] font-black text-gray-500 tracking-widest uppercase">4 ONLINE</div>
                </div>
                <div className="space-y-4">
                  {[
                    { id: 'FT-03', name: 'Fuel Tanker', status: 'Maintenance', health: 62, icon: Hammer },
                    { id: 'FT-07', name: 'Fuel Tanker', status: 'Ready', health: 95, icon: Truck },
                    { id: 'LD-01', name: 'Loader 1', status: 'In Use', health: 88, icon: Truck },
                    { id: 'CL-05', name: 'Clean Van', status: 'Ready', health: 74, icon: Truck },
                  ].map(item => (
                    <div 
                      key={item.id} 
                      draggable 
                      onDragStart={(e) => handleGSEDragStart(e, item.id)}
                      className={`group flex items-center justify-between p-5 bg-gray-50 rounded-[32px] hover:bg-white hover:shadow-2xl hover:-translate-y-1 transition-all cursor-grab active:cursor-grabbing border-2 border-transparent ${selectedGSE === item.id ? 'border-[#C8102E] shadow-xl' : ''}`}
                    >
                      <div className="flex items-center space-x-4">
                         <div className={`p-3 rounded-2xl bg-white shadow-sm border border-gray-50 group-hover:bg-red-50 transition-colors ${item.status === 'Ready' ? 'text-green-500' : item.status === 'In Use' ? 'text-blue-500' : 'text-[#C8102E]'}`}>
                            <item.icon size={20} />
                         </div>
                         <div>
                            <p className="text-sm font-black text-gray-800">{item.id}</p>
                            <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest">{item.name}</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className={`text-xs font-black ${getReliabilityColor(item.health)}`}>{item.health}%</p>
                         <p className="text-[8px] text-gray-400 uppercase font-black">Health</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TANKERING STRATEGY */}
              <div className="bg-gradient-to-br from-[#2C2C2C] to-[#4A4A4A] rounded-[44px] p-8 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-1000"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 mb-6">
                    <Server size={16} className="text-[#FFB81C]" />
                    <h4 className="text-[10px] uppercase font-black text-[#FFB81C] tracking-[0.2em]">Strategy Cloud</h4>
                  </div>
                  <div className="mb-10">
                    <p className="text-4xl font-black mb-2 tracking-tighter">UGX 12M</p>
                    <p className="text-[10px] opacity-60 font-black uppercase tracking-widest leading-relaxed">Tankering savings predicted for Dubai segment UR301</p>
                  </div>
                  <button 
                    onClick={() => showToast("Strategic fuel plan committed", "success")}
                    className="w-full bg-white/10 hover:bg-white text-white hover:text-gray-900 transition-all py-4 rounded-2xl text-[10px] font-black border border-white/20 backdrop-blur-md uppercase tracking-widest active:scale-95 shadow-lg"
                  >
                    Authorize Plan
                  </button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default AeroOpsDashboard;
