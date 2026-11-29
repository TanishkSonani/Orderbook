import {exchangeSession,istDate,minuteOfDay} from './exchange-calendar.js';
// A complete closing session is useful immediately; do not rescan it on every visit.
export function refreshOnConnect(status,now=Date.now()){
 if(!status||status.marketHours||!status.available||!status.coverage?.complete||status.failed||status.session?.verified===false)return true;
 let date=istDate(now),session=exchangeSession(date);
 if(!session.trading||minuteOfDay(now)<session.open){
  for(let i=0;i<14;i++){date=new Date(Date.parse(date+'T12:00:00+05:30')-86400000).toISOString().slice(0,10);session=exchangeSession(date);if(session.trading)break;}
 }
 if(status.sessionDate!==date)return true;
 const close=Date.parse(date+'T00:00:00+05:30')+session.close*60000;
 return !(status.latestFetchedAt>=close||(status.freshness?.latestCandleAt??0)+60000>=close);
}
