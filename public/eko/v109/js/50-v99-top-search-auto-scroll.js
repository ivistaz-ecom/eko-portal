
(function(){
  const narrow=()=>matchMedia('(max-width:900px)').matches;
  const selectors='#main .hs47 .hs47-top .ts-l,#main .hs47 .hz-top .ts-l,#main .hz-top .ts-l';
  function setup(el){
    if(el.dataset.v99Marquee==='1')return;
    const originals=[...el.children].filter(n=>!n.hasAttribute('data-v99-copy'));
    if(originals.length<2)return;
    const track=document.createElement('div');track.className='v99-ts-track';
    originals.forEach(n=>track.appendChild(n));
    originals.forEach(n=>{
      const c=n.cloneNode(true);c.setAttribute('data-v99-copy','1');c.setAttribute('aria-hidden','true');
      c.removeAttribute('id');c.disabled=true;c.tabIndex=-1;track.appendChild(c);
    });
    el.appendChild(track);el.dataset.v99Marquee='1';
    const duration=Math.max(18,originals.reduce((sum,n)=>sum+n.getBoundingClientRect().width+8,0)/34);
    track.style.setProperty('--v99-ts-duration',duration+'s');
    const pause=()=>{el.classList.add('v99-ts-paused');clearTimeout(el._v99Resume);el._v99Resume=setTimeout(()=>el.classList.remove('v99-ts-paused'),3500);};
    ['touchstart','pointerdown','focusin'].forEach(ev=>el.addEventListener(ev,pause,{passive:true}));
  }
  function teardown(el){
    if(el.dataset.v99Marquee!=='1')return;
    const track=el.querySelector('.v99-ts-track');if(track){[...track.children].filter(n=>!n.hasAttribute('data-v99-copy')).forEach(n=>el.insertBefore(n,track));track.remove();}
    delete el.dataset.v99Marquee;el.classList.remove('v99-ts-paused');
  }
  function scan(){
    document.querySelectorAll(selectors).forEach(el=>narrow()?setup(el):teardown(el));
  }
  const obs=new MutationObserver(()=>{if(!window._v99TsScan){window._v99TsScan=setTimeout(()=>{window._v99TsScan=0;scan();},100);}});
  if(document.body)obs.observe(document.body,{childList:true,subtree:true});
  addEventListener('resize',scan);addEventListener('hashchange',scan);addEventListener('load',scan);
  scan();setTimeout(scan,500);
})();
