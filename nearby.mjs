import fs from 'node:fs';
const covers=JSON.parse(fs.readFileSync(new URL('./daytrip-photos.json',import.meta.url)));
const trips=`
용인|고기리막국수|광교호수공원 원천호수|용인 고기리계곡|호숫가에서 시작하는 들기름막국수 나들이|대기가 길면 오후 계곡 구경은 짧게 잡아요.
용인|장수촌|기흥호수공원|백남준아트센터|호수 산책과 누룽지백숙|백숙 준비 시간을 미리 묻고 전시 휴관일을 확인해요.
용인|만수정|경기도박물관|기흥호수공원|박물관에서 호숫가까지|오전 전시를 본 뒤 장어구이를 먹고 물가를 걸어요.
용인|민속촌길목집|한국민속촌|백남준아트센터|한옥 골목과 미디어아트|민속촌 공연을 더 보고 싶다면 전시는 다음으로 미뤄요.
오산|북극해고등어|물향기수목원|오산 고인돌공원|숲길과 화덕 생선구이|수목원에서 계절 식물을 보고 오후에는 공원 산책로를 따라가요.
오산|장가네손칼국수|오산오색시장|오산천 맑음터공원|장터 수제비와 오산천 산책|시장 골목을 돌아본 뒤 따뜻한 수제비로 쉬어 가요.
오산|참숯갈비고을|독산성 세마대지|물향기수목원|성곽 전망과 돼지갈비|성곽 오르막에는 편한 신발을 준비하고 눈이 오면 평지 위주로 걸어요.
오산|초언니만두전문점|오산 미니어처빌리지|오산오색시장|작은 도시 구경과 샤오롱바오|전시 예약 시간을 먼저 정하고 시장에서 간식을 골라요.
화성|서해바다|전곡항|궁평리 해수욕장|포구에서 해변까지|항구에서 어선을 구경하고 오후에는 해변 소나무를 따라 걸어요.
화성|궁평항횟집|화성 우리꽃식물원|궁평항|온실 산책과 바지락칼국수|식물원에서 꽃을 보고 오후에는 포구에 비치는 빛을 담아요.
화성|진한우국밥|전곡항|제부도 해상케이블카 전곡승강장|요트와 바다 위 케이블카|왕복 운행과 강풍 통제 여부를 확인하고 전곡항에서 출발해요.
화성|선희네손칼국수|제부도 매바위|제부도 해수욕장|제부도 바닷길과 해물손칼국수|차량 진입과 귀가 모두 물때에 맞춰야 해요. 통행 시각부터 확인하세요.
평택|최네집 본점|평택국제중앙시장|소풍정원|시장 골목과 부대찌개|시장 구경 뒤 부대찌개를 나눠 먹고 정원 물길을 따라 걸어요.
평택|송쓰버거 본점|송탄 신장쇼핑몰|평택 부락산 문화공원|송탄 수제버거와 숲길|쇼핑 거리에서 간판을 구경하고 오후엔 가볍게 숲길을 걸어요.
평택|길마카세 안중본점|평택호 관광단지|평택호 예술관|호수 드라이브와 모둠초밥|점심 주문 마감과 전시 일정을 먼저 확인해요.
평택|홍행원|배다리생태공원|통복시장|생태공원과 삼선짬뽕|저수지 주변을 산책하고 오후에는 시장 먹거리를 둘러봐요.
안성|안일옥 본점|안성맞춤박물관|안성맞춤랜드|유기 이야기와 설렁탕|박물관에서 안성맞춤의 유래를 살펴보고 오후에는 잔디광장에서 쉬어요.
안성|강건너빼리|금광호수 하늘전망대|금광호수 박두진문학길|금광호수와 장작삼겹살|식당에 배 운항과 접근 방법을 먼저 물어보고 호수 산책 시간을 정해요.
안성|보릿고개|안성 3.1운동기념관|안성팜랜드|기념관과 보리밥 한 상|오후 목장 산책은 입장 마감과 날씨를 확인한 뒤 정해요.
안성|현동생선조림전문점|안성맞춤랜드|안성 중앙시장|토요일 생선조림과 시장 구경|일요일 휴무로 안내된 식당이라 토요일에 추천해요.
`.trim().split('\n').map(row=>row.split('|'));
export function nearby(courses,e,link){
 const map=(q,title)=>link('https://map.naver.com/p/search/'+encodeURIComponent(q),title);
 const cities=[...new Set(trips.map(t=>t[0]))];
 const photos=new Set();
 const cards=trips.map(([city,name,a,b,title,tip],i)=>{
 const c=courses.find(c=>c.city.startsWith(city)&&c.days.length===3);
 const s=c.days.flatMap(d=>d.steps).find(s=>s.name===name);
 const {photo:store,business:v}=s;
 const p=covers[i];
 if(p.kind==="menu"||!v.address.includes(city)||!fs.existsSync('dist/'+p.url)||photos.has(p.url))throw Error(name);
 photos.add(p.url);
 return `<article id="trip-${i+1}" data-city="${city}"><a href="${e(p.url)}"><img loading="lazy" src="${e(p.url)}" alt="${e(p.alt)}"></a><div><small>${city} · 당일치기 ${String(i+1).padStart(2,'0')}</small><h2>${title}</h2><strong>${e(name)} · ${e(s.detail.menu[0])}</strong><ol><li>오전　${map(a,a)}</li><li>점심　${map(v.address+' '+name,name)}</li><li>오후　${map(b,b)}</li></ol><p>${tip}</p><details><summary>주소와 영업 정보</summary>${e(v.address)}<br>${e(v.hours)}<br>휴무 · ${e(v.closed_days)}<br>${v.phone?link('tel:'+v.phone,v.phone):''} ${link(v.source,'매장 정보')} ${link(store.url,'매장 사진')}<br>${e(v.checked_at)} 기준</details><footer>${link(p.source,'사진 · '+p.credit)} ${link(p.license_url,p.license)}<a href="#trip-${i+1}">코스 링크</a></footer></div></article>`;
 }).join('');
 if(photos.size!==20)throw Error('20개 코스 확인 필요');
 return `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>수원 근교 맛집과 당일치기 20선 · 먹고 걷고</title><link rel="stylesheet" href="nearby.css"><header><a href="index.html#courses">← 먹고 걷고</a><a href="index.html#nearby">근교 1박 2일 20선 →</a></header><main><h1>수원 근교 맛집 여행 20선</h1><p>오전에 한 곳, 점심에 맛집, 오후에 한 곳을 들러 수원으로 돌아오는 당일치기예요. 장소를 누르면 지도가 열려요. 카드에는 방문지 풍경을 담았어요. 식당 사진은 주소와 영업 정보에서 열 수 있어요. 출발 전 영업과 휴관 여부를 확인하세요.</p><nav>${['전체',...cities].map((x,i)=>`<button aria-pressed="${!i}">${x} ${i?4:20}</button>`).join('')}</nav><section>${cards}</section></main><script>
const buttons=document.querySelectorAll('button');
buttons.forEach(btn=>btn.onclick=()=>{history.replaceState(null,'',location.pathname);buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));document.querySelectorAll('article').forEach(el=>el.hidden=btn!==buttons[0]&&!btn.textContent.startsWith(el.dataset.city))});
</script></html>`;
}
