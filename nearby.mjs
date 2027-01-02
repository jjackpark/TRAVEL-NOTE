import {winter} from './winter.mjs';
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
const activities=`
고기리막국수|호숫길 걷기|40|원천호수 물가를 따라 20분 걷고 같은 길로 돌아와요.|25|계곡이 보이는 공용 길에서 물소리를 들으며 걷고 사유지 앞에서 돌아서요.
장수촌|호수 산책과 전시|45|물가 산책로에서 새를 찾아보고 중간 벤치에서 쉬었다 돌아와요.|60|미디어 작품 한 점을 골라 화면과 소리가 바뀌는 과정을 감상해요.
만수정|박물관과 수변길|60|상설전에서 경기 지역의 옛 생활 도구를 찾아봐요.|40|호숫가에서 20분간 걸은 뒤 반대 방향 풍경을 보며 돌아와요.
민속촌길목집|한옥 마을 걷기|100|초가와 기와집 골목을 걷고 당일 공연표에서 볼거리를 골라요.|50|영상 작품을 보고 서로 기억에 남은 장면을 이야기해요.
북극해고등어|수목원 산책|70|안내도에서 습지와 숲길을 골라 잎과 나무껍질을 비교해요.|30|공원 산책로에서 고인돌을 찾아보고 잔디밭 가장자리를 걸어요.
장가네손칼국수|시장과 하천 걷기|35|시장 입구부터 골목을 한 바퀴 돌며 간식거리를 골라요.|45|공원에서 오산천을 따라 20분 걷고 물새를 관찰하며 돌아와요.
참숯갈비고을|성곽 오르기|80|산성 입구에서 세마대지까지 올라 전망을 보고 내려와요. 경사가 있어요.|50|수목원 안내도에서 짧은 관람로를 골라 그늘에서 쉬어 가요.
초언니만두전문점|미니어처 관람|60|축소된 건물과 거리에서 익숙한 장소를 찾아 사진에 담아요.|35|시장 골목을 돌아보며 둘이 나눠 먹을 간식을 골라요.
서해바다|포구와 해변 산책|35|마리나 바깥 보행로를 따라 요트와 돛대를 구경해요.|45|솔숲 가장자리에서 해변으로 나가 모래사장을 왕복해요.
궁평항횟집|식물원과 포구|60|온실에서 계절 꽃을 찾아보고 야외 정원을 천천히 돌아요.|40|포구의 개방된 보행로에서 어선과 바다를 사진에 담아요.
진한우국밥|해상 케이블카|30|전곡항 물가를 따라 걸으며 바다 위로 지나가는 케이블카를 찾아요.|70|전곡에서 제부도까지 왕복 탑승하고 섬 쪽에서 잠시 바다를 봐요. 대기는 별도예요.
선희네손칼국수|섬 해변 걷기|30|육지 쪽 전망 지점에서 매바위 세 개의 윤곽을 찾아봐요.|50|해수욕장 가장자리를 따라 25분 걸은 다음 바닷길 통행 시각에 맞춰 돌아와요.
최네집 본점|정원 산책|40|시장 입구에서 상점가를 지나 벽화와 간판을 찾아봐요.|50|정원 물길을 따라 걸으며 다리를 건너고 그늘에서 쉬어요.
송쓰버거 본점|거리 구경과 숲길|35|상점가를 따라 걸으며 이국적인 간판을 사진에 담아요.|50|공원 입구에서 숲길을 따라 걷다가 가파른 구간 전에 돌아와요.
길마카세 안중본점|호숫길과 미술|45|호수를 바라보며 수변길을 걷고 전망이 트인 곳에서 쉬어요.|40|전시 중인 작품을 감상하고 휴관이면 호숫가 야외 산책으로 바꿔요.
홍행원|생태 산책|50|저수지 가장자리를 따라 걸으며 갈대와 물새를 관찰해요.|35|시장 안쪽 골목에서 반찬과 먹거리를 구경해요.
안일옥 본점|유기 관람과 산책|45|유기 그릇의 모양을 비교하며 전시실을 돌아요.|55|잔디광장 둘레를 걷고 야외에서 쉬며 사진을 찍어요.
강건너빼리|전망대와 문학길|60|전망대 진입로를 따라 올라 호수를 내려다봐요. 결빙이나 통제 시 오르지 않아요.|50|문학길에서 시를 읽고 물가를 따라 걷다가 25분 지점에서 돌아와요.
보릿고개|역사 탐방과 목장|45|전시실에서 안성의 만세운동 기록을 읽고 기념관 주변을 걸어요.|90|목장 산책로를 따라 동물을 관찰하고 초지에서 사진을 남겨요.
현동생선조림전문점|공원과 장터 걷기|60|잔디광장과 주변 산책로를 잇고 벤치에서 잠깐 쉬어요.|35|시장 입구에서 골목을 따라 제철 먹거리와 가게를 둘러봐요.
`.trim().split('\n').map(row=>row.split('|'));
const plans=new Map(activities.map(([name,...plan])=>[name,plan]));
export function walkList(){
 const rows=trips.map(([city,name,a,b],i)=>{
 const [kind,m,x,n,y]=plans.get(name);
 return `<a href="nearby.html#trip-${i+1}"><b>${city} · ${kind} ↗</b><span>오전 · ${a} 약 ${m}분</span>${x}<span>점심 · ${name}</span><span>오후 · ${b} 약 ${n}분</span>${y}</a>`;
 });
 return `<section class="walks" id="walks"><a href="nearby.html">수원 근교 당일치기 20선 · 맛집 사진 보기 →</a><p>오전과 오후의 추천 활동 시간이에요. 이동과 대기 시간은 별도예요.</p><div>${rows.slice(0,2).join('')}</div><details><summary>걷기·체험 코스 18개 더 보기</summary><div>${rows.slice(2).join('')}</div></details></section>`;
}
export function nearby(courses,e,link){
 const map=(q,title)=>link('https://map.naver.com/p/search/'+encodeURIComponent(q),title);
 const cities=[...new Set(trips.map(t=>t[0]))];
 const photos=new Set();
 const cards=trips.map(([city,name,a,b,title,tip],i)=>{
 const c=courses.find(c=>c.city.startsWith(city)&&c.days.length===3);
 const s=c.days.flatMap(d=>d.steps).find(s=>s.name===name);
 const {photo:store,business:v}=s;
 const [kind,m,x,n,y]=plans.get(name);
 const p=covers[i];
 if(p.kind==="menu"||!v.address.includes(city)||!fs.existsSync('dist/'+p.url)||photos.has(p.url))throw Error(name);
 photos.add(p.url);
 return `<article id="trip-${i+1}" data-city="${city}"><a href="${e(p.url)}"><img loading="lazy" src="${e(p.url)}" alt="${e(p.alt)}"></a><div><small>${city} · ${kind} · ${String(i+1).padStart(2,'0')}</small><h2>${title}</h2><strong>${e(name)} · ${e(s.detail.menu[0])}</strong><ol><li>오전 · ${map(a,a)}<em>약 ${m}분</em><p>${x}</p></li><li>점심　${map(v.address+' '+name,name)}</li><li>오후 · ${map(b,b)}<em>약 ${n}분</em><p>${y}</p></li></ol><p>${tip}</p><details><summary>주소와 영업 정보</summary>${e(v.address)}<br>${e(v.hours)}<br>휴무 · ${e(v.closed_days)}<br>${v.phone?link('tel:'+v.phone,v.phone):''} ${link(v.source,'매장 정보')} ${link(store.url,'매장 사진')}<br>${e(v.checked_at)} 기준</details><footer>${link(p.source,'사진 · '+p.credit)} ${link(p.license_url,p.license)}<a href="#trip-${i+1}">코스 링크</a></footer></div></article>`;
 }).join('');
 if(photos.size!==20)throw Error('20개 코스 확인 필요');
 return `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>수원 근교 맛집과 당일치기 20선 · 먹고 걷고</title><link rel="stylesheet" href="winter.css?v=22"><link rel="stylesheet" href="nearby.css?v=walk1"><header><a href="index.html#courses">← 먹고 걷고</a><a href="index.html#nearby">근교 1박 2일 20선 →</a></header><main id="courses">${winter}<h1>야외 포함 · 수원 근교 맛집 여행 20선</h1><p>시간은 이동과 대기를 제외한 추천 활동 시간이에요. 오전에 한 곳, 점심에 맛집, 오후에 한 곳을 들러 수원으로 돌아오는 당일치기예요. 장소를 누르면 지도가 열려요. 카드에는 방문지 풍경을 담았어요. 식당 사진은 주소와 영업 정보에서 열 수 있어요. 출발 전 영업과 휴관 여부를 확인하세요.</p><nav>${['전체',...cities].map((x,i)=>`<button aria-pressed="${!i}">${x} ${i?4:20}</button>`).join('')}</nav><section>${cards}</section></main><script>
const buttons=document.querySelectorAll('button');
buttons.forEach(btn=>btn.onclick=()=>{history.replaceState(null,'',location.pathname);buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));document.querySelectorAll('article').forEach(el=>el.hidden=btn!==buttons[0]&&!btn.textContent.startsWith(el.dataset.city))});
</script></html>`;
}
