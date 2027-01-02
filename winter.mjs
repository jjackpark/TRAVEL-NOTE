const plans=[
 ['수원','suwon','별마당도서관에서 책 한 권 고르기','잇토피아에서 점심','메가박스에서 영화 한 편 보기','영화 시작 시간에 맞춰 점심 시간을 잡고, 도서관에 자리가 없으면 영풍문고를 둘러보세요.'],
 ['안성','anseong','영풍문고에서 서로에게 추천할 책 찾기','실내 식당가에서 점심','아쿠아필드 실내 찜질 공간에서 쉬기','야외 풀은 제외해요. 찜질 시설의 이용권과 입장 가능 시간을 먼저 확인하세요.'],
 ['하남','hanam','메가박스에서 오전 영화 보기','잇토피아에서 늦은 점심','영풍문고에서 여행책 구경하기','오전 상영이 없으면 서점부터 들르고 식사 뒤에 영화를 보세요.']
];
export const winter=`<section id="winter" class="cold"><small>수원 출발 · 영하 10°C 기준</small><h2>밖에서 걷지 않는 실내 하루</h2><p>식사와 활동을 한 건물에 모았어요. 야외 산책과 노천 시설은 제외했어요. 주차장에서 실내로 바로 연결되는지 확인하고, 실외 주차만 가능하면 무리하지 마세요.</p><div>${plans.map(([city,id,a,b,c,n])=>`<article><h3>스타필드 ${city}</h3><p><b>오전</b> ${a}</p><p><b>점심</b> ${b}</p><p><b>오후</b> ${c}</p><p>${n}</p><a href="https://www.starfield.co.kr/${id}/main.do" target="_blank" rel="noopener">운영·주차 안내 ↗</a>　<a href="https://map.naver.com/p/search/${encodeURIComponent('스타필드 '+city)}" target="_blank" rel="noopener">지도 ↗</a></article>`).join('')}</div><p>직접 고른 한파용 일정이에요. 실시간 기온과 연동되지 않아요. 영화·찜질은 별도 요금이 들어요.</p><a href="#winter" class="only">실내 일정만 보기</a><a href="#courses" class="all">야외 포함 전체 일정 보기</a></section>`;
