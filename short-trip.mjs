export const map = name => 'https://map.naver.com/p/search/' + encodeURIComponent(name);
function stop(item,time,type,what,summary,tips,menu=[]){
  const {name,photo,source,address}=item;
  return {time,type,name,photo,verified:true,one_liner:summary,walk_note:'',
    detail:{what,why:summary,tips,menu,source,map:map(address+' '+name)}};
}
export function visit(p,time,summary,tip='현장 안내에 따라 관람하고 돌아오는 시간까지 여유를 두세요.',type='둘러보기'){
  const s=stop(p,time,type,p.name+' · '+p.address,summary,tip);
  s.place={hours:p.hours,closed:p.closed_days,parking:p.parking,phone:p.phone};
  return s;
}
export function meal(p,time,type,menu=p.menu){
  const items=[...new Set([menu,p.menu,...p.other.split(/\s*\/\s*/)].filter(Boolean))].slice(0,4);
  const s=stop(p,time,type,p.address,'추천 메뉴 · '+menu,'준비 시간과 주문 마감은 영업시간 안내를 참고하세요. 재료 소진이나 임시 휴무는 출발 전에 전화로 확인하세요.',items);
  const {source,hours,closed_days,address,phone,updated}=p;
  s.business={source,hours,closed_days,address,phone,checked_at:'2026-12-26',updated,break_time:'영업시간 안내 참조',last_order:'영업시간 안내 참조'};
  return s;
}
export function day(number,area,title,steps){
  steps.forEach((s,i)=>s.walk_note=steps[i+1]?steps[i+1].name+' 방면으로 이동':number===1?'숙소 체크인 후 휴식':'수원으로 출발 · 졸리면 휴게소에서 쉬어요');
  return {day:number,area,title,steps};
}
