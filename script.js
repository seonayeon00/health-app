// ── 미션 목록 (30가지) ──────────────────────────────
const MISSIONS = [
    "지금 있는 곳에서 창문 밖을 5분 동안 바라보세요",
    "가까운 사람에게 문자 대신 직접 말로 안부를 전해보세요",
    "오늘 마신 물의 양을 기억하고, 컵 한 잔 더 마셔보세요",
    "좋아하는 음악을 틀고 눈을 감고 1곡을 끝까지 들어보세요",
    "10분 동안 스마트폰 없이 산책해보세요",
    "종이에 오늘 감사한 것 3가지를 적어보세요",
    "지금 손에 잡히는 책을 펼쳐 한 페이지만 읽어보세요",
    "주방에 가서 간단한 간식을 직접 만들어보세요",
    "스트레칭을 5분 해보세요 — 목, 어깨, 허리 순서로",
    "오늘 찍은 사진 중 가장 마음에 드는 것 하나를 골라 인화해볼 계획을 세워보세요",
    "햇볕이 드는 곳에 앉아 잠시 눈을 감고 호흡해보세요",
    "오늘 대화하지 않은 가족이나 친구에게 전화해보세요",
    "집 안에서 정리가 필요한 서랍 하나를 골라 정리해보세요",
    "빈 종이에 지금 기분을 그림으로 표현해보세요",
    "오늘 먹은 음식을 천천히 떠올리며 무엇이 맛있었는지 생각해보세요",
    "지금 들리는 소리에 집중하며 3가지를 찾아보세요",
    "10번 크게 심호흡하고 어깨의 힘을 빼보세요",
    "오늘 하루 중 가장 좋았던 순간을 떠올려보세요",
    "좋아하는 향기가 나는 것을 찾아 잠시 음미해보세요",
    "창문을 열고 바깥 공기를 느껴보세요",
    "오늘 신은 신발을 신고 밖으로 나가 딱 한 블록만 걸어보세요",
    "냉장고를 열어 오래된 것들을 정리하고 필요한 식재료를 메모해보세요",
    "좋아하는 사람에게 손으로 짧은 편지나 메모를 써보세요",
    "지금 앉아 있는 자세를 바로잡고 1분 동안 눈을 감고 가만히 있어보세요",
    "오늘 하루 나를 웃게 해준 것 하나를 떠올리고 그 이유를 생각해보세요",
    "좋아하는 음식 레시피를 검색하지 말고 기억에 의존해 종이에 적어보세요",
    "집 안의 식물에 물을 주거나, 식물이 없다면 키우고 싶은 식물을 상상해보세요",
    "오늘 만난 사람에게 진심 어린 칭찬 한 마디를 건네보세요",
    "지금 당장 할 수 있는 집안일 하나를 골라 5분 안에 끝내보세요",
    "하늘을 올려다보며 구름의 모양을 1분 동안 관찰해보세요"
];

// ── localStorage 키 ───────────────────────────────
const KEY_COUNT = 'detox_count';
const KEY_DATE  = 'detox_date';

// ── DOM 참조 ──────────────────────────────────────
const missionText = document.getElementById('mission-text');
const missionBox  = document.getElementById('mission-box');
const nextBtn     = document.getElementById('next-btn');
const completeBtn = document.getElementById('complete-btn');
const countNum    = document.getElementById('count-num');
const resetBtn    = document.getElementById('reset-btn');
const card        = document.querySelector('.card');

// ── 상태 ──────────────────────────────────────────
let currentIndex = -1;   // 현재 표시 중인 미션 인덱스

// ── 날짜 기반 카운터 로드 ─────────────────────────
function loadCount() {
    const today = new Date().toLocaleDateString('ko-KR');
    if (localStorage.getItem(KEY_DATE) !== today) {
        // 날짜가 바뀌었으면 초기화
        localStorage.setItem(KEY_DATE, today);
        localStorage.setItem(KEY_COUNT, '0');
        return 0;
    }
    return parseInt(localStorage.getItem(KEY_COUNT) || '0', 10);
}

function saveCount(n) {
    localStorage.setItem(KEY_COUNT, String(n));
    localStorage.setItem(KEY_DATE, new Date().toLocaleDateString('ko-KR'));
}

// ── 카운터 숫자 업데이트 + 팝 애니메이션 ──────────
function updateDisplay(n) {
    countNum.textContent = n;
    countNum.classList.remove('pop');
    // 리플로우를 강제해 애니메이션을 재실행
    void countNum.offsetWidth;
    countNum.classList.add('pop');
    setTimeout(() => countNum.classList.remove('pop'), 200);
}

// ── 새 미션 뽑기 ──────────────────────────────────
function pickMission() {
    let idx;
    do {
        idx = Math.floor(Math.random() * MISSIONS.length);
    } while (idx === currentIndex && MISSIONS.length > 1);
    currentIndex = idx;

    // 페이드 아웃 → 텍스트 교체 → 페이드 인
    missionText.classList.add('fade-out');
    setTimeout(() => {
        missionText.textContent = MISSIONS[currentIndex];
        missionText.classList.remove('fade-out');
        missionBox.classList.add('flash');
        setTimeout(() => missionBox.classList.remove('flash'), 350);
    }, 200);

    completeBtn.disabled = false;
}

// ── 미션 완료 ─────────────────────────────────────
function completeMission() {
    const newCount = loadCount() + 1;
    saveCount(newCount);
    updateDisplay(newCount);
    completeBtn.disabled = true;

    card.classList.remove('celebrate');
    void card.offsetWidth;
    card.classList.add('celebrate');
    setTimeout(() => card.classList.remove('celebrate'), 450);
}

// ── 전체 초기화 ───────────────────────────────────
function resetAll() {
    saveCount(0);
    updateDisplay(0);
    currentIndex = -1;
    missionText.textContent = '아래 버튼을 눌러 첫 번째 미션을 시작해보세요!';
    completeBtn.disabled = true;
}

// ── 이벤트 연결 ───────────────────────────────────
nextBtn.addEventListener('click', pickMission);
completeBtn.addEventListener('click', completeMission);
resetBtn.addEventListener('click', resetAll);

// ── 초기 카운터 로드 ──────────────────────────────
countNum.textContent = loadCount();
