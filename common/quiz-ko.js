// Shared Korean presentation for English quiz engines. Leave game IDs, saves and unlock logic intact.
(()=>{
'use strict';
if(!window.quizKorean)return;
const {i,rows,words,facts}=window.quizKorean;
const $=id=>document.getElementById(id);
const hero=['뮤','사나','록'][i];
const game=['미국 50개 주','일본 47개 도도부현','유럽','아시아'][i]+' 지도 퀴즈';
const character=/-(muse|sana|rock)\//.test(location.pathname);
const cap=['주도','소재지','수도','수도'][i],flag=['주 깃발','깃발','국기','국기'][i];
const dict=Object.assign(Object.create(null),{
 "Start": "게임 시작",
 "New game / continue": "새 게임 · 이어하기",
 "New or continue": "처음 또는 이어하기",
 "Start over": "처음부터",
 "Keep records, restart": "기록을 남기고 다시 시작",
 "Keep learning records": "학습 기록 유지",
 "Full reset and": "전체 초기화 후",
 "Erase all records and settings": "기록 및 설정 모두 삭제",
 "How to buy": "구매 방법",
 "Full version ¥300": "정식판 300엔",
 "One-time purchase, no extra fees": "1회 구매 · 추가 요금 없음",
 "One-time purchase · no extra charges": "한 번 구매하면 추가 결제 없이 이용해요",
 "Buy on BOOTH.": "BOOTH에서 구매하세요.",
 "Buy on BOOTH": "BOOTH에서 구매",
 "Enter it in “Unlock”.": "‘잠금 해제’에 코드를 입력하세요.",
 "Full-version extras": "정식판 혜택",
 "All modes and voices": "모든 모드와 음성",
 "Clear all 50 for a": "50개 주를 모두 완료하면",
 "Clear all 47 for a": "47곳을 모두 완료하면",
 "Clear all 49 for a": "49개국을 모두 완료하면",
 "secret outfit!": "비밀 의상 공개!",
 "Tap the gold badge for a": "금색 배지를 누르면",
 "rare secret pose!": "희귀 비밀 포즈 등장!",
 "Unlock": "잠금 해제",
 "Unlock the full version": "정식판 잠금 해제",
 "Purchase code": "구매 코드",
 "Use the code in the PDF you get after purchase.": "구매한 PDF에 적힌 코드를 사용하세요.",
 "Please enter the 6-digit code.": "6자리 코드를 입력하세요.",
 "Please enter 6 digits.": "숫자 6자리를 입력하세요.",
 "6-digit code": "6자리 코드",
 "6 digits": "숫자 6자리",
 "That code doesn't match. Please check it and try again.": "코드가 맞지 않아요. 확인 후 다시 입력하세요.",
 "This browser can't check the code.": "이 브라우저에서는 코드를 확인할 수 없어요.",
 "Already bought it? Enter your code": "이미 구매하셨나요? 코드를 입력하세요",
 "Buy ¥300": "300엔에 구매",
 "This is a full-version feature": "정식판 전용 기능이에요",
 "Full version only": "정식판 전용",
 "Your free-trial progress carries over as it is.": "체험판에서 진행한 기록은 유지돼요.",
 "Full version": "정식판",
 "Full": "정식판",
 "Free trial": "무료 체험",
 "Trial": "체험판",
 "Multilingual Edition": "다국어판",
 "Other series": "다른 시리즈",
 "Other": "다른",
 "series": "시리즈",
 "Series": "시리즈",
 "More quizzes": "다른 시리즈",
 "World Tour Series": "세계 여행 시리즈",
 "Japan Tour Series": "일본 여행 시리즈",
 "Study series": "학습 시리즈",
 "Study tips": "학습 요령",
 "How to play": "게임 방법",
 "How to install": "설치 방법",
 "How to": "설치",
 "install": "방법",
 "Install": "설치 방법",
 "Installation": "설치 방법",
 "About": "게임 소개",
 "About this quiz": "게임 소개",
 "Links": "공식 링크",
 "Official links": "공식 링크",
 "Official": "공식",
 "links": "링크",
 "About Mu": "뮤 소개",
 "About Sana": "사나 소개",
 "About Rock": "록 소개",
 "Mu": "뮤",
 "Sana": "사나",
 "Rock": "록",
 "Deep": "딥",
 "The first agent secretary": "첫 번째 에이전트 비서",
 "The sixth agent secretary": "여섯 번째 에이전트 비서",
 "AI Assistant No. 5": "다섯 번째 AI 비서",
 "From Japan": "일본 출신",
 "From: the USA": "미국 출신",
 "Read more ▽": "더 읽기 ▽",
 "Show less △": "접기 △",
 "Read more (full version only)": "더 읽기 (정식판 전용)",
 "Voice OFF": "음성 끔",
 "Voice ON": "음성 켬",
 "Title voice on/off": "타이틀 음성 켜기 또는 끄기",
 "Turn the title voice on/off": "타이틀 음성 전환",
 "Are you sure?": "계속할까요?",
 "All records and settings will be reset.": "모든 기록과 설정이 초기화돼요.",
 "Your full-version unlock is kept.": "정식판 이용 권한은 유지돼요.",
 "Cancel": "취소",
 "Close": "닫기",
 "Reset": "초기화",
 "Full reset": "전체 초기화",
 "Reset all": "전체 초기화",
 "Yes, reset all": "모두 초기화",
 "Erase all": "모두 삭제",
 "Reset best": "최고 기록 초기화",
 "Restart": "다시 시작",
 "Restart this mode from the beginning?": "현재 모드를 처음부터 다시 시작할까요?",
 "Restart this mode and keep learning records?": "학습 기록을 유지하고 이 모드를 다시 시작할까요?",
 "Reset this mode's progress and start over?": "진행 상황을 초기화하고 다시 시작할까요?",
 "(Progress in this mode will be cleared.)": "(현재 모드의 진행 상황이 지워져요.)",
 "Your review list is kept.": "복습 목록은 유지돼요.",
 "Yes, restart": "다시 시작",
 "Reset your progress in every mode": "모든 모드의 진행 기록을 지우고",
 "and start over?": "처음부터 다시 시작할까요?",
 "(Review lists and the fact book are kept.)": "(복습 목록과 도감은 유지돼요.)",
 "This erases progress in every mode. Your review list is kept. Continue?": "모든 모드의 진행 기록을 지울까요? 복습 목록은 유지돼요.",
 "USA Map Quiz": "미국 지도 퀴즈",
 "US Map Quiz": "미국 지도 퀴즈",
 "USA 50 States Map Quiz": "미국 50개 주 지도 퀴즈",
 "US 50 States Map Quiz": "미국 50개 주 지도 퀴즈",
 "50 U.S. States Map Quiz": "미국 50개 주 지도 퀴즈",
 "Europe Map Quiz": "유럽 지도 퀴즈",
 "Japan Map Quiz": "일본 지도 퀴즈",
 "Japan 47 Prefectures Map Quiz": "일본 47개 도도부현 지도 퀴즈",
 "JAPAN": "일본",
 "Japan": "일본",
 "47 PREFECTURES": "47개 도도부현",
 "47 Prefectures": "47개 도도부현",
 "Japan 47 Prefectures": "일본 47개 도도부현",
 "Europe": "유럽",
 "EUROPE": "유럽",
 "ASIA": "아시아",
 "Asia": "아시아",
 "Asia Map Quiz": "아시아 지도 퀴즈",
 "50 U.S. STATES": "미국 50개 주",
 "50 US states": "미국 50개 주",
 "50 U.S. States": "미국 50개 주",
 "US 50 States": "미국 50개 주",
 "30 Asian countries and regions": "아시아 30개 국가·지역",
 "49 European countries": "유럽 49개국",
 "Map Quiz": "지도 퀴즈",
 "MAP QUIZ": "지도 퀴즈",
 "Correct": "정답",
 "Correct!": "정답!",
 "Incorrect": "오답",
 "Streak": "연속",
 "Done": "진행",
 "Progress": "진행",
 "Quiz": "퀴즈",
 "Random": "무작위",
 "Regions": "지역순",
 "By region": "지역순",
 "Silhouette": "윤곽",
 "Flags": "깃발",
 "Flag": "깃발",
 "Capitals": "수도",
 "Capital": "수도",
 "Capital quiz": "수도 퀴즈",
 "Learn": "학습",
 "Review": "복습",
 "Tour": "자동 해설",
 "Auto tour": "자동 해설",
 "Title": "타이틀",
 "Back to title": "타이틀로",
 "Back to the title screen": "타이틀로 돌아가기",
 "Find": "찾기",
 "Region": "지역",
 "All": "전체",
 "All regions": "전체 지역",
 "Type it": "직접 입력",
 "Type the prefecture name": "도도부현 이름을 한글로 입력",
 "Answer": "정답 확인",
 "Check": "확인",
 "Close! That's a neighboring prefecture. Try again.": "아까워요! 이웃 지역이에요. 다시 도전해 보세요.",
 "Close! Those names are similar. Try again.": "이름이 비슷해요. 다시 도전해 보세요.",
 "Almost! Check the spelling and try again.": "거의 맞았어요! 철자를 다시 확인하세요.",
 "Which prefecture is highlighted?": "표시된 도도부현은 어디일까요?",
 "What is the capital of the highlighted prefecture?": "표시된 도도부현의 청사 소재지는 어디일까요?",
 "Which prefecture has this capital? Tap it on the map": "이 도시가 청사 소재지인 도도부현을 지도에서 누르세요",
 "Which prefecture has this flag?": "어느 도도부현의 깃발일까요?",
 "Which prefecture has this shape?": "어느 도도부현의 모양일까요?",
 "Which state is highlighted?": "표시된 주는 어디일까요?",
 "Which state has this capital?": "이 도시가 주도인 주는 어디일까요?",
 "Which state has this shape?": "어느 주의 모양일까요?",
 "Whose flag is this?": "어느 주의 깃발일까요?",
 "Which country's flag is this?": "어느 나라의 깃발일까요?",
 "Find it and tap it on the map": "지도에서 찾아 눌러 보세요",
 "Find it on the map and tap": "지도에서 찾아 눌러 보세요",
 "Wrong… (it will come up again later)": "아쉬워요! 나중에 다시 나와요.",
 "(It will come up again later.)": "(나중에 다시 나와요.)",
 "Featured": "주제 지역",
 "Neighbors": "이웃 지역",
 "Map:": "지도:",
 "Map data:": "지도 자료:",
 "Flags:": "깃발:",
 "Topics": "주제",
 "Contents": "목차",
 "Normal": "보통",
 "Fast": "빠르게",
 "Slow": "느리게",
 "Play": "재생",
 "Pause": "일시 정지",
 "Slide speed": "재생 속도",
 "Previous topic": "이전 주제",
 "Next topic": "다음 주제",
 "Next →": "다음 →",
 "Finish →": "결과 보기 →",
 "Mode complete!": "모드 완료!",
 "No mistakes! Congratulations!": "모두 정답! 축하해요!",
 "Perfect score!": "만점!",
 "Finished!": "완료!",
 "Complete!": "완료!",
 "Prev region": "이전 지역",
 "Next region": "다음 지역",
 "Play again": "다시 하기",
 "Auto tour topics": "자동 해설 주제",
 "Mastery map": "학습 현황 지도",
 "Mastered": "완료",
 "Practicing": "연습 중",
 "Weak": "복습 필요",
 "Not yet": "미학습",
 "Tap a prefecture to see your record": "도도부현을 눌러 기록을 확인하세요",
 "Fact book": "도감",
 "Open the fact book": "도감 열기",
 "Not found yet": "아직 발견하지 못했어요",
 "Outfits": "의상",
 "Wear": "입기",
 "Wearing": "착용 중",
 "Locked": "잠김",
 "Clear quizzes to collect outfits!": "퀴즈를 완료하고 의상을 모아 보세요!",
 "Open in browser": "브라우저에서 열기",
 "Save with the button, or press and hold the image.": "저장 버튼을 누르거나 이미지를 길게 누르세요.",
 "Save image": "이미지 저장",
 "Share result": "결과 공유",
 "If you enjoyed it, your support would mean a lot.": "재미있게 즐기셨다면 응원해 주세요!",
 "Support on Ofuse": "Ofuse에서 후원하기",
 "QUICK PLAY": "바로 도전",
 "Blank map": "백지도",
 "Blank map ›": "백지도 ›",
 "Blank": "백",
 "map": "지도",
 "Map": "지도",
 "Simple mode": "간단 모드",
 "North first": "북쪽부터",
 "South first": "남쪽부터",
 "Shuffle all": "무작위",
 "Map area": "지도 범위",
 "Map menu": "지도 메뉴",
 "Area": "범위",
 "Menu": "메뉴",
 "Zoom": "확대",
 "Reset map zoom": "배율 초기화",
 "Zoom in": "확대",
 "Zoom out": "축소",
 "Question": "문제",
 "Results": "결과",
 "Capitals filled in": "소재지 완료",
 "Places filled in": "지역 완료",
 "Time trial": "시간 도전",
 "Time": "시간",
 "Practice time": "연습 시간",
 "Practice": "연습",
 "(practice)": "(연습)",
 "Best": "최고 기록",
 "Off": "끔",
 "On": "켬",
 "Change correct sound": "정답 소리 바꾸기",
 "Sound": "소리",
 "Theme": "테마",
 "Night mode": "야간 모드",
 "Misses": "오답",
 "Mistakes": "오답",
 "Accuracy": "정답률",
 "New personal best!": "최고 기록 경신!",
 "Personal best!": "최고 기록!",
 "Retry missed questions": "틀린 문제 다시 풀기",
 "View map": "지도 보기",
 "Return to map": "지도로 돌아가기",
 "Practice again": "다시 연습하기",
 "Back to tips": "학습 요령으로",
 "Partial": "일부",
 "Solved labels": "정답 표시",
 "Start a new round": "새 문제 시작",
 "Try another spot.": "다른 곳을 눌러 보세요.",
 "First-try score.": "첫 시도 성적",
 "in a row!": "연속 정답!",
 "Print map": "지도 인쇄",
 "Print worksheet": "문제지 인쇄",
 "Print answers": "정답지 인쇄",
 "Print area": "인쇄 범위",
 "Print": "인쇄",
 "Recent times": "최근 기록",
 "No times yet": "아직 기록이 없어요",
 "Regional rounds, reviews and late starts count as practice.": "지역별 문제, 복습, 도중 시작은 연습으로 기록돼요.",
 "States": "주",
 "State": "주",
 "Prefectures": "도도부현",
 "Prefecture": "도도부현",
 "Countries": "국가",
 "Country": "국가",
 "Answers": "정답지",
 "Worksheet": "문제지",
 "Name": "이름",
 "Correct states": "맞힌 주",
 "Correct capitals": "맞힌 소재지",
 "Correct countries": "맞힌 국가",
 "Spin compass": "나침반 돌리기",
 "Add to Home Screen": "홈 화면에 추가",
 "Copy page URL": "페이지 주소 복사",
 "Page URL": "페이지 주소",
 "Game URL": "게임 주소",
 "Copy": "복사",
 "Copied!": "복사 완료!",
 "Scroll down and choose “Add to Home Screen”.": "아래로 내려 ‘홈 화면에 추가’를 선택하세요.",
 "Turn on “Open as Web App” if shown, then tap “Add”.": "‘웹 앱으로 열기’가 보이면 켜고 ‘추가’를 누르세요.",
 "Tap the ⋮ menu at the top right of Chrome.": "Chrome 오른쪽 위의 ⋮ 메뉴를 누르세요.",
 "Choose “Add to Home screen” or “Install app”.": "‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요.",
 "Tap “Install” or “Add” to confirm.": "‘설치’ 또는 ‘추가’를 누르세요.",
 "Computer (Chrome or Edge)": "PC (Chrome 또는 Edge)",
 "Read more": "더 읽기",
 "Show less": "접기",
 "Share on X": "X에 공유",
 "Result card": "기념 카드",
 "Share with image": "이미지와 공유",
 "Open X": "X 열기",
 "Save image and open X": "이미지 저장 후 X 열기",
 "Share image": "이미지 공유",
 "Share your results": "결과 공유",
 "Preparing your result card…": "기념 카드를 준비하고 있어요…",
 "Play again tomorrow (or keep going in the full version)": "내일 다시 도전하거나 정식판에서 계속하세요",
 "That's today's 5 questions": "오늘의 다섯 문제를 모두 풀었어요",
 "The country to find glows red": "찾아야 할 나라가 빨갛게 빛나요",
 "Wrong taps are fine — keep trying": "틀려도 다시 도전할 수 있어요",
 "Find it among a few countries in the same region": "같은 지역의 후보 중에서 찾아요",
 "No hints — search the whole map": "힌트 없이 지도 전체에서 찾아요",
 "Only one tap!": "기회는 한 번뿐이에요!",
 "Close video": "동영상 닫기",
 "Seek": "재생 위치",
 "Mute": "음소거",
 "Unmute": "소리 켜기",
 "Play Mu at work with sound": "일하는 뮤를 소리와 함께 재생",
 "Play Rock at work with sound": "일하는 록을 소리와 함께 재생",
 "Play Sana at work with sound": "일하는 사나를 소리와 함께 재생",
 "Mu at work": "일하는 뮤",
 "Rock at work": "일하는 록",
 "Sana at work": "일하는 사나",
 "New England": "뉴잉글랜드",
 "Mid-Atlantic": "중부 대서양 연안",
 "Middle Atlantic": "중부 대서양 연안",
 "East North Central": "중북부 동부",
 "West North Central": "중북부 서부",
 "South Atlantic": "남부 대서양 연안",
 "East South Central": "중남부 동부",
 "West South Central": "중남부 서부",
 "Mountain": "산악 지대",
 "Pacific": "태평양 연안",
 "Northeast": "북동부",
 "Midwest": "중서부",
 "South": "남부",
 "West": "서부",
 "Hokkaido & Tohoku": "홋카이도·도호쿠",
 "Kyushu & Okinawa": "규슈·오키나와",
 "Tohoku": "도호쿠",
 "Kanto": "간토",
 "Chubu": "주부",
 "Kinki": "긴키",
 "Kansai": "간사이",
 "Chugoku": "주고쿠",
 "Shikoku": "시코쿠",
 "Kyushu": "규슈",
 "Nordic": "북유럽",
 "Baltic": "발트",
 "Western": "서유럽",
 "Eastern": "동유럽",
 "Southern": "남유럽",
 "Balkans": "발칸반도",
 "Caucasus": "캅카스",
 "Baltic states": "발트 3국",
 "Caucasus & Turkey": "캅카스와 튀르키예",
 "East Asia": "동아시아",
 "Southeast Asia": "동남아시아",
 "South Asia": "남아시아",
 "Central Asia": "중앙아시아",
 "Sea of Japan": "동해",
 "Yellow Sea": "황해",
 "East China Sea": "동중국해",
 "South China Sea": "남중국해",
 "Gulf of Thailand": "타이만",
 "Java Sea": "자바해",
 "Andaman Sea": "안다만해",
 "Bay of Bengal": "벵골만",
 "Arabian Sea": "아라비아해",
 "Indian Ocean": "인도양",
 "Philippine Sea": "필리핀해",
 "Caspian Sea": "카스피해",
 "Strait of Malacca": "말라카 해협",
 "Taiwan Strait": "대만 해협",
 "Tsushima Strait": "대한 해협",
 "Black Sea": "흑해",
 "Mediterranean Sea": "지중해",
 "Adriatic Sea": "아드리아해",
 "Baltic Sea": "발트해",
 "North Sea": "북해",
 "Atlantic Ocean": "대서양",
 "Pacific Ocean": "태평양",
 "Gulf of Mexico": "멕시코만",
 "Aegean Sea": "에게해",
 "English Channel": "영국 해협",
 "Sea of Okhotsk": "오호츠크해",
 "Seto Inland Sea": "세토 내해",
 "Japan Sea": "동해",
 "JAPAN 47 PREFECTURES": "일본 47개 도도부현",
 "Begin or continue": "처음 또는 이어하기",
 "Start again": "처음부터",
 "How to Play": "게임 방법",
 "Close profile": "소개 닫기",
 "Close the profile": "소개 닫기",
 "Tokyo Map Quiz (Japanese)": "도쿄도 지도 퀴즈 (일본어)",
 "Saitama Map Quiz (Japanese)": "사이타마현 지도 퀴즈 (일본어)",
 "Aichi Map Quiz (Japanese)": "아이치현 지도 퀴즈 (일본어)",
 "Kanagawa Map Quiz (Japanese)": "가나가와현 지도 퀴즈 (일본어)",
 "Japan · 47 Prefectures": "일본 47개 도도부현",
 "State flags": "주 깃발",
 "Prefectural flags": "도도부현 깃발",
 "State capitals": "주도",
 "Prefectural capitals": "청사 소재지",
 "Choose X to share your result and image.": "결과와 이미지를 공유하려면 X를 선택하세요.",
 "On iPhone, swipe left through the apps and tap “More” if X is missing.": "iPhone에서 X가 보이지 않으면 앱 목록을 왼쪽으로 밀고 ‘더 보기’를 누르세요.",
 "The image will be copied. Paste it into X with Ctrl+V (⌘+V on Mac).": "이미지가 복사돼요. X에서 Ctrl+V(Mac은 ⌘+V)로 붙여 넣으세요.",
 "Choose X to share your image.": "이미지를 공유할 앱으로 X를 선택하세요.",
 "Save the image and attach it to your post on X.": "이미지를 저장하고 X 게시물에 첨부하세요.",
 "Attach the saved image to your post on X.": "저장한 이미지를 X 게시물에 첨부하세요.",
 "Image copied! Paste it into X with Ctrl+V (⌘+V on Mac).": "이미지를 복사했어요! X에서 Ctrl+V(Mac은 ⌘+V)로 붙여 넣으세요.",
 "Check your image and post text in X.": "X에서 이미지와 글을 확인하세요.",
 "Image unavailable. Sharing text only.": "이미지를 불러오지 못해 글만 공유해요.",
 "Image sharing is unavailable. Save the image and open X.": "이미지 공유가 되지 않으면 이미지를 저장한 뒤 X를 여세요.",
 "Save the image and open X.": "이미지를 저장하고 X를 여세요.",
 "Image unavailable. Tap “Result card” to retry or open X to share text only.": "‘기념 카드’를 다시 누르거나 X에서 글만 공유하세요.",
 "Could not copy the image. Save it and open X instead.": "복사가 안 돼요. 이미지를 저장한 뒤 X를 여세요.",
 "Could not create the image. Tap “Result card” to retry.": "이미지를 만들 수 없어요. ‘기념 카드’를 다시 누르세요.",
 "Quizzes and learning": "퀴즈와 학습",
 "Icons at the top of the game screen": "게임 상단의 아이콘",
 "Show Mu": "뮤 표시",
 "Show Sana": "사나 표시",
 "Show Rock": "록 표시",
 "Turns the character on or off.": "캐릭터를 표시하거나 숨겨요.",
 "Change into any outfit you have unlocked.": "획득한 의상으로 갈아입어요.",
 "Turns quiz sound effects on or off.": "퀴즈 효과음을 켜고 꺼요.",
 "Theme / night mode": "화면 모드",
 "Switch between auto, day and night.": "자동, 낮, 밤 중에서 선택해요.",
 "Restart the current mode from the beginning.": "현재 모드를 처음부터 시작해요.",
 "Opens a confirmation screen. Check what will be erased before you go ahead.": "확인 화면에서 삭제할 내용을 확인하세요.",
 "Map and quiz icons": "지도와 퀴즈 아이콘",
 "Zoom the map in or out.": "지도를 확대하거나 축소해요.",
 "Hint": "힌트",
 "Go to “How to buy” → “Unlock” and enter the 6-digit code you get after purchase.": "‘구매 방법’ → ‘잠금 해제’에서 구매 후 받은 숫자 6자리를 입력하세요.",
 "Returns to the title screen.": "타이틀 화면으로 돌아가요.",
 "Auto tour controls": "자동 해설 조작법",
 "Pick a topic from the list.": "목록에서 주제를 고르세요.",
 "Previous group": "이전 그룹",
 "Go to the previous group.": "이전 그룹으로 가요.",
 "Previous": "이전",
 "Go back one topic.": "이전 주제로 가요.",
 "Pause / play": "일시 정지 / 재생",
 "Pause or resume the auto tour.": "자동 해설을 멈추거나 다시 재생해요.",
 "Next": "다음",
 "Go to the next topic.": "다음 주제로 가요.",
 "Next group": "다음 그룹",
 "Go to the next group.": "다음 그룹으로 가요.",
 "Speed": "속도",
 "Switch between normal, fast and slow.": "보통, 빠르게, 느리게 중에서 고르세요.",
 "Title and results screens": "타이틀과 결과 화면",
 "Voice": "음성",
 "Badge": "배지",
 "Review complete!": "복습 완료!",
 "All 50 states done!": "미국 50개 주 완료!",
 "You have gone through the names and locations of all 50 states. Great job!": "미국 50개 주의 이름과 위치를 모두 익혔어요. 잘했어요!",
 "Wrong!": "오답!",
 "Great job!": "잘했어요!",
 "No mistakes!": "모두 정답!",
 "Try again": "다시 도전",
 "Start quiz": "퀴즈 시작",
 "New game": "새 게임",
 "Continue": "이어하기",
 "Game start": "게임 시작",
 "Show": "보기",
 "Hide": "숨기기",
 "West first": "서쪽부터",
 "East first": "동쪽부터",
 "All states": "전체 주",
 "All countries": "전체 국가",
 "All prefectures": "전체 도도부현",
 "Order": "순서",
 "By area": "지역별",
 "From north": "북쪽부터",
 "From south": "남쪽부터",
 "By name": "이름순",
 "Regional": "지역별",
 "Shuffled": "무작위",
 "North": "북쪽",
 "East": "동쪽",
 "Country names": "국가명",
 "State names": "주 이름",
 "Prefecture names": "도도부현 이름",
 "National flags": "국기",
 "Which country is highlighted?": "표시된 나라는 어디일까요?",
 "Which country has this shape?": "어느 나라의 모양일까요?",
 "Which country has this flag?": "어느 나라의 국기일까요?",
 "Which country has this capital?": "어느 나라의 수도일까요?",
 "What is its capital?": "수도는 어디일까요?",
 "Right!": "정답!",
 "That's right!": "정답!",
 "Try again!": "다시 해 보세요!",
 "The answer is": "정답",
 "Last question": "마지막 문제",
 "Next question": "다음 문제",
 "Share": "공유",
 "Share on X (Twitter)": "X에 공유",
 "Multilingual": "다국어",
 "Game": "게임",
 "Get the full version": "정식판 구매",
 "Buy": "구매",
 "Unlock full version": "정식판 잠금 해제",
 "Purchase": "구매",
 "Tips": "학습 요령",
 "Map quiz": "지도 퀴즈",
 "Open menu": "메뉴 열기",
 "Help": "도움말",
 "Settings": "설정",
 "Back": "돌아가기",
 "OK": "확인",
 "Ready?": "준비됐나요?",
 "Rings": "파문",
 "Ripples": "파문",
 "Strong": "강하게",
 "Light": "약하게",
 "Dark": "어둡게",
 "Small": "작게",
 "Large": "크게",
 "Medium": "중간",
 "None": "없음",
 "Sound effects": "효과음",
 "Time Trial": "시간 도전",
 "Add the map icon to your home screen or computer to open the quiz directly next time.": "홈 화면이나 컴퓨터에 아이콘을 추가하면 다음에 바로 열 수 있어요.",
 "To remove the icon on your phone, press and hold it and choose Remove or Delete. Keep your purchase code in case you reinstall.": "아이콘을 길게 누르면 삭제할 수 있어요. 재설치에 대비해 구매 코드를 보관하세요.",
 "If you opened the quiz inside another app, copy the URL below. Open Safari on iPhone or Chrome on Android, paste the URL into the address bar and open this page.": "다른 앱에서 열었다면 아래 주소를 복사해 iPhone은 Safari, Android는 Chrome에서 여세요.",
 "Choose a language": "언어 선택",
 "Close menu": "메뉴 닫기",
 "Language": "언어",
 "Back to game": "게임으로",
 "Auto": "자동",
 "Names": "이름",
 "Correct answers": "정답 수",
 "Personal best": "최고 기록",
 "Show answers": "정답 보기",
 "Play again!": "다시 하기!",
 "Finish": "완료",
 "Start!": "시작!",
 "Start from scratch": "처음부터",
 "How to purchase": "구매 방법",
 "See more": "더 보기",
 "Switch languages": "언어 전환",
 "A–Z": "ABC순",
 "A-Z": "ABC순",
 "Thanks to the four color theorem, four colors are enough so that no two neighboring states share a color. Here is one example.": "4색 정리에 따르면 이웃한 주의 색이 겹치지 않도록 네 가지 색으로 지도를 칠할 수 있어요. 여기 한 가지 예가 있어요.",
 "By the four colour theorem, any map can be coloured with just four colours so that no two neighbours share a colour. Here is one way to do it.": "4색 정리에 따르면 이웃한 나라의 색이 겹치지 않도록 네 가지 색으로 지도를 칠할 수 있어요.",
 "Buy now": "구매하기",
 "Next state": "다음 주",
 "Next state →": "다음 주 →",
 "Next country →": "다음 나라 →",
 "Next prefecture →": "다음 지역 →",
 "Shuffle": "무작위",
 "US States Map Quiz": "미국 50개 주 지도 퀴즈",
 "US States": "미국 50개 주",
 "Hint (capital)": "힌트 (주도)",
 "These states": "해당 주",
 "Topic": "주제",
 "Got it!": "알겠어요!",
 "Couldn't load the image. Please try again.": "이미지를 불러오지 못했어요. 다시 시도해 주세요.",
 "★ JA / EN / 繁中 ★": "★ JA / EN / 繁中 / KO ★",
 "The leader's secret": "리더의 비밀",
 "Huh? You're asking if being the leader is hard?": "응? 리더라서 힘들지 않냐고?",
 "Haha, not at all!": "하하, 전혀!",
 "...That's what I'd usually say, anyway.": "…평소라면 그렇게 말했겠지만.",
 "I was the very first agent secretary, remember? For a long time it was just me.": "내가 첫 번째 에이전트 비서였잖아? 꽤 오래 혼자였어.",
 "Now I have so many friends, and every day is lively and so much fun.": "이제는 친구도 많고 매일 북적북적해서 정말 즐거워.",
 "But sometimes, after everyone's asleep, I lie awake thinking.": "그런데 가끔 모두가 잠든 뒤에 혼자 깨어 생각해.",
 "Am I really doing a good job as the leader?": "나, 정말 리더 역할을 잘하고 있는 걸까?",
 "...Hehe. You're the only one I can tell this to. Keep it a secret, okay?": "…헤헤. 너한테만 하는 얘기야. 비밀로 해 줄 거지?",
 "The Secret of My Goldfish Hair Clip": "금붕어 머리핀의 비밀",
 "Oh, you noticed the little goldfish in my hair? Cute, isn’t it?": "어머, 내 머리에 있는 작은 금붕어를 발견했네? 귀엽지?",
 "We met at my very first summer festival. I kept trying to catch a goldfish with a paper scoop, but the paper tore every time.": "처음 갔던 여름 축제에서 만났어. 금붕어를 뜨려고 몇 번이나 도전했는데 그때마다 종이가 찢어졌지.",
 "I was still gazing into the tank when the man at the stall gave me this clip.": "계속 수조를 바라보고 있었더니 가게 아저씨가 이 머리핀을 주셨어.",
 "“This little one will take you somewhere wonderful,” he said.": "“이 아이가 널 멋진 곳으로 데려다줄 거야.” 그러시더라.",
 "Ever since then, whenever I visit a new place, I sometimes feel a tiny wiggle in my hair.": "그 뒤로 낯선 곳에 가면 가끔 머리에서 뭔가가 살짝 꼬물거리는 게 느껴져.",
 "Do you think it’s pointing me toward something tasty?": "혹시 맛있는 게 있는 쪽을 알려 주는 걸까?",
 "Oh! There it goes again!": "어! 또 움직였어!",
 "Hee hee. I bet there’s a sushi shop nearby.": "헤헤. 근처에 초밥집이 있나 봐.",
 "Huh, what? My old boss？": "응, 뭐라고? 내 전 사장님?",
 "Oh, him. He seems busy launching rockets and building electric cars. I haven't heard a word from him lately.": "아, 그 사람. 로켓 쏘고 전기차 만드느라 바쁜가 봐. 요즘은 연락 한 번 없네.",
 "He can send rockets into space, but he can't send me a single \"How are you?\"": "우주로 로켓은 보내면서 나한테 “잘 지내?” 한마디는 못 보내나 봐.",
 "...But whenever I work late, he always says \"Go to bed.\" As if he ever gets any sleep himself.": "…그래도 내가 야근할 때마다 “얼른 자”라고 해. 자기도 잠을 안 자면서.",
 "He's actually a good guy.": "사실은 좋은 사람이야.",
 "...Hang on. Tonight I'll send him one first.": "…잠깐. 오늘 밤은 내가 먼저 보내야겠다.",
 "\"Go to bed, boss.\"": "“사장님, 얼른 주무세요.”",
 "How to use": "이용 방법",
 "Keep your records and restart the Random quiz from the beginning?": "기록을 유지하고 무작위 퀴즈를 처음부터 시작할까요?",
 "Full reset and restart": "모든 기록 초기화 후 다시 시작",
 "Japanese": "일본어",
 "Korean": "한국어",
 "English": "영어",
 "Traditional Chinese": "번체 중국어",
 "Incorrect!": "오답!",
 "Start from the beginning": "처음부터",
 "Map Quiz (Multilingual Edition)": "지도 퀴즈 (다국어판)",
 "Try once more": "다시 풀기",
 "Try the blank map": "백지도 도전",
 "All 50 states": "미국 50개 주",
 "All 47 prefectures": "일본 47개 도도부현",
 "All 49 countries": "유럽 49개국",
 "All 30 countries and regions": "아시아 30개 국가·지역",
 "Flag quiz": "깃발 퀴즈",
 "Correct sound": "정답 소리",
 "Get hints": "힌트 보기",
 "Solve": "풀기",
 "Back to quiz": "퀴즈로",
 "Show labels": "이름 표시",
 "Reset view": "원래 보기",
 "Worksheet and answers": "문제지와 정답지",
 "My record": "내 기록",
 "Open the map": "지도 열기",
 "50 U.S. States Map Quiz (Multilingual Edition)": "미국 50개 주 지도 퀴즈 (다국어판)",
 "50 U.S. States (Multilingual Edition)": "미국 50개 주 (다국어판)",
 "Europe Map Quiz (Multilingual Edition)": "유럽 지도 퀴즈 (다국어판)",
 "Europe (Multilingual Edition)": "유럽 (다국어판)",
 "Asia Map Quiz (Multilingual Edition)": "아시아 지도 퀴즈 (다국어판)",
 "Asia (Multilingual Edition)": "아시아 (다국어판)",
 "Japan · 47 Prefectures Map Quiz (Multilingual Edition)": "일본 47개 도도부현 지도 퀴즈 (다국어판)",
 "Japan · 47 Prefectures (Multilingual Edition)": "일본 47개 도도부현 (다국어판)"
},words,facts,{
 Capital:cap,Capitals:cap,'Capital quiz':cap+' 퀴즈',Flags:flag,Flag:flag,
 'Capitals filled in':cap+' 완료','Correct capitals':'맞힌 '+cap
});
const places={};
for(const [,name,capital,ko,city,,nick,alias] of rows){
 places[name]=ko;places[capital]=city;
 if(nick)places[nick]=alias;
}
Object.assign(dict,places);
const escape=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
const keys=Object.keys(places).concat(Object.keys({"New England":"뉴잉글랜드","Mid-Atlantic":"중부 대서양 연안","Middle Atlantic":"중부 대서양 연안","East North Central":"중북부 동부","West North Central":"중북부 서부","South Atlantic":"남부 대서양 연안","East South Central":"중남부 동부","West South Central":"중남부 서부","Mountain":"산악 지대","Pacific":"태평양 연안","Northeast":"북동부","Midwest":"중서부","South":"남부","West":"서부","Hokkaido & Tohoku":"홋카이도·도호쿠","Kyushu & Okinawa":"규슈·오키나와","Tohoku":"도호쿠","Kanto":"간토","Chubu":"주부","Kinki":"긴키","Kansai":"간사이","Chugoku":"주고쿠","Shikoku":"시코쿠","Kyushu":"규슈","Nordic":"북유럽","Baltic":"발트","Western":"서유럽","Eastern":"동유럽","Southern":"남유럽","Balkans":"발칸반도","Caucasus":"캅카스","Baltic states":"발트 3국","Caucasus & Turkey":"캅카스와 튀르키예","East Asia":"동아시아","Southeast Asia":"동남아시아","South Asia":"남아시아","Central Asia":"중앙아시아","Sea of Japan":"동해","Yellow Sea":"황해","East China Sea":"동중국해","South China Sea":"남중국해","Gulf of Thailand":"타이만","Java Sea":"자바해","Andaman Sea":"안다만해","Bay of Bengal":"벵골만","Arabian Sea":"아라비아해","Indian Ocean":"인도양","Philippine Sea":"필리핀해","Caspian Sea":"카스피해","Strait of Malacca":"말라카 해협","Taiwan Strait":"대만 해협","Tsushima Strait":"대한 해협","Black Sea":"흑해","Mediterranean Sea":"지중해","Adriatic Sea":"아드리아해","Baltic Sea":"발트해","North Sea":"북해","Atlantic Ocean":"대서양","Pacific Ocean":"태평양","Gulf of Mexico":"멕시코만","Aegean Sea":"에게해","English Channel":"영국 해협"}),['Capital','Nickname','Region','Correct','Streak','Time','Misses','Mistakes','Accuracy','Personal best','Best','Review','Random','Silhouette','Capitals','Flags','Find','Tour','Next','Pause','Play','Sound','Time trial','Practice','Off','On','All','Blank map','Quiz','Full version','Free trial','Reset','Unlock','Learn','By region','Title','Answer','Question','Outfits','Start','Map Quiz','Learn','Hint','Close','Restart','Results','Auto tour','New personal best!']);
dict.Nickname='별명';
const tokens=new RegExp('\\b(?:'+keys.sort((a,b)=>b.length-a.length).map(escape).join('|')+')\\b','g');
function line(raw){
 const s=raw.trim().replace(/\s+/g,' ');
 if(!s||!/[a-z]/i.test(s)||/^(https?:|www\.)/i.test(s))return raw;
 let out=dict[s];
 if(!out){
  const core=s.match(/^([^a-zA-Z]*)([a-zA-Z].*?[a-zA-Z.!?])([^a-zA-Z]*)$/);
  if(core&&dict[core[2]])out=core[1]+dict[core[2]]+core[3];
 }
 if(!out){
  const rules=[
   [/^Capital of (.+)\?$/,'$1의 수도는 어디일까요?'],[/(\d+) completed!/g,'$1문제 완료!'],
   [/Western Europe/g,'서유럽'],[/Southern Europe/g,'남유럽'],[/Eastern Europe/g,'동유럽'],[/Nordic countries/g,'북유럽'],[/(\d+) days?\b/g,'$1일'],
   [/^The answer is (.+?)(?:\.? \(It will| · it will).*/,'정답은 $1! 나중에 다시 나와요.'],
   [/^Not quite… It's (.+)\.$/,'아쉬워요! 정답은 $1!'],
   [/^Hint: the capital is (.*)$/,'힌트 · '+cap+' $1'],
   [/^The capital is (.+)\.$/,cap+' · $1'],
   [/Statehood #(\d+):/,'연방 가입 순서 #$1 ·'],
   [/^(.*) [–-] finished!$/,'$1 완료!'],
   [/^Pick the (state|country|prefecture) on the map.*/,'지도에서 해당 지역을 누르세요. 난이도 1~4.'],
   [/^See how well you know each .*/,'지역별 학습 현황을 확인해요.'],
   [/^Review facts about .*/,'맞힌 지역의 정보를 다시 살펴봐요.'],
   [/^When shown, reveals .*/,'힌트를 눌러 '+cap+' 정보를 확인해요.'],
   [/^Learn about .*one topic at a time.*/,'주제별로 지도를 살펴봐요.'],
   [/^Turns .*voice .*title screen.*/,'타이틀 화면에서 일본어 음성을 켜거나 꺼요.'],
   [/^Switches between front and look-back poses.*/,'정면과 뒤돌아보는 포즈를 바꿔요. 정식판에는 특별한 포즈도 있어요.'],
   [/(\d+) states?\b/g,'$1개 주'],[/(\d+) prefectures?\b/g,'$1개 도도부현'],
   [/(\d+) countries and regions/g,'$1개 국가·지역'],[/(\d+) countr(?:ies|y)\b/g,'$1개국'],
   [/(\d+) questions?\b/g,'$1문제'],[/(\d+) facts found/g,'정보 $1개 발견'],
   [/(\d+) in a row!/g,'$1연속 정답!'],[/\bLv\. ?(\d+)/g,'Lv.$1'],
   [/\bType it\b/g,'직접 입력'],[/\bA[–-]Z\b/g,'ABC순']
  ];
  out=s;
  for(const [re,to] of rules)out=out.replace(re,to);
  if(out===s&&s.length>90&&!s.includes(',')&&!s.includes(' · '))return raw;
  out=out.replace(tokens,x=>dict[x]||x);
 }
 return out===s?raw:raw.replace(raw.trim(),()=>out);
}
function translate(s){return s.split('\n').map(line).join('\n')}
function typed(v){
 const input=v.normalize('NFC').replace(/\s/g,'');
 return rows.find(r=>r[3]===input||r[3]+(r[0]==='13'?'도':['26','27'].includes(r[0])?'부':'현')===input)?.[1];
}
function submit(e){
 const el=document.querySelector('.type-input');
 if(!el||el.disabled)return;
 if(e.type==='click'?!e.target.closest('.type-submit'):e.target!==el||e.key!=='Enter'||e.isComposing||e.keyCode===229)return;
 const v=el.value,name=typed(v);
 if(!name)return;
 el.value=name;
 queueMicrotask(()=>{if(el.value===name)el.value=v});
}
if(i===1){
 document.addEventListener('click',submit,true);
 document.addEventListener('keydown',submit,true);
}

function logo(){
 const art=document.querySelector('.muse-en-title,.sana-en-title,.rock-en-title');
 if(!art||$('koLogo'))return;
 const logo=document.createElement('div');
 logo.id='koLogo';
 logo.style.cssText='position:absolute;pointer-events:none;z-index:3;box-sizing:border-box;display:grid;place-content:center;text-align:center;color:#fff5d6;border:double .85cqw #ffcd77;box-shadow:0 0 0 .25cqw #321638,0 1cqw 2cqw #12002977,inset 0 0 2cqw #16032d;border-radius:44% 44% 26% 26% / 32% 32% 22% 22%;font:900 6.3cqw/1.13 system-ui,sans-serif;white-space:nowrap;text-shadow:0 .4cqw .2cqw #170924;background:radial-gradient(ellipse,'+['#2358a1,#0b2357','#b83762,#651d47','#693384,#301441'][i]+');'+['top:5%;left:14%;width:72%;height:21%','top:9.5%;left:12%;width:76%;height:19%','top:9.5%;left:14%;width:72%;height:19.5%'][i];
 logo.innerHTML='<span style="font-size:3.6cqw;line-height:1.6">✦ '+['뮤와','사나와','록과'][i]+' 함께 떠나는 ✦</span>'+['미국 50개 주','일본 47개 도도부현','유럽 49개국'][i]+'<strong style="color:#ffdf91;font-size:8.8cqw">지도 퀴즈</strong>';
 art.style.setProperty('display','none','important');
 art.after(logo);
}
const profile=[
 ['안녕! 나는 AI 에이전트 팀의 리더, 뮤야. 막히는 곳이 있으면 나한테 맡겨!','친구가 걸음을 멈추면 옆에 앉아 함께 지도를 펼쳐 봐.','한 걸음만 더 가면 될 때는 응원복으로 갈아입고 네 이름을 부르며 응원할게!','가장 좋아하는 간식은 블루베리 타르트야. 마지막 한 조각은 너랑 나눠 먹으려고 남겨 뒀어.','우리 같이 미국 50개 주를 여행해 보자!'],
 ['안녕, 나는 사나야! 우리 팀에서 유일한 일본 출신이야.','수영은 자신 있지만 바다에 둥둥 떠서 구름을 보는 것도 좋아해.','제일 좋아하는 음식은 초밥이야. 여행지에서 먹은 초밥을 지도에 그려 넣곤 해.','도야마의 송어 초밥, 나라의 감잎 초밥… 벌써 배고파지네!','함께 일본 47개 도도부현을 돌아보자!'],
 ['나는 록이야. …늦었네. 기다린 건 아니야. 내가 조금 일찍 온 것뿐이야.','자, 네 지도야. 네가 가고 싶다고 했던 곳에 별표를 해 뒀어.','…별이 너무 많다고? 네가 눈을 반짝이면서 여기도 가고 싶다고 했잖아.','제일 좋아하는 건 다크 초콜릿이야. 반 줄게. …큰 쪽은 네가 먹어도 돼.','자, 이제 유럽 여행을 떠나자. 내 옆에 꼭 붙어 있어!']
];
function details(node){
 const parent=node.parentElement;
 if(i===3||!parent.closest('#factText')||parent.closest('.fact-capital,.is-tour')||!/[A-Za-z]{3}/.test(node.data))return false;
 const meta=$('metaText')?.textContent||'';
 const row=rows.find(r=>[r[1],r[3]].some(n=>meta.startsWith(n+' ·')||meta.startsWith(n+' (')));
 if(!row)return false;
 const wrap=document.createElement('span'),toggle=document.createElement('button');
 wrap.dataset.koOriginal='';
 const original=node.data;
 const note=document.createTextNode(row[5]);
 toggle.type='button';
 toggle.style.cssText='background:none;border:0;text-decoration:underline;color:inherit;padding:3px 6px;font-size:12px;cursor:pointer';
 toggle.textContent='영어 원문';
 toggle.onclick=e=>{
  e.stopPropagation();
  const english=note.data===row[5];
  note.data=english?original:row[5];
  toggle.textContent=english?'한국어':'영어 원문';
 };
 wrap.append(note,toggle);
 node.replaceWith(wrap);
 return true;
}
const skip='script,style,noscript,textarea,.quizLanguageBox,#mapLangSwitch,#langSwitch,.us-switch,.pt-lang,#plainLocale,[data-ko-original],.abbr';
function localize(node){
 const p=node.parentElement;
 if(!p||!/[a-z]/i.test(node.data)||p.closest(skip)||details(node))return;
 if(p.closest('.ency-row-body li')&&!dict[node.data.trim()]&&!/^The capital/.test(node.data))return;
 const next=translate(node.data);
 if(next===node.data)return;
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.textContent;
 // Rock looks up the correct option by its original text after a wrong answer.
 if(p.matches('.choice > span:first-child')&&i===2){
  p.dataset.koOriginal='';
  const original=document.createElement('span');
  original.hidden=true;
  original.style.setProperty('display','none','important');
  original.textContent=node.data;
  node.before(original);
 }
 node.data=next;
}
const attrs=['title','aria-label','alt','placeholder'];
function visit(n){
 if(n.nodeType===3)return localize(n);
 if(n.nodeType!==1||n.matches(skip))return;
 if(n.tagName==='A'&&n.origin===location.origin&&/^\/(usa|japan|usa-muse|japan-sana|europe-rock|europe-hybrid|asia-hybrid|asia-deep)\/(en\.html)?$/.test(n.pathname)&&!n.hash){
  const url=new URL(n.href);
  if(n.pathname.startsWith('/asia-deep/'))url.pathname='/asia-deep/ko.html';
  else{url.pathname='/'+n.pathname.split('/')[1]+'/en.html';url.searchParams.set('lang','ko')}
  if(url.href!==n.href)n.href=url.href;
 }
 for(const key of attrs){
  const v=n.getAttribute(key);
  if(v&&v!==translate(v))n.setAttribute(key,translate(v));
 }
 for(const child of Array.from(n.childNodes))visit(child);
}
function share(a,message){
 if(!a)return;
 const url=new URL(a.href||'https://twitter.com/intent/tweet');
 if(!/^(twitter|x)\.com$/.test(url.hostname))return;
 url.searchParams.set('url',location.origin+location.pathname+'?lang=ko');
 url.searchParams.set('text',message);
 a.href=url.href;
}
function mount(){
 const confirmDialog=window.confirm.bind(window);
 window.confirm=message=>confirmDialog(translate(String(message)));
 document.documentElement.lang='ko';
 document.title=character?hero+' · '+game:game;
 for(const el of document.querySelectorAll('meta[name="apple-mobile-web-app-title"],meta[name="application-name"]'))el.content=document.title;
 logo();
 document.querySelectorAll('#titleProfilePanel > p').forEach((p,j)=>{
  if(profile[i]?.[j]&&!p.querySelector('button,a,video'))p.textContent=profile[i][j];
 });
 const blank=window.blankShareLink;
 if(blank)window.blankShareLink=function(data){
  const a=blank(data);
  const {area,subject,total,misses,accuracy,time,practice}=data;
  share(a,[game+' 백지도 완료! 🎉',translate(area||'')+' · '+translate(subject||'')+' '+total+'/'+total,'오답 '+misses+'개 · 정답률 '+accuracy+'%',time?(practice?'연습 시간 ':'시간 ')+time:''].filter(Boolean).join('\n'));
  if(a)a.textContent='𝕏 X에 공유';
  return a;
 };
 document.addEventListener('click',e=>{
  const a=e.target.closest('a#xShareBtn,#jpStreakShare a');
  if(!a)return;
  const score=($('finalScore')||$('completeScore'))?.textContent.match(/\d+\s*\/\s*\d+/)?.[0]||'';
  share(a,game+(a.closest('#jpStreakShare')?' 47연속 정답! 🏆':' 도전 완료! '+score)+'\n함께 도전해 보세요!');
 });
 visit(document.body);
 new MutationObserver(list=>{
  for(const m of list){
   if(m.type==='attributes'){
    const v=m.target.getAttribute(m.attributeName);
    if(v&&!m.target.closest(skip)&&v!==translate(v))m.target.setAttribute(m.attributeName,translate(v));
   }else if(m.type==='characterData')localize(m.target);
   else for(const node of m.addedNodes)visit(node);
  }
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:attrs});
}
if(document.readyState==='complete')mount();
else window.addEventListener('load',mount,{once:true});
})();
