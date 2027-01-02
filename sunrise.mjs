import { views } from './dawn.mjs';
import fs from 'node:fs';
const photos=JSON.parse(fs.readFileSync(new URL('./sunrise-photos.json',import.meta.url),'utf8'));
// 지역, 도시, 예상 운전 시간, 일출 지점, 감상 팁, 첫날 두 곳, 숙박 지역, 다음 날 산책
const routes = `
수도권|인천|1–2|거잠포 선착장|매도랑의 상어 지느러미 모양을 찾아보세요. 작업 부두를 피해 해안도로 보행로에 머물러요.|을왕리해수욕장|마시안해변|영종도 용유역|무의도 하나개해수욕장
수도권|인천|1–1.5|소래포구 해오름광장|배곧 너머로 밝아지는 하늘과 수로에 비치는 빛을 광장 난간 안쪽에서 담아요.|인천대공원|소래역사관|소래포구역|소래습지생태공원
수도권|양평|1–2|두물머리|느티나무 옆에서 물안개와 황포돛배를 한 화면에 담아요. 산 너머로 해가 보일 때까지 기다려요.|양평군립미술관|세미원|양수역|물의정원
강원|고성|3–4|송지호해수욕장|일반 해변은 오전 6시부터 개방돼요. 일출이 6시 30분 이후인 날을 고르세요. 백사장에서 죽도 실루엣을 옆에 두고 수평선을 바라봐요.|왕곡마을|송지호 관망타워|고성 오호리|천진해수욕장
강원|속초|3–4|영금정|파도가 높으면 해상 정자 대신 동명항 육지 쪽에서 바위에 부딪히는 물결을 봐요.|속초관광수산시장|영랑호|동명항|아바이마을
강원|양양|2.5–3.5|낙산해수욕장|의상대 쪽 절벽을 왼편에 두고 모래사장에서 아침을 맞아요.|하조대해수욕장|오산리선사유적박물관|낙산해변|낙산사
강원|강릉|3–4|정동진해변|역 밖 공용 해변에서 기찻길과 바다가 나란히 이어지는 풍경을 즐겨요.|안목해변|모래시계공원|정동진역|하슬라아트월드
강원|동해|3–4|추암해변 촛대바위|해변에서 바위 윤곽을 먼저 찾아요. 어두울 때는 갯바위에 올라가지 않아요.|묵호항|논골담길|추암해변|추암 조각공원
강원|삼척|3.5–4.5|맹방해수욕장|덕봉산을 오른쪽에 두고 긴 모래사장 위로 번지는 빛을 따라 걸어요.|죽서루|삼척해수욕장|삼척 시내|덕봉산 해안생태탐방로
경상|울진|4–5|망양정해수욕장|왕피천이 바다와 만나는 풍경을 해변 쪽에서 봐요. 하구의 모래톱은 피하세요.|성류굴|왕피천공원|울진읍|망양정
경상|영덕|4–5|강구항 해파랑공원|방파제에 들어가지 않고 광장에서 항구와 동쪽 하늘을 함께 담아요.|삼사해상공원|강구대게거리|강구항|영덕 해맞이공원
경상|포항|4–5|호미곶 해맞이광장|바다 위 상생의 손과 해가 가까워 보이도록 광장에서 좌우로 자리를 바꿔 봐요.|구룡포 일본인가옥거리|구룡포항|구룡포|국립등대박물관
경상|경주|4–5|문무대왕릉 봉길해변|대왕암 사이로 밀려드는 파도가 햇빛을 받을 때를 기다려요.|불국사|감은사지|감포항|양남 주상절리 파도소리길
경상|울산|4–5|간절곶|소망우체통 근처 잔디광장에서 등대와 바다를 번갈아 감상해요.|진하해수욕장|강양항|진하해변|나사해수욕장
경상|부산|4–5.5|송정해수욕장|죽도공원 쪽 정자를 배경에 넣고 서퍼들의 움직임을 지켜봐요.|해운대해수욕장|청사포|부산 송정해변|해동용궁사
경상|거제|4.5–5.5|학동흑진주몽돌해변|파도가 빠질 때 나는 몽돌 소리를 들어요. 젖은 돌에서 떨어져 감상하세요.|바람의 언덕|신선대 전망대|학동몽돌해변|구조라해수욕장
경상|남해|4–5|상주은모래비치|솔숲 밖 백사장에서 섬과 산등성이 위로 밝아지는 여명을 봐요. 겨울 남동쪽 하늘이 특히 좋아요.|남해독일마을|물건방조어부림|남해 상주해변|송정솔바람해변
전라|여수|4–5|무슬목해변|소나무 사이로 보이는 형제섬과 잔잔한 여명을 담아요. 물가의 미끄러운 돌을 조심해요.|이순신광장|돌산공원|돌산읍 우두리|전라남도해양수산과학관
전라|고흥|4–5|남열해돋이해수욕장|백사장 뒤편에서 수평선을 바라봐요. 남쪽으로 열린 해변이라 겨울 해돋이에 잘 맞아요.|고흥우주발사전망대|용바위|고흥 영남면 남열리|팔영대교
충청|당진|1–2|왜목마을 해수욕장|동쪽 바다 건너 산자락과 장고항 방향의 바위 윤곽을 찾아요. 물때에 따라 반영이 달라져요.|삽교호 관광지|함상공원|왜목마을|장고항
`.trim().split('\n');

const astronomy = 'https://astro.kasi.re.kr/life/pageView/6';
import {day,meal,visit,map} from './short-trip.mjs';
const stops=JSON.parse(fs.readFileSync(new URL('./sunrise-stops.json',import.meta.url)));
const breakfastMenus=['반반 칼국수','순대국','차돌해장국','회덮밥','전복죽','생선구이','순두부전골','고등어구이+나베','대게해물라면','국밥','전복물회','바다케이크와 크림라떼','우럭구이','회덮밥','돼지국밥','해물된장','전복죽','소머리국밥','삼겹살 백반','회덮밥'];
export const sunrise=routes.map((row,i)=>{
  const [region,city,hours,spot,tip,a,b,base,walk]=row.split('|');
  const {places:[first,second,dawn,last],meals:[dinner,breakfast,lunch]}=stops[i];
  const late=[0,7,8].includes(i);
  const afterSunrise=visit(last,late?'08:40':i===3?'11:00':'10:30',walk+'에서 여유롭게 한 시간 정도 둘러봐요.');
  const morning=meal(breakfast,late?'10:15':i===3?'09:40':'09:00','아침',breakfastMenus[i]);
  const sunriseStop=visit(dawn,'일출 30분 전',tip,i===7?'일출은 상시 개방되는 해변에서 봐요. 출렁다리는 오전 9시부터 이용할 수 있어요.':'해가 뜨기 전에는 지정된 관람 구역을 이용하고 출입 통제 안내를 따라 주세요.','일출');
  sunriseStop.name=spot;
  const nextDay=[sunriseStop,...(late?[afterSunrise,morning]:[morning,afterSunrise]),meal(lunch,late?'13:30':'12:40','점심')];
  const onSite=[2,4,6,7,11,13,15].includes(i);
  const hero_photo=i===4?{url:'images/sunrise/sokcho.jpg',alt:'속초 일출 · 지역 참고 사진',source:'https://commons.wikimedia.org/wiki/File:Sunrise_in_Sokcho.jpg',credit:'Christophe95',license:'CC BY-SA 4.0',license_url:'https://creativecommons.org/licenses/by-sa/4.0/'}:photos[i];
  const guide={view:views[i],tip,spot,astronomy,map:map(city+' '+spot),parking:map(city+' '+spot+' 주차장'),label:i===4?'속초 일출':(onSite?'현장 풍경':'주변 풍경')+' · '+hero_photo.alt};
  return {dawn:guide,hero_photo,id:'sunrise-'+(i+1),order:40+i,region,city,drive:'약 '+hours+'시간',english:'SUNRISE',kicker:'SUNRISE / '+String(i+1).padStart(2,'0'),
    title:spot+' 일출',summary:a+'에서 시작해 '+base+'에서 하룻밤. 해돋이 뒤에는 '+walk+'까지.',
    themes:['일출',city==='양평'?'산책':'바다','맛집'],season:i===3?['가을','겨울']:['사계절'],
    days:[day(1,base,a+'부터 '+b+'까지',[
      visit(first,'13:30','점심을 먹고 '+a+'에서 여행을 시작해요.'),
      visit(second,'15:30',b+'에서 오후 풍경을 즐겨요.'),
      meal(dinner,i===9?'17:30':'18:00','저녁')]),
      day(2,spot,spot+'에서 맞는 아침',nextDay)],
    stay:{area:base+' 숙박',note:spot+'까지 새벽 이동 시간과 주차 후 걷는 시간을 더해 출발 시각을 정하세요.'},
    tips:['한국천문연구원에서 여행 날짜와 인근 지역의 일출 시각을 확인하세요. 지형과 계절에 따라 해가 보이는 위치와 시간이 달라져요.','전날 기상과 출입 통제를 확인하고 손전등과 방풍 재킷을 챙기세요.',...(late?['산책 뒤 늦은 아침을 먹어요. 간단한 간식을 준비하고 짐은 일출 전에 정리해 두세요.']:[])],
    research_note:'한국관광공사 관광정보 기준 · 토요일 출발 자차 일정. 실제 운영 여부는 당일 확인하세요.',
    sources:[{url:astronomy,label:'한국천문연구원 일출 시각'},{url:map(spot),label:spot+' 지도'}]};
});
