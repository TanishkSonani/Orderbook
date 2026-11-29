// Hide the unused canvas stage before its first layout. Classic remains selectable.
(()=>{try{if(JSON.parse(localStorage.getItem('orderbook.scannerOptions')||'{}').layout!=='responsive')return;}catch{return;}document.documentElement.classList.add('native-terminal-active');})();
