import {rankStocks} from './engine.js';
self.onmessage=event=>{const {id,stocks,end}=event.data;try{const analyzed=rankStocks(stocks,end).map(({bars,structureBars,...stock})=>({...stock,barCount:bars.length}));self.postMessage({id,stocks:analyzed});}catch(error){self.postMessage({id,error:error.message});}};
