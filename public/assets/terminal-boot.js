// Hide the unused canvas stage before its first layout. Classic remains selectable.
(()=>{try{if(JSON.parse(localStorage.getItem('orderbook.scannerOptions')||'{}').layout==='classic')return;}catch{}document.documentElement.classList.add('native-terminal-active');})();
