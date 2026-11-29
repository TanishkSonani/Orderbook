export function summarizeSectors(stocks){
 const groups=new Map();
 for(const stock of stocks){const sector=groups.get(stock.sector)||{name:stock.sector,sum:0,count:0,up:0,down:0,flat:0,strengthSum:0,strengthCount:0,members:[]};sector.sum+=stock.change;if(Number.isFinite(stock.directionalStrength)){sector.strengthSum+=stock.directionalStrength;sector.strengthCount++;}sector.count++;sector[stock.change>0?'up':stock.change<0?'down':'flat']++;sector.members.push(stock);groups.set(stock.sector,sector);}
 return [...groups.values()].map(sector=>({...sector,change:sector.sum/sector.count,strength:sector.strengthCount?sector.strengthSum/sector.strengthCount:null,direction:sector.up>sector.down?'UP':sector.down>sector.up?'DOWN':'NEUTRAL',members:[...sector.members].sort((a,b)=>a.change-b.change||a.symbol.localeCompare(b.symbol))})).sort((a,b)=>b.change-a.change||a.name.localeCompare(b.name));
}
export function visibleSectors(sectors,expanded){return expanded?sectors:sectors.filter((_,i)=>i<3||i>=sectors.length-3);}

export function rankSectors(sectors,metric='change'){return [...sectors].sort((a,b)=>metric==='strength'?((b.strength??-Infinity)-(a.strength??-Infinity)||a.name.localeCompare(b.name)):b.change-a.change||a.name.localeCompare(b.name));}
