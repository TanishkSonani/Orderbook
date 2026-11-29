export const orderBlockKey=zone=>zone?[zone.direction,zone.time,zone.formedTime??zone.confirmedTime].join(':'):null;
export function displayedOrderBlocks(stock,historyLimit=14){
 const currentKey=orderBlockKey(stock.zone),history=(stock.zones||[]).filter(z=>orderBlockKey(z)!==currentKey).slice(-historyLimit),zones=stock.zone?[...history,stock.zone]:history,sessionEnd=stock.bars.at(-1)?.time+60000;
 return zones.map(zone=>{const current=orderBlockKey(zone)===currentKey,confirmedTime=zone.confirmedTime??(zone.formedTime??zone.time)+300000;return {...zone,current,confirmedTime,endTime:current?sessionEnd:Math.min(zone.nextTime??sessionEnd,zone.invalidatedTime??sessionEnd,sessionEnd)};}).sort((a,b)=>a.confirmedTime-b.confirmedTime);
}
