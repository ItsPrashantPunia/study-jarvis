(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js', {updateViaCache:'none'}).catch(e=>console.warn('Ember install cache:',e.message));
})();
