export function createBoardPresentation(){
 let displayed=[],latest=[],displayedMetadata={},latestMetadata={},context='',held=false,manual=false,pending=0;
 return {
  update(rows,nextContext,metadata={}){latest=rows;latestMetadata=metadata;if(context!==nextContext||!displayed.length){if(context!==nextContext){held=false;manual=false;}context=nextContext;displayed=rows;displayedMetadata=metadata;pending=0;return displayed;}if(held||manual||pending){pending++;return displayed;}displayed=rows;displayedMetadata=metadata;pending=0;return displayed;},
  hold(value){held=!!value;},freeze(value){manual=!!value;},
  apply(){displayed=latest;displayedMetadata=latestMetadata;pending=0;return displayed;},
  release(){held=false;manual=false;displayed=latest;displayedMetadata=latestMetadata;pending=0;return displayed;},
  get state(){return {held,manual,pending,context,asOf:displayed.length?Math.max(...displayed.map(s=>s.lastCandleAt??s.bars?.at(-1)?.time??0)):null};},
  get latest(){return latest;},get metadata(){return displayedMetadata;}
 };
}
