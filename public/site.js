(() => {
  const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#primary-nav');
  const setMenu=open=>{if(!menu||!nav)return;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?menu.dataset.menuClose:menu.dataset.menuOpen);nav.classList.toggle('open',open)};
  menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
  document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.body.classList.add('motion');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:0.1});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }
  const form=document.querySelector('#consult-form');
  if(!form)return;
  const interest=form.querySelector('#interest'), incoming=new URLSearchParams(location.search).get('interest');
  if(incoming&&Array.from(interest.options).some(o=>o.value===incoming))interest.value=incoming;
  const prepared=form.querySelector('#prepared'), messageBox=form.querySelector('#prepared-text'), status=form.querySelector('#form-status');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const fields=[...form.querySelectorAll('input,select,textarea:not([readonly])')];
    const message=fields.map(f=>{
      const label=form.querySelector('label[for="'+f.id+'"]')?.textContent||f.name;
      const val=f.tagName==='SELECT'?f.options[f.selectedIndex].textContent:f.value.trim();
      return val?label+': '+val:null;
    }).filter(Boolean).join('\n\n');
    messageBox.value=message;prepared.hidden=false;status.textContent=form.dataset.prepared;
    const mail='mailto:'+form.dataset.recipient+'?subject='+encodeURIComponent(form.dataset.subject)+'&body='+encodeURIComponent(message);
    window.location.href=mail;
    prepared.scrollIntoView({block:'nearest'});
  });
  form.querySelector('#copy-message').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(messageBox.value);status.textContent=form.dataset.copied}catch{messageBox.focus();messageBox.select();status.textContent=form.dataset.copyFailed}
  });
})();
