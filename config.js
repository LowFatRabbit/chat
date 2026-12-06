// ─────────────────────────────────────────────────────────────
//  설정 파일 — 이 파일만 고치면 됩니다.
//  firebase 값이 null이면 '데모 모드'로 동작합니다(같은 브라우저 탭끼리만).
// ─────────────────────────────────────────────────────────────
window.CHAT_CONFIG = {

  // Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 복사한 firebaseConfig를 붙여넣으세요.
  // (이 값들은 공개돼도 괜찮은 값입니다. 보안은 database.rules.json 규칙이 담당합니다.)
  firebase: firebaseConfig = {
  apiKey: "AIzaSyA3cyQc_0doBgaR_HKm1DyhZRP4R_Yd3_U",
  authDomain: "privatechatshl.firebaseapp.com",
  databaseURL: "https://privatechatshl-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "privatechatshl",
  storageBucket: "privatechatshl.firebasestorage.app",
  messagingSenderId: "208203267014",
  appId: "1:208203267014:web:d9c03b19e6641bcd9850c7",
  measurementId: "G-6TWCTD0F0X"
},
  /*
  firebase: {
    apiKey: "AIza....................",
    authDomain: "my-chat-1234.firebaseapp.com",
    databaseURL: "https://my-chat-1234-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "my-chat-1234",
    appId: "1:000000000000:web:0000000000000000"
  },
  */

  // 상대가 읽은 뒤 삭제까지 걸리는 시간(초). 5~120 사이, 10~20 권장.
  ttlSeconds: 15,

  // true: https://아이디.github.io/chat/방링크  (go 링크처럼 짧은 주소)
  // false: https://아이디.github.io/chat/#/방링크
  prettyUrls: true,
};
