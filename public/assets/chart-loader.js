let chartModule;
export function preloadStockCharts(){return chartModule??=import('./tv-chart.js').catch(error=>{chartModule=null;throw error;});}
export function createStockChart(container,options){
 let chart=null,last=null,removed=false,pendingFit=false;
 container.classList.add('chart-loading');container.setAttribute('aria-busy','true');
 const ready=preloadStockCharts().then(module=>{
  if(removed)return;
  chart=module.createStockChart(container,options);if(last)chart.update(...last);if(pendingFit)chart.fit();
  container.classList.remove('chart-loading');container.removeAttribute('aria-busy');return chart;
 }).catch(error=>{if(!removed){container.classList.remove('chart-loading');container.removeAttribute('aria-busy');container.dataset.chartError='true';container.setAttribute('aria-label','Chart could not load. Reopen this chart to retry.');}console.error('Chart module unavailable',error);});
 return {ready,update(...args){last=args;if(chart)chart.update(...args);},fit(){pendingFit=true;chart?.fit();},flush(){chart?.flush();},remove(){removed=true;chart?.remove();container.classList.remove('chart-loading');container.removeAttribute('aria-busy');},get chart(){return chart?.chart;},get candles(){return chart?.candles;}};
}
