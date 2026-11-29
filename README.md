# 그로위 아카데미 홈페이지 (groweeacademy.kr)

정적 HTML/CSS 사이트입니다. 이 폴더 전체를 웹 호스팅(Netlify, Cloudflare Pages, GitHub Pages, 일반 웹호스팅 등)의 루트에 올리면 됩니다.

## 페이지 (13개 + 404 안내)
/ · /about/ · /courses/ · /courses/beginner/ · /courses/intermediate/ · /courses/advanced/ ·
/courses/marketing-sales/ · /courses/planning-hr/ · /courses/dev-it/ · /courses/design-content/ ·
/process/ · /faq/ · /contact/

## 검색·AI 검색 파일
- sitemap.xml, robots.txt(검색엔진·AI 크롤러 모두 허용), llms.txt
- 각 페이지 <head>: 타이틀, 설명, canonical, Open Graph, Twitter 카드, JSON-LD 구조화 데이터
  (EducationalOrganization·LocalBusiness, Person, Course, FAQPage, HowTo, BreadcrumbList)

## 도메인 바꾸기 (한 번에)
도메인이 정해지면 growee-site-setup 폴더에서 아래 한 줄을 실행합니다.
    python3 set-domain.py 새도메인.kr
    python3 set-domain.py 새도메인.kr --email 대표메일@새도메인.kr   (메일도 함께 바꿀 때)
canonical, Open Graph, JSON-LD, sitemap.xml, robots.txt, llms.txt, 본문 표기, CNAME 파일이 모두 바뀝니다.

## 배포 (GitHub Pages)
- 이 폴더의 파일을 저장소 맨 위(루트)에 그대로 올리고, Settings > Pages에서 main 브랜치 / (root)를 선택합니다.
- 404.html은 없는 주소로 들어왔을 때 보여 주는 안내 페이지입니다(검색 제외).
- CNAME 파일에 연결할 도메인이 들어 있습니다(set-domain.py가 자동 작성).

## 오픈 후 할 일
1. 교육 문의 폼(구글 시트 접수): 구글 시트 '그로위 아카데미 교육 문의 접수'에서 확장 프로그램 > Apps Script를 열고
   growee-site-setup/google-apps-script.gs 내용을 붙여 넣은 뒤, 배포 > 새 배포 > 웹 앱(실행 계정: 나, 액세스: 모든 사용자)으로 배포합니다.
   웹 앱 URL은 assets/contact.js 맨 위 FORM_ENDPOINT에 이미 들어가 있습니다(2026-11-26). 스크립트를 새로 배포해 주소가 바뀌면 여기를 고치세요. 연결되면 신청이 시트에 쌓이고 알림 메일이 옵니다.
   비워 두면 방문자 메일 앱이 열립니다.
2. 구글 서치콘솔·네이버 서치어드바이저에 사이트 등록 후 https://groweeacademy.kr/sitemap.xml 제출
3. 네이버 스마트플레이스·구글 비즈니스 프로필에 같은 이름·주소·전화 등록
4. 대표 사진·현장 사진이 생기면 images/ 에 넣고 교체
