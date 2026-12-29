(() => { let saved; try { saved = localStorage.getItem('mellow-theme'); } catch {} document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light'; })();
