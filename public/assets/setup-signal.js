// Buildup/covering requires a genuine OI change. OHLCV alone cannot distinguish them.
export function setupSignal(stock){
 const oi=stock.oiChange,price=stock.change;
 if(typeof oi==='number'&&Number.isFinite(oi)&&oi!==0&&price!==0){return {label:price>0?(oi>0?'LONG BUILD-UP':'SHORT COVERING'):(oi>0?'SHORT BUILD-UP':'LONG UNWINDING'),supported:true,description:'Price and supplied open-interest change'};}
 return {label:stock.direction==='bullish'?'LONG SETUP':'SHORT SETUP',supported:false,description:'OHLCV setup; futures open-interest change is unavailable, so buildup/covering is unconfirmed'};
}
