export interface Service { id: string; name: string; category: string; price: number; duration: string; bookings: number; rating: number; status: 'Active' | 'Paused'; }
export interface Project { id: string; title: string; client: string; category: string; result: string; value: number; status: 'Live' | 'In Progress' | 'Featured'; }
export interface Lead { id: string; name: string; business: string; service: string; budget: number; source: string; stage: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost'; urgency: number; phone: string; }
export interface Booking { id: string; client: string; service: string; date: string; time: string; status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled'; phone: string; }
export interface Invoice { id: string; client: string; service: string; amount: number; paid: number; due: string; method: 'EasyPaisa' | 'Bank' | 'Card' | 'Cash'; }
export interface WaLog { id: string; to: string; template: string; at: string; }
