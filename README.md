# 먹고 걷고

수원에서 출발하는 2박 3일 40개, 일출 1박 2일 20개, 근교 1박 2일 20개와 별도 당일치기 20선입니다.

## 휴대폰에서 보기

웹 주소: https://jjackpark.github.io/TRAVEL-NOTE/

- 안드로이드: Chrome에서 열고 메뉴 → 홈 화면에 추가
- 아이폰: Safari에서 열고 공유 → 홈 화면에 추가

웹 바로가기이며 앱 설치나 오프라인 저장 기능은 없습니다. 수정 후에는 새로고침해 주세요.

## 내용과 사진

- [수원 근교 1박 2일](https://jjackpark.github.io/TRAVEL-NOTE/dist/index.html#nearby)과 [근교 당일치기](https://jjackpark.github.io/TRAVEL-NOTE/dist/nearby.html)
- 본편 표지 80장, 일정 738장, 당일치기 표지 20장입니다. 같은 항목의 확대 보기와 사진 링크는 중복 집계하지 않습니다.
- 1박 2일 코스는 토요일 출발을 기준으로 합니다. 한국관광공사 관광정보를 2026-12-26에 확인했으며 운영시간과 휴무는 변경될 수 있습니다.
- 다른 식당의 음식 참고 사진과 지역 풍경을 쓴 경우 상세 화면에 표시합니다. 출처와 이용 조건은 PHOTO-CREDITS.md에 정리했습니다.

사진 출처 표시는 재배포 허가를 의미하지 않습니다. 자유 이용 라이선스가 없는 매장 후기·관광정보 사진의 권리는 원 게시자에게 있습니다.

## 컴퓨터에서 수정하기

기존 2박 3일 코스는 `data/`에서 관리합니다. 일출 여행은 `sunrise.mjs`, 근교 숙박 여행은 `weekends.mjs`, 당일치기는 `nearby.mjs`에서 관리합니다. 두 종류의 숙박 코스는 각각 `sunrise-stops.json`, `nearby-stops.json`의 방문지 자료를 사용합니다.

`node validate-courses.mjs`로 일정과 사진 중복을 검사하고 `node build.mjs`로 두 페이지를 생성하세요. `node preview.mjs`로 로컬 서버를 시작할 수 있습니다. GitHub Pages는 main 브랜치의 루트 폴더를 게시합니다.
