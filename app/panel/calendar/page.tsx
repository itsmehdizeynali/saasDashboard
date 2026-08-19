"use client"

import Loading from "@/components/generic/loading";
import PanelCalendarPage from "@/components/panel/calendar/page";
import { dashboardCalendarService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";

export default function Calendar() {
  const {data,isLoading} =useQuery({
    queryKey:["calendar"],
    queryFn:dashboardCalendarService,
  }) 

  if(!data||isLoading){
    return <Loading/>
  }
  return <PanelCalendarPage data={data}/>;
}









// import React from 'react';
// // import { Calendar as CalendarIcon, Clock, AlertCircle, User, Info } from 'lucide-react';
// import clsx from 'clsx';

// // نمونه دیتایی که قبلاً با هم طراحی کردیم
// const mockEvents = [
//   {
//     id: "event_01",
//     title: "US NFP Report (High Impact)",
//     date: "2024-03-05T13:30:00Z",
//     type: "ECONOMIC_NEWS",
//     description: "گزارش اشتغال بخش غیرکشاورزی آمریکا",
//     isSystemEvent: true
//   },
//   {
//     id: "event_02",
//     title: "پایان چالش 10K",
//     date: "2024-03-10T23:59:59Z",
//     type: "CHALLENGE_DEADLINE",
//     description: "آخرین مهلت برای رسیدن به تارگت سود",
//     isSystemEvent: true
//   },
//   {
//     id: "event_03",
//     title: "بررسی استراتژی هفتگی",
//     date: "2024-03-06T18:00:00Z",
//     type: "PERSONAL",
//     description: "تحلیل معاملات هفته گذشته",
//     isSystemEvent: false
//   }
// ];

// export default function CalendarSection() {
//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 min-h-screen text-slate-200">
      
//       {/* بخش تقویم ماهانه (سمت چپ) */}
//       <div className="lg:col-span-2 bg-[#1e293b] rounded-2xl p-6 shadow-xl border border-slate-700">
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-2xl font-bold flex items-center gap-2">
//             {/* <CalendarIcon className="text-blue-400" /> */}
//             March 2024
//           </h2>
//           <div className="flex gap-2">
//             <button className="p-2 hover:bg-slate-700 rounded-lg border border-slate-600 transition-all">{"<"}</button>
//             <button className="p-2 hover:bg-slate-700 rounded-lg border border-slate-600 transition-all">{">"}</button>
//           </div>
//         </div>

//         {/* گرید روزهای هفته */}
//         <div className="grid grid-cols-7 gap-2 mb-2 text-center text-slate-500 font-medium">
//           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
//         </div>

//         {/* گرید روزها (نمونه ساده شده) */}
//         <div className="grid grid-cols-7 gap-2">
//           {Array.from({ length: 31 }).map((_, i) => {
//             const day = i + 1;
//             const hasEvent = [5, 6, 10].includes(day); // روزهایی که دیتا داریم
            
//             return (
//               <div 
//                 key={i} 
//                 className={clsx(
//                   "h-24 border border-slate-700 rounded-xl p-2 cursor-pointer transition-all hover:bg-slate-700 relative",
//                   day === 5 ? "bg-red-500/10 border-red-500/50" : "bg-slate-800/40"
//                 )}
//               >
//                 <span className="text-sm font-bold">{day}</span>
//                 {hasEvent && (
//                   <div className="mt-1 flex flex-col gap-1">
//                     <div className={clsx(
//                       "h-1.5 w-full rounded-full",
//                       day === 5 ? "bg-red-500" : day === 10 ? "bg-orange-500" : "bg-blue-500"
//                     )} />
//                     <span className="text-[10px] truncate hidden sm:block">
//                       {day === 5 ? "NFP Report" : day === 10 ? "Deadline" : "Strategy"}
//                     </span>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* بخش لیست رویدادها (سمت راست) */}
//       <div className="flex flex-col gap-4">
//         <h3 className="text-xl font-bold mb-2">Upcoming Events</h3>
//         {mockEvents.map((event) => (
//           <div 
//             key={event.id} 
//             className="bg-[#1e293b] p-4 rounded-xl border-l-4 border-slate-700 hover:translate-x-1 transition-transform cursor-pointer shadow-md"
//             style={{ borderLeftColor: event.type === 'ECONOMIC_NEWS' ? '#ef4444' : event.type === 'CHALLENGE_DEADLINE' ? '#f97316' : '#3b82f6' }}
//           >
//             <div className="flex justify-between items-start mb-2">
//               <span className={clsx(
//                 "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
//                 event.type === 'ECONOMIC_NEWS' ? "bg-red-500/20 text-red-400" : "bg-blue-500/20 text-blue-400"
//               )}>
//                 {event.type.replace('_', ' ')}
//               </span>
//               {/* {event.isSystemEvent ? <Info size={14} className="text-slate-500" /> : <User size={14} className="text-slate-500" />} */}
//             </div>
//             <h4 className="font-bold text-sm mb-1">{event.title}</h4>
//             <div className="flex items-center gap-2 text-xs text-slate-400">
//               {/* <Clock size={12} /> */}
//               {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//             </div>
//             <p className="text-xs text-slate-500 mt-2 line-clamp-1">{event.description}</p>
//           </div>
//         ))}
        
//         <button className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-blue-900/20">
//           + Add New Event
//         </button>
//       </div>

//     </div>
//   );
// }