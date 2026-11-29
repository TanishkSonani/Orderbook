import {marketSession} from '../public/assets/exchange-calendar.js';
import {marketContentKey} from './market-content.mjs';
import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import path from 'node:path';
import {FnoUniverse} from './fno-universe.mjs';
import {fetchYahooChart,normalizeYahooStock,regularMarketHours,YahooDataError} from './yahoo.mjs';

export class MarketService{
  constructor({cacheDir,universe,universeService,chartFetcher=fetchYahooChart,now=Date.now,paceMs=180}={}){this.cacheDir=cacheDir;this.universeService=universe===undefined?(universeService||new FnoUniverse({cacheDir,now})):null;this.universe=universe??this.universeService.manifest.stocks;this.chartFetcher=chartFetcher;this.now=now;this.paceMs=paceMs;this.stocks=new Map();this.contentKeys=new Map();this.daily=new Map();this.failures=new Map();this.revision=0;this.active=false;this.completed=0;this.startedAt=null;this.nextScheduledAt=0;this.finishedAt=null;this.cooldownUntil=0;this.ready=this.load();}
  async load(){
    if(this.universeService){await this.universeService.ready;this.universe=this.universeService.manifest.stocks;}
    if(!this.cacheDir)return;
    try{const data=JSON.parse(await readFile(path.join(this.cacheDir,'yahoo-market.json'),'utf8'));if(data.version!==1)return;const allowed=new Set(this.universe.map(s=>s[0]));for(const s of data.stocks||[])if(allowed.has(s.symbol)&&s.source==='yahoo'&&[2,3].includes(s.normalizationVersion)&&Array.isArray(s.bars)&&s.bars.length>0&&s.bars.every(b=>Number.isFinite(b.time)&&Number.isFinite(b.close))){const definition=this.universe.find(d=>d[0]===s.symbol);this.stocks.set(s.symbol,{...s,name:definition[1],sector:definition[2],eventRisk:null});}for(const [symbol,item] of data.daily||[])if(allowed.has(symbol)&&item?.chart)this.daily.set(symbol,item);for(const stock of this.stocks.values())this.contentKeys.set(stock.symbol,marketContentKey(stock));if(this.stocks.size)this.revision++;}catch(error){if(error.code!=='ENOENT')this.cacheWarning='The previous Yahoo cache could not be read; new data will be requested.';}
  }
  snapshot(){
    const all=[...this.stocks.values()];const sessionDate=all.map(s=>s.sessionDate).sort().at(-1)||null;
    const stocks=all.filter(s=>s.sessionDate===sessionDate).map(s=>({...s,refreshError:this.failures.get(s.symbol)||null}));
    return {source:'yahoo',revision:this.revision,sessionDate,stocks,status:this.status()};
  }
  overview(){
    const data=this.snapshot();return {...data,kind:'overview',stocks:data.stocks.map(s=>({symbol:s.symbol,name:s.name,sector:s.sector,previousClose:s.previousClose,averageDailyMove:s.averageDailyMove,sessionDate:s.sessionDate,source:s.source,bars:s.bars.length>1?[s.bars[0],s.bars.at(-1)]:s.bars}))};
  }
  status(){
    const latest=[...this.stocks.values()].map(s=>s.sessionDate).sort().at(-1)||null;
    const availableSymbols=new Set([...this.stocks.values()].filter(s=>s.sessionDate===latest).map(s=>s.symbol));const available=availableSymbols.size;const missingSymbols=this.universe.filter(d=>!availableSymbols.has(d[0])).map(d=>d[0]);
    return {source:'yahoo',latestFetchedAt:Math.max(0,...[...this.stocks.values()].map(s=>s.fetchedAt||0)),universe:this.universeService?.status()||{source:'Configured test universe',total:this.universe.length},coverage:{eligible:this.universe.length,available,missingSymbols,percent:this.universe.length?Math.round(available/this.universe.length*1000)/10:0,complete:missingSymbols.length===0&&this.universe.length>0},revision:this.revision,refreshing:this.active,completed:this.completed,total:this.universe.length,available,failed:this.failures.size,failures:[...this.failures].map(([symbol,message])=>({symbol,message})),startedAt:this.startedAt,finishedAt:this.finishedAt,nextRefreshAt:Math.max(this.nextScheduledAt,this.cooldownUntil),cooldownUntil:this.cooldownUntil,session:marketSession(this.now()),marketHours:regularMarketHours(this.now()),freshness:this.freshness(latest),sessionDate:latest,cacheWarning:this.cacheWarning||null};
  }
  freshness(date){
    const stocks=[...this.stocks.values()].filter(s=>s.sessionDate===date),times=stocks.map(s=>s.bars?.at(-1)?.time).filter(Number.isFinite),latest=times.length?Math.max(...times):null,oldest=times.length?Math.min(...times):null;
    return {latestCandleAt:latest,oldestCandleAt:oldest,fresh:times.filter(t=>this.now()-t<=120000).length,loaded:times.length,lagSeconds:latest?Math.max(0,Math.floor((this.now()-latest)/1000)):null,synchronized:times.length>0&&latest-oldest<=60000,targetSeconds:60};
  }
  refresh(){
    if(this.active||this.now()<this.cooldownUntil||this.startedAt&&this.now()<this.nextScheduledAt)return this.job||Promise.resolve();
    this.active=true;this.completed=0;this.startedAt=this.now();this.nextScheduledAt=Math.floor(this.startedAt/60000)*60000+63000;this.failures.clear();
    this.job=this.run().finally(()=>{this.active=false;this.finishedAt=this.now();});return this.job;
  }
  async run(){
    await this.ready;const oldMembers=this.universe.map(d=>d.join('|')).join(';');if(this.universeService){await this.universeService.refresh();this.universe=this.universeService.manifest.stocks;const allowed=new Map(this.universe.map(d=>[d[0],d]));for(const [symbol,stock]of this.stocks){if(!allowed.has(symbol)){this.stocks.delete(symbol);this.contentKeys.delete(symbol);this.daily.delete(symbol);}else{const d=allowed.get(symbol);this.stocks.set(symbol,{...stock,name:d[1],sector:d[2]});}}}if(oldMembers!==this.universe.map(d=>d.join('|')).join(';'))this.revision++;let cursor=0;
    const prioritized=[...this.universe].sort((a,b)=>{const first=['SBIN','IREDA','RELIANCE','HDFCBANK','INFY','TCS','AXISBANK','FORTIS','TITAN','PAYTM'];const ai=first.indexOf(a[0]),bi=first.indexOf(b[0]);return(ai<0?999:ai)-(bi<0?999:bi);});
    const worker=async()=>{while(cursor<prioritized.length&&this.now()>=this.cooldownUntil){const definition=prioritized[cursor++],symbol=definition[0],cached=this.stocks.get(symbol);try{
      if(cached&&cached.normalizationVersion===3&&this.now()-cached.fetchedAt<50000){this.completed++;continue;}
      const yahooSymbol=symbol+'.NS';
      const intraday=await this.chartFetcher(yahooSymbol,{interval:'1m',range:'5d'});
      let daily=this.daily.get(symbol);
      if(!daily||this.now()-daily.fetchedAt>12*3600000){
        try{const chart=await this.chartFetcher(yahooSymbol,{interval:'1d',range:'3mo'});daily={chart,fetchedAt:this.now()};this.daily.set(symbol,daily);}catch(error){if(error.status===429)throw error;this.failures.set(symbol,'Daily baseline unavailable: '+error.message);}
      }
      const stock=normalizeYahooStock(definition,intraday,daily?.chart,this.now());this.stocks.set(symbol,stock);const contentKey=marketContentKey(stock);if(this.contentKeys.get(symbol)!==contentKey){this.contentKeys.set(symbol,contentKey);this.revision++;}
    }catch(error){this.failures.set(symbol,error.message||'Yahoo data unavailable');if(error instanceof YahooDataError&&error.status===429)this.cooldownUntil=this.now()+120000;}
      this.completed++;if(this.paceMs)await new Promise(resolve=>setTimeout(resolve,this.paceMs));
    }};
    await Promise.all([worker(),worker()]);
    if(this.cooldownUntil>this.now())for(const definition of prioritized.slice(cursor))this.failures.set(definition[0],'Not requested: Yahoo rate-limit cooldown.');
    if(this.cacheDir){try{await mkdir(this.cacheDir,{recursive:true});const file=path.join(this.cacheDir,'yahoo-market.json');await writeFile(file+'.tmp',JSON.stringify({version:1,stocks:[...this.stocks.values()],daily:[...this.daily]}));await rename(file+'.tmp',file);}catch{this.cacheWarning='Data loaded, but the on-disk cache could not be saved.';}}
  }
}
