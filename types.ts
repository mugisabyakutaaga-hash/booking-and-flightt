
export enum ViewMode {
  SMART_SERVE = 'SMART_SERVE',
  AERO_OPS = 'AERO_OPS'
}

export interface Flight {
  id: string;
  flightNo: string;
  origin: string;
  destination: string;
  departureTime: string;
  status: 'On-Time' | 'At-Risk' | 'Delayed';
  gate: string;
  delayProbability: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: 'Email' | 'WhatsApp' | 'SMS';
  level: 'Silver' | 'Gold' | 'Platinum';
  miles: number;
  avatar: string;
  location: string;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  passportNumber: string;
  nationality: string;
}

export interface Trip {
  id: string;
  flightNo: string;
  origin: string;
  destination: string;
  date: string;
  status: 'Upcoming' | 'Past' | 'Cancelled';
  seat?: string;
  bookingRef?: string;
}

export interface TurnaroundTask {
  id: string;
  name: string;
  start: number; // minutes from arrival
  duration: number;
  status: 'pending' | 'in-progress' | 'complete' | 'delayed';
  dependencies?: string[];
}

export interface GSEEquipment {
  id: string;
  type: string;
  status: 'Ready' | 'In-Use' | 'Maintenance';
  reliability: number;
}

export interface CrewMember {
  id: string;
  name: string;
  role: 'Pilot' | 'Co-Pilot' | 'Cabin Crew';
  fatigueScore: number;
  dutyHoursRemaining: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'card' | 'voice';
  metadata?: any;
}
