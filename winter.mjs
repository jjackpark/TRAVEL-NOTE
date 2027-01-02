const malls=[
 ['갤러리아 광교','9층 고메이월드','9층 백미당','https://dept.galleria.co.kr/store-info/gwanggyo/bd/21/fl/9F','https://dept.galleria.co.kr/store-info/gwanggyo/way/by-car'],
 ['스타필드 수원','잇토피아','실내 카페','https://www.starfield.co.kr/suwon/cafeDining/eatopia.do','https://www.starfield.co.kr/suwon/about/parkingInfo.do'],
 ['현대백화점 판교점','9층 식당가','9층 카페몬지','https://ehyundai.com/newPortal/DP/FG/FG000000_V.do?branchCd=B00148000&amp;floorIdx=2F','https://www.ehyundai.com/newPortal/DP/DPM/DP000000_V.do?branchCd=B00148000'],
 ...[['안성','anseong'],['하남','hanam']].map(([city,id])=>['스타필드 '+city,'잇토피아','실내 카페',`https://www.starfield.co.kr/${id}/cafeDining/eatopia.do`,`https://www.starfield.co.kr/${id}/about/parkingInfo.do`])
];
const routes=`
0|영화와 솥밥|솥밥신 · 솥밥|10~11층 영화관에서 오후 영화 한 편|따뜻한 커피와 영화 이야기|8층 리빙 매장에서 그릇 구경|콘타이 · 쌀국수
1|서점에서 고른 한 권|솥밥예찬 · 솥밥|별마당도서관에서 각자 고른 책 읽기|따뜻한 차를 마시며 서로의 책 소개|영풍문고에서 책갈피와 문구 구경|차이797 · 중식
2|포근한 집 꾸미기|정돈 · 돈카츠|리빙 매장에서 식탁과 조명 조합 고르기|커피와 디저트 나눠 먹기|침구 코너에서 겨울 이불 소재 비교|한우리 블랙 · 한식
3|책과 영화로 쉬는 날|이천가든 · 한식|영풍문고에서 원작 소설 찾아보기|따뜻한 라테와 간식|메가박스에서 예매한 영화 관람|파스타랑 · 파스타
4|한식과 느긋한 쇼핑|한일관 · 한식|리빙 매장에서 주방용품과 커피잔 구경|따뜻한 차와 케이크|영풍문고에서 요리책 골라 보기|수인 인사동 닭한마리 · 닭한마리
0|둘이 고르는 겨울 옷|광화문미진 · 메밀 요리|4층에서 신발과 가방을 맞춰 보기|커피 한 잔 마시며 쉬기|5층에서 코트와 니트 비교|본가스시 · 초밥
1|영화와 파스타|버니파스타 · 파스타|메가박스에서 오후 영화 관람|아메리카노와 디저트|별마당도서관에서 영화 관련 책 찾기|솥밥예찬 · 솥밥
2|서로를 위한 선물|가매일식 · 일식|향수와 화장품 매장에서 좋아하는 향 찾기|따뜻한 차로 휴식|패션 잡화 코너에서 소품 하나씩 골라 주기|JS가든 · 중식
3|덮밥과 실내 쇼핑|홍대개미 · 덮밥|운동화 매장에서 착화감 비교하기|커피와 빵으로 쉬기|스포츠 매장에서 운동복 둘러보기|게이트나인 · 태국 요리
4|영화와 따뜻한 면 요리|멘쇼쿠 · 면 요리|메가박스에서 오후 영화 보기|따뜻한 라테와 영화 이야기|패션 매장에서 겨울 소품 구경|오제제 · 돈카츠
0|식탁과 디저트 탐방|콘타이 · 태국 요리|8층에서 두 사람용 식기와 커트러리 맞춰보기|따뜻한 음료와 휴식|지하 1층 고메이494에서 디저트 고르기|솥밥신 · 솥밥
1|실내 게임 데이트|갓덴스시 · 초밥|펀시티에서 둘이 즐길 게임 고르기|핫초코로 잠시 쉬기|잡화 매장에서 서로 어울리는 소품 골라 주기|버니파스타 · 파스타
2|맛집과 식품관 나들이|게이트나인 무드 · 태국 요리|식품관에서 간식과 차 둘러보기|커피 마시며 마음에 든 간식 고르기|주방 코너에서 찻잔과 접시 구경|새벽집 · 한식
3|취향을 찾는 오후|파스타랑 · 파스타|패션 매장에서 서로에게 어울리는 색 고르기|따뜻한 밀크티와 디저트|영풍문고에서 사진집과 여행책 둘러보기|용호낙지한상 · 낙지 요리
4|서점과 피자 한 조각|피자 스탠드 by TAT · 피자|영풍문고에서 좋아하는 작가의 책 고르기|커피와 독서 시간|메가박스에서 늦은 오후 영화 보기|한일관 · 한식
0|향수와 액세서리|본가스시 · 초밥|1층에서 취향에 맞는 향수 찾기|따뜻한 커피와 휴식|4층 가방과 2층 부티크 구경|광화문미진 · 메밀 요리
1|운동화와 실내 사진 산책|차이797 · 중식|운동화와 스포츠웨어 매장 둘러보기|따뜻한 음료와 디저트|별마당도서관에서 서가를 배경으로 사진 남기기|갓덴스시 · 초밥
2|천천히 즐기는 한식|새벽집 · 한식|가전 코너에서 오디오와 생활가전 비교|커피 한 잔과 긴 휴식|의류 매장에서 니트와 목도리 맞춰보기|세이로무시효 · 찜 요리
3|영화와 덮밥 저녁|게이트나인 · 태국 요리|메가박스에서 영화 한 편 보기|따뜻한 차와 디저트|리빙 매장에서 향초와 집들이 선물 고르기|홍대개미 · 덮밥
4|겨울 옷과 책 쇼핑|오제제 · 돈카츠|패션 매장에서 겨울 외투와 신발 맞춰보기|커피와 베이커리|영풍문고에서 문구와 새 다이어리 고르기|멘쇼쿠 · 면 요리
`.trim().split('\n').map(r=>r.split('|'));
const cards=routes.map(([id,title,lunch,first,rest,second,dinner],i)=>{
 const [mall,food,cafe,url,parking]=malls[id];
 const stops=[['11:30',lunch],['13:00',first],['15:00',cafe+' · '+rest],['16:00',second],['18:30',dinner]];
 return `<article data-kind="${Number(id)+1}"><small>${String(i+1).padStart(2,'0')} · ${mall}</small><h3>${title}</h3><strong>점심과 저녁 · ${food}</strong>${stops.map(([time,what])=>`<p><b>${time}</b> ${what}</p>`).join('')}<footer><a href="${url}" target="_blank" rel="noopener">식당 안내 ↗</a>　<a href="${parking}" target="_blank" rel="noopener">시설 안내 ↗</a>　<a href="https://map.naver.com/p/search/${encodeURIComponent(mall+' 본관 지하주차장')}" target="_blank" rel="noopener">주차 검색 ↗</a></footer></article>`;
}).join('');
export const winter=`<section id="winter" class="cold"><small>수원 출발 · 한 건물에서 점심부터 저녁까지</small><h2>백화점·실내몰 하루 코스 20선</h2><p>5개 지점에 4코스씩 준비했어요. 점심 → 쇼핑·영화 → 카페 → 실내 활동 → 저녁 순서로, 입장 후 건물 밖으로 나가지 않아요.</p><aside><b>추위를 피하려면</b> 본관 지하주차장 안에서 매장 직결 엘리베이터 가까이에 주차하세요. 지하도 난방이 보장되지는 않아요. 실내 연결을 확인할 수 없거나 외부·별관 주차만 가능하면 방문을 미루세요.</aside><a href="#winter" class="only">실내 20개 모두 보기 →</a><div class="choices" role="group" aria-label="지점 선택">${['전체',...malls.map(m=>m[0])].map((k,i)=>`<label><input type="radio" name="winter-kind" value="${i}" ${i?'':'checked'}>${k} ${i?4:20}</label>`).join('')}</div><div class="indoor">${cards}</div><p>시간과 메뉴는 제안이에요. 영화 회차와 식당 영업, 주차 요금을 확인해 주세요. 대기가 길면 같은 층 실내 식당으로 바꾸세요.</p><a href="#courses" class="all">기존 여행 목록으로 돌아가기</a></section>`;
