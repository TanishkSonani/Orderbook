const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Compact real-candle card for Classic leaders that have no structural setup yet.
export function renderLeaderCard(node,stock){
 const bars=stock.bars,w=240,h=70,lo=Math.min(...bars.map(b=>b.low)),hi=Math.max(...bars.map(b=>b.high)),span=hi-lo||1,y=p=>4+(hi-p)/span*(h-8),pitch=(w-12)/Math.max(1,bars.length),x=i=>6+(i+.5)*pitch;
 const candles=bars.map((b,i)=>'<line class="'+(b.close>=b.open?'lc-up':'lc-down')+'" x1="'+x(i)+'" x2="'+x(i)+'" y1="'+y(b.high)+'" y2="'+y(b.low)+'"/><rect class="'+(b.close>=b.open?'lc-up':'lc-down')+'" x="'+(x(i)-Math.max(1,pitch*.6)/2)+'" y="'+Math.min(y(b.open),y(b.close))+'" width="'+Math.max(1,pitch*.6)+'" height="'+Math.max(1,Math.abs(y(b.close)-y(b.open)))+'"/>').join('');
 node.dataset.setupStatus='awaiting';node.setAttribute('aria-label',stock.symbol+' top '+stock.direction+' leader. Awaiting confirmed order block.');node.title=stock.name+' · side leader #'+stock.leaderRank+' · price '+stock.price+' · awaiting confirmed order block';
 node.innerHTML='<div class="lc-copy"><b>'+esc(stock.symbol)+'</b><strong class="pc" data-v="'+stock.change+'">'+(stock.change>=0?'+':'')+stock.change.toFixed(2)+'%</strong></div><div class="lc-chart"><svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="Observed five-minute price candles">'+candles+'</svg><span>'+(stock.choppy?'CHOPPY · Awaiting OB':'Awaiting order block')+'</span></div>';
}
