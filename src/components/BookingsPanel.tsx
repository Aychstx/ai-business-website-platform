import { useState } from 'react';
import type { Booking } from '../lib/types';
import { isDoubleBooked } from '../lib/business';
import { Badge, SectionTitle } from './ui';
export default function BookingsPanel({bookings,setBookings}:{bookings:Booking[];setBookings:(b:Booking[])=>void}){
 const [client,setClient]=useState(''); const [date,setDate]=useState('2027-01-04'); const [time,setTime]=useState('11:00'); const [error,setError]=useState('');
 const submit=(e:React.FormEvent)=>{e.preventDefault();if(!client.trim())return;if(isDoubleBooked(bookings,date,time)){setError(`Double-booking prevented: ${date} at ${time} is already taken.`);return;}setError('');setBookings([{id:'b'+Date.now(),client,service:'Free Consultation',date,time,status:'Pending',phone:'+92 300 0000000'},...bookings]);setClient('');};
 return <div><SectionTitle title="Bookings" sub="Consultations and discovery calls with double-booking prevention built in."/>
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{bookings.map(b=><div key={b.id} className="card"><div className="flex justify-between"><h3 className="font-extrabold text-[#172333]">{b.client}</h3><Badge text={b.status}/></div>
 <p className="text-sm">{b.service}<br/>{b.date} at {b.time}</p><div className="mt-3 flex gap-2">
 {b.status==='Pending'&&<button className="btn-primary" onClick={()=>setBookings(bookings.map(x=>x.id===b.id?{...x,status:'Confirmed'}:x))}>Confirm</button>}
 {b.status==='Confirmed'&&<button className="btn-soft" onClick={()=>setBookings(bookings.map(x=>x.id===b.id?{...x,status:'Completed'}:x))}>Complete</button>}
 {b.status!=='Cancelled'&&b.status!=='Completed'&&<button className="btn-soft" onClick={()=>setBookings(bookings.map(x=>x.id===b.id?{...x,status:'Cancelled'}:x))}>Cancel</button>}</div></div>)}</div>
 <form className="card mt-4 grid gap-3 sm:grid-cols-4" onSubmit={submit}><input className="input" placeholder="Client name" value={client} onChange={e=>setClient(e.target.value)}/><input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)}/><input className="input" type="time" value={time} onChange={e=>setTime(e.target.value)}/><button className="btn-primary">Book consultation</button></form>
 {error&&<p className="mt-3 rounded-xl bg-red-100 p-3 font-bold text-red-800">{error}</p>}</div>;
}
