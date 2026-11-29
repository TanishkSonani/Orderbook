let chartModule,attempt=0;
export function preloadStockCharts(){return chartModule??=import(attempt?'./tv-chart.js?retry='+attempt:'./tv-chart.js').catch(error=>{attempt++;chartModule=null;throw error;});}
export function createStockChart(container,options){
 let chart=null,last=null,removed=false,pendingFit=false;
 const label=container.getAttribute('aria-label');
 async function load(){
  container.querySelector('.chart-load-error')?.remove();delete container.dataset.chartError;
  if(label)container.setAttribute('aria-label',label);
  container.classList.add('chart-loading');container.setAttribute('aria-busy','true');
  try{const module=await preloadStockCharts();if(removed)return;
   chart=module.createStockChart(container,options);if(last)chart.update(...last);if(pendingFit)chart.fit();
   container.classList.remove('chart-loading');container.removeAttribute('aria-busy');return chart;
  }catch(error){if(!removed){chart?.remove();chart=null;container.classList.remove('chart-loading');container.removeAttribute('aria-busy');container.dataset.chartError='true';
   const notice=document.createElement('div');notice.className='chart-load-error';notice.setAttribute('role','status');
   const text=document.createElement('p');text.textContent='Chart could not load.';const button=document.createElement('button');button.type='button';button.textContent='Retry chart';button.onclick=()=>{ready=load();};notice.append(text,button);container.appendChild(notice);
  }console.error('Chart module unavailable',error);}
 }
 let ready=load();
 return {get ready(){return ready;},update(...args){last=args;if(chart)chart.update(...args);},fit(){pendingFit=true;chart?.fit();},flush(){chart?.flush();},remove(){removed=true;chart?.remove();container.querySelector('.chart-load-error')?.remove();container.classList.remove('chart-loading');container.removeAttribute('aria-busy');},get chart(){return chart?.chart;},get candles(){return chart?.candles;}};
}
