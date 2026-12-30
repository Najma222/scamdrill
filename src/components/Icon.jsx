// Decorative only: always place next to a visible text label.
const paths={
 back:<path d="M15 5l-7 7 7 7"/>,
 home:<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>,
 globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></>,
 next:<path d="M9 5l7 7-7 7"/>,
 phone:<path d="M6 3h3l2 5-2.500 1.500a12 12 0 006 6L16 13l5 2v3a3 3 0 01-3 3A15 15 0 013 6a3 3 0 013-3z"/>,
 hangup:<path d="M2 14c5-6 15-6 20 0l-2.500 3-4.500-2v-3a12 12 0 00-6 0v3l-4.500 2z"/>,
 eye:<><path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/></>,
 alert:<path d="M12 4l9 16H3zM12 10v4M12 17v.1"/>,
 mute:<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>,
 replay:<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>,
 type:<path d="M4 20h16M6 16l1-4L16 3l3 3-9 9z"/>,
 mic:<path d="M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5 11.500a7 7 0 0014 0M12 18.500V22M8.500 22h7"/>,
 wait:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/></>,
 // Home list, named after the call ids
 ration:<path d="M3 11h18a9 9 0 01-18 0zM8 21h8M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>,
 police:<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9M8 5.300l8 4.500"/>,
 kyc:<path d="M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18"/>,
 upi:<path d="M7 5h10M7 9h10M7 5h3c5 0 5 8 0 8H7l7 7"/>,
 power:<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>,
 job:<path d="M3 8h18v11H3zM9 8V5h6v3M3 13h18M12 12v2"/>,
 check:<path d="M5 12.500l4.500 4.500L19 7.500"/>,
 sound:<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/>}
export default function Icon({name}){
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}
