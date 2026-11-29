import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import path from 'node:path';
import {fetchYahooChart,parseCandles,sessionDate} from './yahoo.mjs';
import {selectAnalysisWindow,relativeReturns} from '../public/assets/analysis-options.js';
export class BenchmarkService{
 constructor(root,{fetchChart=fetchYahooChart,now=Date.now}={}){this.root=root;this.fetchChart=fetchChart;this.now=now;this.cache=new Map();this.pending=new Map();this.errors=new Map();}
 async get({date,window='day',cutoff}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))throw Error('Invalid benchmark session date');
  if(!this.cache.has(date))try{const saved=JSON.parse(await readFile(path.join(this.root,'benchmarks',date+'.json'),'utf8'));if(saved.date===date)this.cache.set(date,saved);}catch{}
  const cached=this.cache.get(date);
  if(!cached||(this.now()-cached.fetchedAt>60000&&sessionDate(this.now())===date)){
   if(!this.pending.has(date))this.pending.set(date,this.refresh(date).finally(()=>this.pending.delete(date)));await this.pending.get(date);
  }
  const data=this.cache.get(date);
  if(!data)return {available:false,label:'NIFTY 50',reason:this.errors.get(date)||'No matching benchmark session; no synthetic replacement.'};
  const selection=selectAnalysisWindow({bars:data.bars},window,cutoff??data.bars.at(-1).time),{bars,...analysis}=selection;
  return {available:selection.available,label:'NIFTY 50',symbol:'^NSEI',source:'Yahoo Finance',sessionDate:date,fetchedAt:data.fetchedAt,analysis,points:selection.available?relativeReturns(bars,selection):[],reason:selection.reason||null};
 }
 async refresh(date){try{const chart=await this.fetchChart('^NSEI',{interval:'1m',range:'5d'});if(chart.meta?.symbol&&chart.meta.symbol!=='^NSEI')throw Error('Nifty symbol mismatch');const bars=parseCandles(chart).filter(b=>sessionDate(b.time)===date);if(!bars.length)throw Error('Requested Nifty session is not available from Yahoo');const data={date,bars,fetchedAt:this.now()};this.cache.set(date,data);while(this.cache.size>3)this.cache.delete(this.cache.keys().next().value);await mkdir(path.join(this.root,'benchmarks'),{recursive:true});const file=path.join(this.root,'benchmarks',date+'.json');await writeFile(file+'.tmp',JSON.stringify(data));await rename(file+'.tmp',file);this.errors.delete(date);}catch(e){this.errors.set(date,e.message);}}
}
