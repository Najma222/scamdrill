// Decorative only: always place next to a visible text label.
const paths={
 back:<path d="M15 5l-7 7 7 7"/>,
 home:<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>,
 globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></>,
 next:<path d="M9 5l7 7-7 7"/>,
 shield:<><path d="M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/></>,
 check:<path d="M5 12.500l4.500 4.500L19 7.500"/>,
 sound:<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/>}
export default function Icon({name}){
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}
