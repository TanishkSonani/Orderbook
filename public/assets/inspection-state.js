export function createInspectionState(report){
 const reasons=new Set();let published=false;
 function publish(){const active=reasons.size>0;if(active!==published){published=active;report(active);}}
 return {set(reason,active){if(active)reasons.add(reason);else reasons.delete(reason);publish();},reset(){reasons.clear();publish();}};
}
const state=createInspectionState(active=>{if(globalThis.parent!==globalThis)globalThis.parent.postMessage({type:'orderbook-inspecting',active},location.origin);});
export const setInspectionReason=(reason,active)=>state.set(reason,active);
export const resetInspection=()=>state.reset();
