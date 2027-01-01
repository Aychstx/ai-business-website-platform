import type { Booking, Invoice, Lead, Project, Service } from './types';
// Sample data is clearly labelled in the UI. No live payment, booking or WhatsApp API is claimed.
export const seedServices: Service[] = [
  { id:'s1', name:'Business Website — Full-Stack', category:'Web Development', price:80000, duration:'2–3 weeks', bookings:14, rating:4.9, status:'Active' },
  { id:'s2', name:'E-commerce Store', category:'Web Development', price:150000, duration:'3–5 weeks', bookings:8, rating:4.8, status:'Active' },
  { id:'s3', name:'AI Web Application', category:'AI Solutions', price:250000, duration:'4–6 weeks', bookings:5, rating:5.0, status:'Active' },
  { id:'s4', name:'Landing Page That Converts', category:'Web Development', price:25000, duration:'5–7 days', bookings:21, rating:4.7, status:'Active' },
  { id:'s5', name:'Portfolio Website', category:'Web Development', price:40000, duration:'1–2 weeks', bookings:17, rating:4.9, status:'Active' },
  { id:'s6', name:'Website Maintenance & Support', category:'Support', price:15000, duration:'Monthly', bookings:11, rating:4.8, status:'Active' },
  { id:'s7', name:'Bug Fixes & Speed Optimisation', category:'Support', price:3000, duration:'1–3 days', bookings:26, rating:4.6, status:'Paused' },
];
export const seedProjects: Project[] = [
  { id:'p1', title:'AI SaaS Platform', client:'Subscription startup (sample)', category:'SaaS', result:'Tenants, billing and CRM in one dashboard', value:150000, status:'Featured' },
  { id:'p2', title:'AI Healthcare Portal', client:'Clinic group (sample)', category:'Healthcare', result:'Patients, reports, billing and pharmacy unified', value:150000, status:'Live' },
  { id:'p3', title:'AI B2B Platform', client:'Wholesale distributor (sample)', category:'B2B', result:'RFQs, orders and payments digitised', value:120000, status:'Live' },
  { id:'p4', title:'AI Automation Platform', client:'Automation agency (sample)', category:'AI Automation', result:'Workflows saving 543 team hours', value:130000, status:'Featured' },
  { id:'p5', title:'Real Estate Operating System', client:'Property agency (sample)', category:'Real Estate', result:'Leads, visits and deals pipeline', value:100000, status:'Live' },
  { id:'p6', title:'Corporate Business Website', client:'Services company (sample)', category:'Business Website', result:'Enquiries doubled after relaunch', value:80000, status:'In Progress' },
];
export const seedLeads: Lead[] = [
  { id:'l1', name:'Ahmed Khan', business:'Khan Textiles, Lahore', service:'E-commerce Store', budget:150000, source:'Website', stage:'Proposal', urgency:90, phone:'+92 300 0000001' },
  { id:'l2', name:'Fatima Noor', business:'Noor Clinic, Islamabad', service:'AI Web Application', budget:250000, source:'LinkedIn', stage:'Qualified', urgency:85, phone:'+92 300 0000002' },
  { id:'l3', name:'Bilal Aslam', business:'Aslam Properties, Rawalpindi', service:'Business Website', budget:80000, source:'WhatsApp', stage:'Contacted', urgency:70, phone:'+92 300 0000003' },
  { id:'l4', name:'Sara Malik', business:'Malik Academy, Karachi', service:'LMS Platform', budget:120000, source:'Website', stage:'New', urgency:95, phone:'+92 300 0000004' },
  { id:'l5', name:'Usman Tariq', business:'Tariq Foods, Faisalabad', service:'Landing Page', budget:25000, source:'Instagram', stage:'Won', urgency:60, phone:'+92 300 0000005' },
  { id:'l6', name:'Hira Shah', business:'Shah Salon, Multan', service:'Portfolio Website', budget:40000, source:'Website', stage:'New', urgency:55, phone:'+92 300 0000006' },
];
export const seedBookings: Booking[] = [
  { id:'b1', client:'Ahmed Khan', service:'Free Consultation', date:'2027-01-02', time:'11:00', status:'Confirmed', phone:'+92 300 0000001' },
  { id:'b2', client:'Fatima Noor', service:'Project Discovery Call', date:'2027-01-02', time:'14:00', status:'Confirmed', phone:'+92 300 0000002' },
  { id:'b3', client:'Sara Malik', service:'Free Consultation', date:'2027-01-03', time:'10:00', status:'Pending', phone:'+92 300 0000004' },
  { id:'b4', client:'Bilal Aslam', service:'Website Review', date:'2027-01-03', time:'16:00', status:'Confirmed', phone:'+92 300 0000003' },
  { id:'b5', client:'Usman Tariq', service:'Handover Session', date:'2026-12-31', time:'12:00', status:'Completed', phone:'+92 300 0000005' },
];
export const seedInvoices: Invoice[] = [
  { id:'INV-2026-201', client:'Usman Tariq', service:'Landing Page', amount:25000, paid:25000, due:'2026-12-30', method:'EasyPaisa' },
  { id:'INV-2026-202', client:'Khan Textiles', service:'E-commerce Store (50% advance)', amount:75000, paid:75000, due:'2027-01-05', method:'Bank' },
  { id:'INV-2026-203', client:'Noor Clinic', service:'AI Web Application (advance)', amount:100000, paid:40000, due:'2027-01-08', method:'Bank' },
  { id:'INV-2026-204', client:'Aslam Properties', service:'Business Website', amount:80000, paid:0, due:'2026-12-28', method:'EasyPaisa' },
  { id:'INV-2026-205', client:'Malik Academy', service:'Maintenance & Support', amount:15000, paid:15000, due:'2027-01-01', method:'EasyPaisa' },
];
