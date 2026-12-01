import {Worker} from 'node:worker_threads';
import {ANALYSIS_WINDOWS} from '../public/assets/analysis-options.js';
export function sharedBoardCutoff(stocks){
 const latest=Math.max(0,...stocks.map(s=>s.bars.at(-1).time)),recent=stocks.filter(s=>s.bars.at(-1).time>=latest-60000);
 if(!recent.length)return latest;
 const times=recent.map(s=>new Set(s.bars.filter(b=>b.time>=latest-60000).map(b=>b.time)));
 return [latest,latest-60000].find(time=>times.every(set=>set.has(time)))??latest;
}
export class BoardService{
 constructor(market){this.market=market;this.cache=new Map();this.snapshots=new Map();this.queue=Promise.resolve();this.nextId=0;}
 async analyze(snapshot,{window='day',asOf}={}){
  if(!Object.hasOwn(ANALYSIS_WINDOWS,window))throw Error('Unknown analysis window');
  if(asOf!=null&&(!Number.isSafeInteger(asOf)||asOf<1e12))throw Error('Invalid analysis end timestamp');
  const cutoff=asOf??sharedBoardCutoff(snapshot.stocks),key=JSON.stringify([snapshot.sessionDate,snapshot.revision,window,cutoff,snapshot.recording?.capturedAt]);
  if(this.cache.has(key))return this.cache.get(key);
  const task=this.queue.then(()=>new Promise((resolve,reject)=>{
   if(!snapshot.stocks.length){resolve({rows:[],visual:{},cutoff});return;}
   const worker=new Worker(new URL('./board-worker.mjs',import.meta.url)),id=++this.nextId;
   const finish=(error,result)=>{worker.removeAllListeners();worker.terminate().catch(()=>{});error?reject(error):resolve(result);};
   worker.once('message',result=>result.error?finish(Error(result.error)):finish(null,result));worker.once('error',error=>finish(error));worker.once('exit',code=>finish(Error('Analysis worker exited: '+code)));
   worker.postMessage({id,stocks:snapshot.stocks.map(stock=>({...stock,bars:stock.bars.filter(bar=>bar.time<=cutoff)})).filter(stock=>stock.bars.length),window,cutoff});
  }));this.queue=task.catch(()=>{});this.cache.set(key,task);
  task.catch(()=>this.cache.delete(key));while(this.cache.size>3)this.cache.delete(this.cache.keys().next().value);return task;
 }
 async board(options={},snapshot=this.market.snapshot()){
  const result=await this.analyze(snapshot,options),token=[snapshot.sessionDate,snapshot.revision,options.window||'day',result.cutoff,snapshot.recording?.capturedAt||'live'].join('|');
  this.snapshots.set(token,snapshot);while(this.snapshots.size>4)this.snapshots.delete(this.snapshots.keys().next().value);
  return {kind:'board',analyzed:true,provider:this.market.provider?.descriptor||null,source:snapshot.source,revision:snapshot.revision,sessionDate:snapshot.sessionDate,status:snapshot.status,recording:snapshot.recording,token,analysis:{contentKey:result.contentKey,window:options.window||'day',cutoff:result.cutoff,available:result.rows.filter(s=>s.analysis.available).length,total:result.rows.length},stocks:result.rows};
 }
 pinned(token){const snapshot=this.snapshots.get(token);if(!snapshot)throw Object.assign(Error('This board revision expired; refresh the board.'),{status:409});return snapshot;}
 async flow(options={},snapshot=this.market.snapshot()){
  const result=await this.analyze(snapshot,options);return {revision:snapshot.revision,sessionDate:snapshot.sessionDate,analysis:{window:options.window||'day',cutoff:result.cutoff},stocks:result.visual};
 }
 async detail(symbol,options={},snapshot=this.market.snapshot()){
  const result=await this.analyze(snapshot,options),row=result.rows.find(s=>s.symbol===symbol),raw=snapshot.stocks.find(s=>s.symbol===symbol);
  if(!row||!raw)throw Error('Stock is not in this session snapshot.');return {...row,bars:raw.bars.filter(bar=>bar.time<=result.cutoff),historyState:'full'};
 }
}
