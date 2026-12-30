// Phones: while the keyboard is open, fit the call into the space above it. Also notes very large text.
export function watchViewport(){
  const root=document.documentElement, vv=window.visualViewport
  const fit=()=>{
    root.classList.toggle('big-text',parseFloat(getComputedStyle(root).fontSize)>22)
    const field=document.activeElement?.matches('input:not([type=radio])') && document.activeElement
    const open=!!(vv && field && vv.scale<1.05 && vv.height<window.innerHeight-120)
    root.classList.toggle('keyboard',open)
    if(!open) return
    root.style.setProperty('--vh',vv.height+'px'); root.style.setProperty('--vt',vv.offsetTop+'px')
    ;(field.closest('.reply-row')||field).scrollIntoView({block:'nearest'})
  }
  fit()
  vv?.addEventListener('resize',fit); vv?.addEventListener('scroll',fit)
  window.addEventListener('resize',fit)
  document.addEventListener('focusin',fit); document.addEventListener('focusout',()=>setTimeout(fit,100))
}
