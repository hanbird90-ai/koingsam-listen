# 영어 나무 (tree/)

정적 파일만 쓰는 사이트예요(서버·결제·외부 서비스 없음, 글꼴 CDN만 사용). 이 폴더 밖의 파일은 건드리지 않아요.

## 구조
- `index.html` · `style.css` · `app.js` : 화면 틀. 화면은 모두 `data/*.js` 의 데이터로 만들어요.
- `art.js` : 직접 그린 SVG 그림 도구(블록·in/on/at·a/the·연음·박자·그림 카드).
- `data/index.js` : 데이터 파일 목록(`files`). **새 주제는 `data/t-이름.js` 를 만들고 목록에 한 줄 추가하면 끝**이에요. 코드는 고치지 않아요.
- `review/index.html` : 선생님 검수 화면(메뉴에 연결 안 됨, noindex).

## 주제 데이터 형식 (`data/t-*.js`)
`ET.addTopic({id, slug, n, sub, icon, bg, stuck, section('sound'면 발음 메뉴), mini('link'|'beat'), reason, art, lv:{A:{sc,cp,art,s:[[영어,한국어]],g:[['o',문장번호] | ['p',질문,보기들,정답번호]],a}, A1:{..}, B:{..}, B1:{sets:[[[영어,한국어],[영어,한국어]]],..}, C:{..}, C1:{.., school:[용어,설명], pr}}})`
- 6단계: A 새싹, A1 줄기, B 가지, B1 잎, C 꽃, C1 열매(`ET.LV`). 만들어진 단계만 탭에 보여요.
- 층(A/B/C)이 없으면 그 탭·버튼은 자동으로 숨겨져요. 코스·막힘 풀기에는 데이터가 있는 주제만 나와요.
- `games`: `{t:'order',ko,words:[...]}`(눌러서 순서 맞추기) 또는 `{t:'pick',q,opts:[...],a:정답번호}`(고르기).
- `art.type`: `blocks` `prep` `article` `link` `beat` `cards`. 문장에 `link`/`beat` 를 넣으면 문장 카드 밑에 작은 그림이 붙어요.
- `ET.site`(`data/site.js`): 후기·선생님 소개·수업·교재. 비어 있으면 화면과 메뉴에서 숨겨져요.

## 소리 파일 규칙 (이번에는 만들지 않았어요)
`tree/audio/<주제 slug>/<번호 2자리>.mp3` 예: `tree/audio/order/01.mp3`
- 번호는 그 주제의 A → A1 → B → B1 → C → C1 문장 차례예요. 검수 화면에 각 문장의 정확한 파일 경로가 적혀 있어요.
- 파일이 있을 때만 “듣기” 버튼이 보여요(없으면 숨김).
- slug: order, prep, article, be, thirds, verbform, basicverbs, phrasal, linking, rhythm, fv, th, rl, vowel, final, cluster

## 기록
문장첩·출석·챌린지는 localStorage(`et_*`)에만 저장하고, 모든 접근은 try/catch 예요.
