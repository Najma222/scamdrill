// Phones open the keyboard only when a ready text box is focused inside the tap itself, so call this straight from the tap.
export function focusField(field){
  if(!field) return
  field.focus({preventScroll:true}); show(field)
}
// A box in the pinned bar is always in view, so the caller's words are shown instead of scrolling to it.
export function show(field){
  const bar=field.closest('.ways-bar')
  if(bar && getComputedStyle(bar).position==='sticky') field.closest('.talk').scrollTop=0
  else (field.closest('.reply-row')||field).scrollIntoView({block:'nearest'})
}

// Phones: while the keyboard is open, fit the call into the space above it. Also notes very large text.
export function watchViewport(){
  const root=document.documentElement, vv=window.visualViewport
  // Some phone browsers shrink the page itself for the keyboard, so compare with the tallest it has been at this width.
  const touch=window.matchMedia('(pointer:coarse)')
  let width=0, tallest=0
  const fit=()=>{
    if(width!==window.innerWidth){ width=window.innerWidth; tallest=0 }
    tallest=Math.max(tallest,window.innerHeight)
    root.classList.toggle('big-text',parseFloat(getComputedStyle(root).fontSize)>22)
    const field=document.activeElement?.matches('input:not([type=radio])') && document.activeElement
    const open=!!(vv && field && vv.scale<1.05 && vv.height<(touch.matches ? tallest : window.innerHeight)-120)
    root.classList.toggle('keyboard',open)
    if(!open) return
    root.style.setProperty('--vh',vv.height+'px'); root.style.setProperty('--vt',vv.offsetTop+'px')
    show(field)
  }
  fit()
  vv?.addEventListener('resize',fit); vv?.addEventListener('scroll',fit)
  window.addEventListener('resize',fit)
  document.addEventListener('focusin',fit); document.addEventListener('focusout',()=>setTimeout(fit,100))
}
