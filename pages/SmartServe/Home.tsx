
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plane, Calendar, CreditCard, ChevronRight, Bell, User as UserIcon, 
  MapPin, CheckCircle2, QrCode, ArrowRight, ShieldCheck, 
  Search, TrendingDown, Clock, Info, AlertTriangle, MessageSquare,
  LogOut, Settings, Award, History, Map, X, Save, Edit2, Phone, Mail, MessageCircle,
  CreditCard as CreditCardIcon, Landmark, Wallet, Globe, ShieldCheck as ShieldIcon,
  Armchair, Sparkles, RefreshCw
} from 'lucide-react';
import AIConfidence from '../../components/AIConfidence';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { BRAND, FLIGHTS_MOCK } from '../../constants';
import { User, Trip, Passenger } from '../../types';

type SubView = 'Dashboard' | 'Booking' | 'Trips' | 'Wallet' | 'Disruption' | 'Profile' | 'PassengerDetails' | 'SeatSelection' | 'Payment';

const DEFAULT_USER: User = {
  id: 'u1',
  name: 'Esther Mugisha',
  email: 'esther.m@ugandaairlines.com',
  phone: '+256 700 000000',
  preferredContact: 'WhatsApp',
  level: 'Gold',
  miles: 14200,
  avatar: 'https://picsum.photos/seed/esther/200/200',
  location: 'Kampala, Uganda'
};

const MOCK_TRIPS: Trip[] = [
  { id: 't1', flightNo: 'UR202', origin: 'EBB', destination: 'NBO', date: '24 May 2024', status: 'Upcoming', seat: '12A', bookingRef: 'UA7X92' },
  { id: 't2', flightNo: 'UR501', origin: 'NBO', destination: 'EBB', date: '12 May 2024', status: 'Past', seat: '4C', bookingRef: 'UA1K55' },
  { id: 't3', flightNo: 'UR102', origin: 'EBB', destination: 'DXB', date: '01 May 2024', status: 'Past', seat: '22F', bookingRef: 'UA9P01' },
];

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SubView>('Dashboard');
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [priceSensitivity, setPriceSensitivity] = useState(60);
  const [searchQuery, setSearchQuery] = useState({ from: 'EBB', to: '', departureDate: '', returnDate: '' });
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [tripsTab, setTripsTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUser, setEditUser] = useState<User>(DEFAULT_USER);
  
  // International Standard Booking State
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [passenger, setPassenger] = useState<Passenger>({
    firstName: 'Esther',
    lastName: 'Mugisha',
    passportNumber: 'A12345678',
    nationality: 'Ugandan'
  });
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('ua_user_profile');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setEditUser(parsed);
    }
  }, []);

  const handleSaveProfile = () => {
    setUser(editUser);
    localStorage.setItem('ua_user_profile', JSON.stringify(editUser));
    setIsEditingProfile(false);
  };

  const handleBookingStart = (flight: any) => {
    setSelectedFlight(flight);
    setActiveTab('PassengerDetails');
  };

  const DashboardView = () => (
    <div className="animate-in fade-in duration-500">
      <div className="px-6 -mt-10">
        <div className="bg-white rounded-3xl shadow-xl p-5 border border-gray-50 hover:shadow-2xl transition-all cursor-pointer" onClick={() => setActiveTab('Trips')}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-800">Your Upcoming Trip</h2>
            <div className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full border border-green-100 uppercase flex items-center space-x-1">
              <CheckCircle2 size={10} />
              <span>Confirmed</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#C8102E]">EBB</p>
              <p className="text-[10px] text-gray-400 font-bold">Entebbe</p>
            </div>
            <div className="flex-1 px-4 flex flex-col items-center">
              <div className="w-full h-[1px] bg-gray-200 relative">
                <Plane size={16} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#FFB81C] animate-pulse" />
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider">UR202 • 14:20</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#C8102E]">NBO</p>
              <p className="text-[10px] text-gray-400 font-bold">Nairobi</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-dashed">
            <div className="flex items-center space-x-4">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Seat</span>
                <span className="font-bold text-sm">12A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Gate</span>
                <span className="font-bold text-sm">G4</span>
              </div>
            </div>
            <div className="ai-gradient-border rounded-xl px-3 py-2 flex items-center space-x-3 bg-white">
               <AIConfidence score={70} label="Delay Risk" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-widest">Crane Insights</h3>
          <span className="text-[10px] ai-gradient-text font-black uppercase tracking-widest">AI Engine Active</span>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
          <div className="min-w-[240px] bg-blue-50/50 p-6 rounded-[32px] border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
            <Award className="text-blue-600 mb-4" size={24} />
            <h4 className="font-black text-sm mb-1 uppercase tracking-tight">Miles Multiplier</h4>
            <p className="text-[10px] text-gray-500 mb-4 leading-relaxed font-bold">Book DXB segment now to earn triple miles. AI predicts price hike in 48h.</p>
            <button onClick={() => setActiveTab('Booking')} className="w-full py-2.5 bg-[#C8102E] text-white text-[10px] font-black uppercase rounded-xl shadow-lg active:scale-95 transition-all tracking-widest">Book & Earn</button>
          </div>
          <div className="min-w-[240px] bg-yellow-50/50 p-6 rounded-[32px] border border-yellow-100 shadow-sm hover:shadow-md transition-shadow">
            <AlertTriangle className="text-yellow-600 mb-4" size={24} />
            <h4 className="font-black text-sm mb-1 uppercase tracking-tight">Schedule Guard</h4>
            <p className="text-[10px] text-gray-500 mb-4 leading-relaxed font-bold">Thunderstorms detected at EBB. Enable AI Rebooking Shield for UR202?</p>
            <button onClick={() => setActiveTab('Disruption')} className="w-full py-2.5 bg-[#CC5500] text-white text-[10px] font-black uppercase rounded-xl shadow-lg active:scale-95 transition-all tracking-widest">Protect Flight</button>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 grid grid-cols-2 gap-4">
        <div onClick={() => setActiveTab('Wallet')} className="bg-white p-6 rounded-3xl flex flex-col items-center space-y-3 hover:bg-gray-50 cursor-pointer border border-gray-100 shadow-sm transition-colors">
          <CreditCard size={28} className="text-[#C8102E]" />
          <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Wallet</span>
        </div>
        <div onClick={() => setActiveTab('Booking')} className="bg-white p-6 rounded-3xl flex flex-col items-center space-y-3 hover:bg-gray-50 cursor-pointer border border-gray-100 shadow-sm transition-colors">
          <Search size={28} className="text-blue-600" />
          <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest">Search</span>
        </div>
      </div>
    </div>
  );

  const BookingView = () => (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500 pb-32">
      <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('Dashboard')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Flight Search</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100 shadow-inner">
          <div className="space-y-5">
             <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm group">
                <p className="text-[9px] text-gray-400 font-black uppercase mb-2 tracking-widest">Origin</p>
                <div className="flex items-center space-x-3">
                   <MapPin size={16} className="text-[#C8102E]" />
                   <input 
                    type="text" 
                    placeholder="Entebbe (EBB)" 
                    className="w-full text-sm font-bold bg-transparent outline-none border-none p-0 focus:ring-0 text-gray-800"
                    value={searchQuery.from}
                    onChange={(e) => setSearchQuery({ ...searchQuery, from: e.target.value })}
                  />
                </div>
             </div>
             <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm group">
                <p className="text-[9px] text-gray-400 font-black uppercase mb-2 tracking-widest">Destination</p>
                <div className="flex items-center space-x-3">
                   <Plane size={16} className="text-blue-500 rotate-45" />
                   <input 
                    type="text" 
                    placeholder="Where to?" 
                    className="w-full text-sm font-bold bg-transparent outline-none border-none p-0 focus:ring-0 text-gray-800"
                    value={searchQuery.to}
                    onChange={(e) => setSearchQuery({ ...searchQuery, to: e.target.value })}
                  />
                </div>
             </div>
             <button className="w-full py-5 bg-[#C8102E] text-white font-black rounded-3xl shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs uppercase tracking-[0.2em]">
                <Search size={18} />
                <span>Search Flights</span>
             </button>
          </div>
        </div>

        <div className="px-2">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-black text-[10px] text-gray-400 uppercase tracking-widest">IATA NDC Dynamic Pricing</h3>
             <span className="text-[9px] bg-green-50 text-green-600 px-3 py-1 rounded-full font-black uppercase tracking-widest">AI Optimizer</span>
          </div>
          <div className="px-2">
            <input 
              type="range" min="0" max="100" 
              value={priceSensitivity}
              onChange={(e) => setPriceSensitivity(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C8102E] mb-4"
            />
            <div className="flex justify-between text-[9px] text-gray-400 font-black uppercase tracking-widest">
              <span>Business Priority</span>
              <span>Economy Value</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h4 className="font-black text-xs text-gray-800 uppercase px-2 tracking-widest">Available Segments</h4>
          {[
            { id: '1', time: '08:45', price: 420, label: 'Flex Plus', prob: 95, code: 'UR301' },
            { id: '2', time: '14:20', price: 380, label: 'Best Buy', prob: 92, recommended: true, code: 'UR202' },
            { id: '3', time: '21:00', price: 510, label: 'Standard', prob: 98, code: 'UR305' },
          ].map(option => (
            <div 
              key={option.id}
              onClick={() => handleBookingStart(option)}
              className={`bg-white p-6 rounded-[32px] border-2 transition-all cursor-pointer hover:scale-[1.02] shadow-sm relative overflow-hidden ${option.recommended ? 'border-[#FFB81C]' : 'border-gray-100'}`}
            >
              {option.recommended && (
                <div className="absolute top-0 right-0 bg-[#FFB81C] text-white px-4 py-1.5 rounded-bl-2xl text-[8px] font-black uppercase tracking-[0.2em]">Crane Recommend</div>
              )}
              <div className="flex justify-between items-center mb-4">
                 <p className="font-black text-lg text-gray-800 tracking-tight">{option.code} • {option.time}</p>
                 <p className="text-2xl font-black text-[#C8102E] tracking-tighter">${option.price}</p>
              </div>
              <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-2 text-[10px] text-gray-500 font-black uppercase tracking-widest">
                    <ShieldCheck size={14} className="text-green-500" />
                    <span>{option.label} • 32KG</span>
                 </div>
                 <div className="flex items-center space-x-1 text-[9px] font-black text-green-600 uppercase tracking-widest">
                    <Clock size={12} />
                    <span>{option.prob}% Reliable</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PassengerDetailsView = () => (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500 pb-32">
       <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('Booking')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Traveler Details</h2>
      </div>

      <div className="bg-blue-50/50 p-6 rounded-[32px] border border-blue-100 mb-8 flex items-start space-x-4">
         <div className="p-2 bg-white rounded-xl shadow-sm"><Globe size={20} className="text-blue-500" /></div>
         <div className="space-y-1">
            <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Intl. Travel Standards Check</p>
            <p className="text-[10px] text-blue-600 font-bold leading-relaxed">System validated: No transit visa required for Ugandan nationals for the EBB-NBO segment.</p>
         </div>
      </div>

      <div className="space-y-5">
         <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
               <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">First Name</label>
               <input 
                  type="text" 
                  className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
                  value={passenger.firstName}
                  onChange={(e) => setPassenger({...passenger, firstName: e.target.value})}
               />
            </div>
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
               <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Last Name</label>
               <input 
                  type="text" 
                  className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
                  value={passenger.lastName}
                  onChange={(e) => setPassenger({...passenger, lastName: e.target.value})}
               />
            </div>
         </div>
         <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
            <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Passport Number (ICAO Standard)</label>
            <input 
               type="text" 
               className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
               value={passenger.passportNumber}
               onChange={(e) => setPassenger({...passenger, passportNumber: e.target.value})}
            />
         </div>
         <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
            <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Nationality</label>
            <input 
               type="text" 
               className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
               value={passenger.nationality}
               onChange={(e) => setPassenger({...passenger, nationality: e.target.value})}
            />
         </div>

         <div className="pt-10">
            <button 
               onClick={() => setActiveTab('SeatSelection')}
               className="w-full py-5 bg-[#C8102E] text-white font-black rounded-3xl shadow-xl uppercase tracking-[0.2em] text-xs active:scale-95 transition-all"
            >
               Choose Your Seat
            </button>
         </div>
      </div>
    </div>
  );

  const SeatSelectionView = () => (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500 pb-32">
       <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('PassengerDetails')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Seat Selection</h2>
      </div>

      <div className="flex justify-center mb-8">
         <div className="bg-gray-100 p-6 rounded-[40px] w-64 border-2 border-gray-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-10 bg-gray-200 flex items-center justify-center">
               <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Cockpit / Front</p>
            </div>
            
            <div className="mt-10 space-y-6">
               {[1, 2, 3, 4, 5].map(row => (
                  <div key={row} className="flex justify-between items-center px-2">
                     <div className="flex space-x-2">
                        {['A', 'B'].map(col => {
                           const seatId = `${row}${col}`;
                           const isTaken = row === 2 && col === 'B';
                           return (
                              <button 
                                 key={col}
                                 disabled={isTaken}
                                 onClick={() => setSelectedSeat(seatId)}
                                 className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                                    isTaken ? 'bg-gray-300 text-gray-400 cursor-not-allowed' :
                                    selectedSeat === seatId ? 'bg-[#C8102E] text-white shadow-lg scale-110' :
                                    'bg-white border border-gray-200 text-gray-600 hover:border-[#C8102E]'
                                 }`}
                              >
                                 <Armchair size={14} />
                              </button>
                           );
                        })}
                     </div>
                     <span className="text-[10px] font-black text-gray-300">{row}</span>
                     <div className="flex space-x-2">
                        {['C', 'D'].map(col => {
                           const seatId = `${row}${col}`;
                           return (
                              <button 
                                 key={col}
                                 onClick={() => setSelectedSeat(seatId)}
                                 className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                                    selectedSeat === seatId ? 'bg-[#C8102E] text-white shadow-lg scale-110' :
                                    'bg-white border border-gray-200 text-gray-600 hover:border-[#C8102E]'
                                 }`}
                              >
                                 <Armchair size={14} />
                              </button>
                           );
                        })}
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm mb-10">
         <div className="flex items-center justify-between mb-4">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Selected Position</h4>
            <div className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-[9px] font-black uppercase flex items-center space-x-1">
               <Sparkles size={10} />
               <span>AI Preference Match</span>
            </div>
         </div>
         <p className="text-3xl font-black text-gray-800">{selectedSeat || '--'}</p>
         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Window Seat • Extra Legroom</p>
      </div>

      <button 
         disabled={!selectedSeat}
         onClick={() => setActiveTab('Payment')}
         className="w-full py-5 bg-[#C8102E] text-white font-black rounded-3xl shadow-xl uppercase tracking-[0.2em] text-xs active:scale-95 transition-all disabled:opacity-50"
      >
         Confirm Seat & Pay
      </button>
    </div>
  );

  const PaymentView = () => (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500 pb-32">
       <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('SeatSelection')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Checkout</h2>
      </div>

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl p-8 mb-8 relative overflow-hidden">
         <div className="flex justify-between items-center mb-10 relative z-10">
            <div className="flex items-center space-x-2">
               <ShieldIcon size={18} className="text-green-500" />
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">PCI-DSS Secured</p>
            </div>
            <p className="text-3xl font-black text-gray-800 tracking-tighter">${selectedFlight?.price}</p>
         </div>
         
         <div className="space-y-4 relative z-10">
            <button className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border-2 border-[#C8102E] shadow-sm">
               <div className="flex items-center space-x-4">
                  <CreditCardIcon size={20} className="text-[#C8102E]" />
                  <span className="text-sm font-black text-gray-800">**** 4242</span>
               </div>
               <CheckCircle2 size={18} className="text-[#C8102E]" />
            </button>
            <button className="w-full flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors">
               <div className="flex items-center space-x-4">
                  <Wallet size={20} className="text-yellow-600" />
                  <span className="text-sm font-bold text-gray-800">Mobile Money (MTN/Airtel)</span>
               </div>
               <ChevronRight size={18} className="text-gray-300" />
            </button>
         </div>
      </div>

      <div className="pt-6">
         <button 
            disabled={isProcessingPayment}
            onClick={() => {
               setIsProcessingPayment(true);
               setTimeout(() => {
                  setIsProcessingPayment(false);
                  setIsBookingSuccess(true);
                  setActiveTab('Booking');
               }, 2000);
            }}
            className="w-full py-5 bg-[#2C2C2C] text-white font-black rounded-3xl shadow-xl uppercase tracking-[0.2em] text-xs flex items-center justify-center space-x-3 disabled:opacity-50"
         >
            {isProcessingPayment ? (
               <>
                  {/* Fixed: RefreshCw is now imported from lucide-react */}
                  <RefreshCw size={16} className="animate-spin" />
                  <span>Issuing via Amadeus GDS...</span>
               </>
            ) : (
               <span>Finalize Payment</span>
            )}
         </button>
      </div>
    </div>
  );

  const TripsView = () => (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500 pb-32">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <button onClick={() => setActiveTab('Dashboard')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
          <h2 className="text-xl font-serif font-bold text-gray-800">My Journeys</h2>
        </div>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-2xl mb-10 border border-gray-200">
        <button 
          onClick={() => setTripsTab('Upcoming')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${tripsTab === 'Upcoming' ? 'bg-white text-[#C8102E] shadow-sm' : 'text-gray-400'}`}
        >
          Upcoming
        </button>
        <button 
          onClick={() => setTripsTab('Past')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${tripsTab === 'Past' ? 'bg-white text-[#C8102E] shadow-sm' : 'text-gray-400'}`}
        >
          Past Flights
        </button>
      </div>

      <div className="space-y-8">
        {MOCK_TRIPS.filter(t => t.status === tripsTab || (tripsTab === 'Past' && t.status === 'Past')).map((trip) => (
          <div key={trip.id} className="relative pl-12 before:content-[''] before:absolute before:left-5 before:top-6 before:bottom-[-32px] last:before:hidden before:w-[2px] before:bg-gray-100">
            <div className={`absolute left-0 top-2 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-xl ${trip.status === 'Upcoming' ? 'bg-[#C8102E] text-white animate-pulse' : 'bg-gray-200 text-gray-500'}`}>
              {trip.status === 'Upcoming' ? <Plane size={16} /> : <History size={16} />}
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
               <div className="flex justify-between items-center mb-4">
                  <p className={`text-[9px] font-black uppercase tracking-[0.2em] ${trip.status === 'Upcoming' ? 'text-[#C8102E]' : 'text-gray-400'}`}>
                    {trip.status} • {trip.flightNo}
                  </p>
                  <p className="text-[9px] font-black text-gray-400 uppercase">{trip.date}</p>
               </div>
               <p className="text-xl font-black text-gray-800 mb-4 tracking-tight">{trip.origin} <ArrowRight size={14} className="inline mx-2 text-gray-300" /> {trip.destination}</p>
               <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <div className="flex flex-col">
                    <p className="text-[8px] text-gray-400 font-black uppercase tracking-widest">Confirmation</p>
                    <p className="text-xs font-black text-gray-800">{trip.bookingRef}</p>
                  </div>
                  <button className="text-[9px] font-black text-[#C8102E] uppercase tracking-widest px-5 py-2.5 border border-red-50 rounded-xl bg-red-50/50 shadow-sm group-hover:bg-[#C8102E] group-hover:text-white transition-all">Manage Trip</button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const WalletView = () => (
    <div className="p-6 animate-in zoom-in-95 duration-300 pb-32">
      <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('Dashboard')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Crane Wallet</h2>
      </div>
      
      <div className="bg-gradient-to-br from-[#2C2C2C] to-[#4A4A4A] rounded-[44px] p-8 text-white mb-10 shadow-2xl relative overflow-hidden group">
         <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-1000"></div>
         <div className="relative z-10">
           <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] uppercase opacity-60 mb-2 tracking-[0.3em] font-black">Available Miles</p>
                <h3 className="text-5xl font-black tracking-tighter">{user.miles.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10"><Award className="text-[#FFB81C]" size={28} /></div>
           </div>
           <div className="flex justify-between items-end pt-8 border-t border-white/10">
              <div>
                 <p className="text-[9px] uppercase opacity-40 font-black tracking-[0.2em] mb-1">Status Tier</p>
                 <p className="text-sm font-black text-[#FFB81C] uppercase tracking-[0.2em]">{user.level} LEVEL</p>
              </div>
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10 cursor-pointer hover:bg-white/20 transition-all">
                <QrCode size={36} className="text-white opacity-80" />
              </div>
           </div>
         </div>
      </div>

      <div className="space-y-6">
         <h4 className="font-black text-[10px] uppercase text-gray-400 px-2 tracking-[0.3em]">Credits & Compensation</h4>
         <div className="space-y-4">
            <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm relative overflow-hidden">
               <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                     <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
                        <AlertTriangle size={24} />
                     </div>
                     <div>
                        <p className="font-black text-sm text-gray-800">Delay Voucher • $25</p>
                        <p className="text-[10px] text-gray-400 font-bold tracking-tight uppercase">UR202 Disruption</p>
                     </div>
                  </div>
                  <span className="text-[8px] font-black bg-orange-50 text-orange-600 px-2 py-1 rounded border border-orange-100">VALID</span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => alert("Converting $25 to 1,500 Miles via Crane Rewards API...")}
                    className="py-3.5 bg-gray-50 text-gray-800 text-[9px] font-black uppercase rounded-2xl border border-gray-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all tracking-widest"
                  >
                    Redeem Miles
                  </button>
                  <button 
                    onClick={() => alert("Refund request submitted to Amadeus/SAP GDS connector.")}
                    className="py-3.5 bg-gray-50 text-gray-800 text-[9px] font-black uppercase rounded-2xl border border-gray-100 hover:bg-red-50 hover:text-[#C8102E] hover:border-red-100 transition-all tracking-widest"
                  >
                    Request Refund
                  </button>
               </div>
            </div>
         </div>
         <button className="w-full py-5 bg-[#C8102E] text-white font-black rounded-3xl shadow-xl active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px] mt-6">Scan Receipt for Miles</button>
      </div>
    </div>
  );

  const ProfileView = () => (
    <div className="p-6 animate-in slide-in-from-bottom-4 duration-500 pb-32">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-xl font-serif font-bold text-gray-800">Profile</h2>
        <button onClick={() => { setIsEditingProfile(false); setActiveTab('Dashboard'); }} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="text-gray-400" size={20} /></button>
      </div>

      <div className="flex flex-col items-center mb-12">
         <div className="relative group mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-[#C8102E] p-1.5 shadow-2xl relative overflow-hidden transition-transform group-hover:scale-105 duration-500">
               <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="Avatar" />
            </div>
            <div className="absolute bottom-1.5 right-1.5 bg-[#FFB81C] p-2.5 rounded-full border-4 border-white shadow-lg">
               <Award size={18} className="text-[#C8102E]" />
            </div>
         </div>
         
         {!isEditingProfile ? (
           <div className="text-center">
             <h3 className="text-3xl font-black text-gray-800 tracking-tight">{user.name}</h3>
             <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mt-2">{user.level} Member • {user.location}</p>
             <button 
                onClick={() => setIsEditingProfile(true)}
                className="mt-6 flex items-center space-x-2 text-[10px] font-black uppercase text-[#C8102E] tracking-[0.2em] border-2 border-red-50 px-6 py-3 rounded-2xl bg-white hover:bg-red-50 hover:border-red-100 transition-all mx-auto shadow-sm"
              >
                <Edit2 size={12} />
                <span>Modify Profile</span>
              </button>
           </div>
         ) : (
           <div className="w-full space-y-5 animate-in fade-in zoom-in-95">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-inner">
                <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
                  value={editUser.name}
                  onChange={(e) => setEditUser({...editUser, name: e.target.value})}
                />
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-inner">
                <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Email</label>
                <div className="flex items-center space-x-3">
                  <Mail size={14} className="text-gray-400" />
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0 text-gray-800"
                    value={editUser.email}
                    onChange={(e) => setEditUser({...editUser, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex space-x-3 pt-6">
                 <button onClick={() => setIsEditingProfile(false)} className="flex-1 py-4 bg-white text-gray-400 border-2 border-gray-100 font-black text-[10px] uppercase tracking-widest rounded-2xl">Cancel</button>
                 <button onClick={handleSaveProfile} className="flex-1 py-4 bg-[#C8102E] text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl flex items-center justify-center space-x-2">
                    <Save size={14} />
                    <span>Confirm</span>
                 </button>
              </div>
           </div>
         )}
      </div>

      {!isEditingProfile && (
        <div className="space-y-3">
          <div className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-all">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-50 rounded-xl"><Award className="text-blue-500" size={20} /></div>
                <span className="text-xs font-black text-gray-700 uppercase tracking-widest">Rewards Program</span>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
          </div>
          <div className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-all">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-green-50 rounded-xl"><CreditCardIcon className="text-green-500" size={20} /></div>
                <span className="text-xs font-black text-gray-700 uppercase tracking-widest">Saved Payments</span>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
          </div>
          <div className="pt-10">
              <button className="w-full py-5 bg-gray-50 text-[#C8102E] font-black text-[10px] uppercase tracking-widest rounded-2xl border border-red-50 hover:bg-red-50 transition-colors flex items-center justify-center space-x-2">
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
          </div>
        </div>
      )}
    </div>
  );

  const DisruptionView = () => (
    <div className="p-6 animate-in slide-in-from-bottom-4 duration-500 pb-32">
      <div className="flex items-center mb-8">
        <button onClick={() => setActiveTab('Dashboard')} className="mr-4 text-gray-400 p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-xl font-serif font-bold text-gray-800">Crane Guard</h2>
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-[40px] p-8 mb-10 shadow-sm relative overflow-hidden">
         <div className="absolute top-0 right-0 w-24 h-24 bg-orange-100/50 rounded-full blur-2xl -mr-8 -mt-8"></div>
         <div className="flex items-start space-x-5 relative z-10">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-orange-100 text-[#CC5500]"><AlertTriangle size={24} /></div>
            <div>
               <p className="font-black text-gray-800 mb-2 uppercase text-sm tracking-tight">Active Warning: 70% RISK</p>
               <p className="text-[11px] text-gray-600 leading-relaxed font-bold">Crane AI predicts a 45min delay for UR202 due to Entebbe terminal congestion. We've pre-validated rebooking slots.</p>
            </div>
         </div>
      </div>

      <h4 className="font-black text-[10px] uppercase text-gray-400 mb-6 px-2 tracking-[0.3em]">AI-Powered Re-routes</h4>
      <div className="space-y-4">
         <div className="bg-white p-8 rounded-[40px] border-2 border-[#C8102E] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 bg-[#C8102E] text-white px-5 py-2 rounded-bl-3xl text-[9px] font-black uppercase tracking-widest shadow-lg">Pre-Cleared</div>
            <div className="flex justify-between mb-6">
               <div>
                  <p className="font-black text-2xl text-gray-800 tracking-tighter">UR204 • 15:30</p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.1em] mt-1">Direct Segment • G12</p>
               </div>
               <div className="text-right">
                  <p className="text-[10px] text-green-600 font-black uppercase tracking-widest bg-green-50 px-2 py-1 rounded">98% RELIABLE</p>
               </div>
            </div>
            <div className="flex items-center space-x-3 text-[10px] text-gray-500 mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-100 font-bold">
               <span className="shrink-0 p-1.5 bg-blue-100 text-blue-600 rounded-lg"><Info size={14} /></span>
               <span>Passport Sync: Amadeus verified no visa required for this re-route.</span>
            </div>
            <button onClick={() => { setIsBookingSuccess(true); setActiveTab('Booking'); }} className="w-full py-4 bg-[#C8102E] text-white font-black rounded-2xl text-[10px] shadow-xl uppercase tracking-widest active:scale-95 transition-all">Accept Re-route</button>
         </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen pb-24 relative overflow-hidden shadow-2xl font-sans text-gray-800">
      {/* Top Banner - Context Aware */}
      <div className={`transition-all duration-700 ${
        activeTab === 'Disruption' ? 'bg-[#CC5500]' : 
        activeTab === 'Profile' ? 'bg-[#2C2C2C]' : 
        (activeTab === 'Payment' || activeTab === 'SeatSelection' || activeTab === 'PassengerDetails') ? 'bg-[#2C2C2C]' :
        'bg-[#C8102E]'
      } h-56 rounded-b-[64px] p-8 text-white relative shadow-2xl`}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center p-2 shadow-xl rotate-[-5deg]">
              <img src="https://picsum.photos/seed/ua/100/100" alt="UA" className="rounded-xl" />
            </div>
            <span className="font-serif font-black text-2xl tracking-tight">UA Platform</span>
          </div>
          <div className="flex space-x-4 items-center">
            <LanguageSwitcher />
            <div className="relative cursor-pointer hover:scale-110 transition-all p-2.5 bg-white/10 rounded-2xl border border-white/10">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-3 h-3 bg-[#FFB81C] rounded-full border-[3px] border-[#C8102E]"></span>
            </div>
          </div>
        </div>
        
        <h1 className="font-serif text-3xl font-bold mb-3 animate-in slide-in-from-left-4 tracking-tight">
          {activeTab === 'Booking' ? 'New Journey' : 
           activeTab === 'PassengerDetails' ? 'Travelers' :
           activeTab === 'SeatSelection' ? 'Your Seat' :
           activeTab === 'Payment' ? 'Checkout' :
           activeTab === 'Disruption' ? 'Crane Shield' : 
           activeTab === 'Profile' ? 'Profile' : `Hello, ${user.name.split(' ')[0]}`}
        </h1>
        <div className="flex items-center text-white/70 text-[10px] font-black uppercase tracking-[0.2em]">
          <MapPin size={12} className="mr-2 text-[#FFB81C]" />
          <span>EBB Terminal • {user.level} Level</span>
        </div>
      </div>

      {/* Main View Router */}
      <main className="min-h-[500px]">
        {activeTab === 'Dashboard' && <DashboardView />}
        {activeTab === 'Booking' && <BookingView />}
        {activeTab === 'PassengerDetails' && <PassengerDetailsView />}
        {activeTab === 'SeatSelection' && <SeatSelectionView />}
        {activeTab === 'Payment' && <PaymentView />}
        {activeTab === 'Trips' && <TripsView />}
        {activeTab === 'Wallet' && <WalletView />}
        {activeTab === 'Disruption' && <DisruptionView />}
        {activeTab === 'Profile' && <ProfileView />}
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md h-28 bg-white/95 backdrop-blur-xl border-t border-gray-100 flex items-center justify-around px-10 z-[120] shadow-[0_-15px_50px_rgba(0,0,0,0.1)] rounded-t-[48px]">
        {[
          { icon: Search, label: 'Book', view: 'Booking' as SubView },
          { icon: Map, label: 'Trips', view: 'Trips' as SubView },
          { icon: CreditCard, label: 'Wallet', view: 'Wallet' as SubView },
          { icon: MessageSquare, label: 'Concierge', view: 'Dashboard' as SubView },
          { icon: UserIcon, label: 'Account', view: 'Profile' as SubView }
        ].map((item) => {
          const isActive = (activeTab === item.view || 
                           (item.view === 'Booking' && (activeTab === 'PassengerDetails' || activeTab === 'Payment' || activeTab === 'SeatSelection')));
          return (
            <div 
              key={item.label}
              onClick={() => setActiveTab(item.view)}
              className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
                isActive ? 'text-[#C8102E] scale-110' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <div className={`p-3 rounded-2xl transition-all duration-300 ${isActive ? 'bg-red-50 shadow-inner' : 'bg-transparent'}`}>
                <item.icon size={22} strokeWidth={isActive ? 3 : 2} />
              </div>
              <span className={`text-[8px] font-black mt-1.5 uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-60'}`}>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
