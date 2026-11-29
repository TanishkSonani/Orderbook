import {analyzeStock,rankAnalyzedStocks} from './engine.js';
export function createMarketAnalyzer(){
 let worker=null,workerFailed=false,current=null,queued=null,id=0;
 async function fallback(task){const stocks=[];let start=performance.now();for(const stock of task.stocks){const analyzed=analyzeStock(stock,task.end);if(analyzed)stocks.push(analyzed);if(performance.now()-start>8){await new Promise(resolve=>setTimeout(resolve,0));start=performance.now();}}return rankAnalyzedStocks(stocks);}
 function complete(task,result,error){if(current!==task)return;current=null;if(error)task.reject(error);else task.resolve(result);if(queued){const next=queued;queued=null;run(next);}}
 function run(task){
  current=task;
  if(!workerFailed&&typeof Worker!=='undefined'){
   try{
    if(!worker){worker=new Worker(new URL('./analysis-worker.js',import.meta.url),{type:'module'});worker.onmessage=e=>{if(current&&e.data.id===current.id){const task=current;if(e.data.error)fallback(task).then(result=>complete(task,result),error=>complete(task,null,error));else{const originals=new Map(task.stocks.map(stock=>[stock.symbol,stock]));complete(task,e.data.stocks.map(({barCount,...stock})=>({...stock,bars:originals.get(stock.symbol).bars.slice(0,barCount)})));}}};worker.onerror=event=>{event.preventDefault();workerFailed=true;worker?.terminate();worker=null;const task=current;if(task)fallback(task).then(result=>complete(task,result),error=>complete(task,null,error));};}
    worker.postMessage({id:task.id,stocks:task.stocks,end:task.end});return;
   }catch{workerFailed=true;worker?.terminate();worker=null;}
  }
  fallback(task).then(result=>complete(task,result),error=>complete(task,null,error));
 }
 return {analyze(stocks,end=Infinity){return new Promise((resolve,reject)=>{const task={id:++id,stocks,end,resolve,reject};if(current){if(queued)queued.resolve(null);queued=task;}else run(task);});}};
}
