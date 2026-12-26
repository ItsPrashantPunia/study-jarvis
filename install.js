(() => {
  let deferred;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferred = event;
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(err => console.warn('Study Jarvis installation cache:',err.message));
  }
  const init = () => {
    if (standalone()) return;
    const style=document.createElement('style');
    style.textContent=`
    #sj-install{position:fixed;right:16px;bottom:16px;z-index:90;border:1px solid #9a8ee060;background:#252138;color:#f6f1ff;padding:11px 15px;border-radius:15px;box-shadow:0 7px 25px #0005;font:600 13px system-ui;cursor:pointer;transition:transform .18s,background .18s}
    #sj-install:hover{transform:translateY(-2px) scale(1.035);background:#37304e}
    #sj-install-help{width:min(420px,calc(100vw - 32px));padding:22px;border:1px solid #52506a;background:#1b1b27;color:#f5f3ff;border-radius:18px;font:14px/1.55 system-ui;box-shadow:0 24px 80px #000a}
    #sj-install-help::backdrop{background:#080810b0}
    #sj-install-help h2{font-size:20px;margin:0 0 6px}
    #sj-install-help button{background:#b09aff;color:#171225;border:0;border-radius:8px;padding:8px 15px;font:600 14px system-ui;cursor:pointer}
    @media(display-mode:standalone){#sj-install{display:none!important}}
    @media(prefers-reduced-motion:reduce){#sj-install{transition:none}}
    `;
    document.head.append(style);
    const button=document.createElement('button');
    button.id='sj-install'; button.type='button'; button.textContent='↓ Install app';
    button.setAttribute('aria-label','Install Study Jarvis');
    const dialog=document.createElement('dialog'); dialog.id='sj-install-help';
    dialog.innerHTML='<h2>Install Study Jarvis</h2><p>Use the browser’s trusted install option. Your app uses the same Google account and cloud progress.</p><p><b>Windows:</b> In Edge or Chrome, open the browser menu and choose Apps / Install Study Jarvis, or select the install icon in the address bar.</p><p><b>Android:</b> In Chrome, tap ⋮, then Add to Home screen / Install app.</p><p>No APK or EXE sideloading required.</p><form method="dialog"><button>Got it</button></form>';
    document.body.append(button,dialog);
    button.addEventListener('click',async()=>{
      if(deferred){
        const prompt=deferred; deferred=undefined;
        try { await prompt.prompt(); const choice=await prompt.userChoice; if(choice.outcome==='accepted')button.remove(); }
        catch { dialog.showModal(); }
      } else { dialog.showModal(); }
    });
    window.addEventListener('appinstalled',()=>{deferred=undefined;button.remove()});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
