import { useState, useEffect, useRef } from "react";
import {
  Home, BookOpen, Heart, User, Bell, ChevronRight, MapPin,
  Calendar, Users, TrendingUp, ArrowRight, Sun, X,
  CheckCircle2, Circle, Send, MessageCircle, Edit3,
  Clock, Star, Sparkles, ChevronLeft, Receipt,
  CreditCard, Smartphone, Loader2, Check,
  Search, UserCircle, Settings, Lightbulb,
} from "lucide-react";

// ═══════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════
const TEMPLE_NAME = "서울 마포교당";

const NEWS_CARDS = [
  { id: 1, category: "주보", title: "2025년 6월 3주 주보", subtitle: "이번 주 법회 안내 및 교당 소식을 확인하세요.", date: "6월 17일", icon: "📋", color: "#E8F4EF", accent: "#1A5C3A" },
  { id: 2, category: "법문", title: "오늘의 대종경 말씀", subtitle: "\"마음이 곧 부처요, 부처가 곧 마음이니라.\"", date: "오늘", icon: "🌿", color: "#FEF3EB", accent: "#F4894B" },
  { id: 3, category: "공지", title: "하계 정기훈련 참가 신청", subtitle: "7월 14일~16일, 마감 임박! 지금 바로 신청하세요.", date: "6월 15일", icon: "🏕️", color: "#EEF2FF", accent: "#4F6EF5" },
  { id: 4, category: "행사", title: "어린이 여름 캠프 봉사자 모집", subtitle: "아이들과 함께하는 뜻깊은 여름을 만들어 가요.", date: "6월 12일", icon: "🌞", color: "#FFF7ED", accent: "#D97706" },
];

const QUICK_STATS = [
  { label: "이번 달 보시", value: "2,840,000원", icon: Heart, color: "#1A5C3A" },
  { label: "오늘 마음공부", value: "23명 완료", icon: BookOpen, color: "#F4894B" },
  { label: "이번 주 교도", value: "142명", icon: Users, color: "#4F6EF5" },
];

const TODAY_DHARMA = {
  scripture: "정전 — 상시훈련법",
  verse: "유념(有念)이란 마음 가운데 항상 옳고 그름을 살피는 생각이 있는 것이요, 무념(無念)이란 그 살피는 생각이 없는 것이니, 공부인은 항상 유념으로써 무념의 자리를 얻어야 하느니라.",
  theme: "유무념 공부",
  guide: "오늘 하루 동안 내 마음이 '유념' 상태로 있었는지, 경계를 만날 때마다 돌아보는 연습을 해보세요. 작은 경계 하나도 놓치지 않는 것이 상시훈련의 시작입니다.",
};

const DIARY_ENTRIES = [
  { id: 1, author: "김정심", avatar: "김", avatarBg: "#E8F4EF", avatarColor: "#1A5C3A", date: "2025.06.17", time: "오후 8:42", category: "상시일기", categoryColor: "#1A5C3A", categoryBg: "#E8F4EF", yumyeon: true, title: "출근길 버스에서 화가 올라왔을 때", preview: "오늘 아침 버스가 갑자기 급정거를 해서 들고 있던 커피를 쏟았습니다. 순간 짜증이 확 올라왔는데...", content: `오늘 아침 버스가 갑자기 급정거를 해서 들고 있던 커피를 쏟았습니다. 순간 짜증이 확 올라왔는데, 그 찰나에 '지금 내 마음이 어디에 있는가?' 하고 돌아보았습니다.\n\n법문에서 배운 대로 '경계를 당하여 그 마음을 어떻게 쓰느냐'가 공부라는 것을 떠올리며, 심호흡을 한 번 하고 마음을 가라앉혔습니다.\n\n옷에 얼룩이 졌지만, 다행히 오늘 대화해야 할 거래처 분이 이해해 주셔서 큰 문제는 없었습니다. 작은 경계 하나를 유념으로 넘겼다는 것이 하루 내내 마음이 가벼웠습니다.\n\n내일도 경계 앞에서 먼저 '내 마음'을 바라볼 수 있기를 서원합니다.`, tags: ["상시훈련", "경계", "유념"], dharmaComment: { author: "박혜원 교무", date: "2025.06.17 오후 10:15", content: "정심 교도님, 버스 안에서 그 순간을 유념으로 지켜보셨군요. 경계가 왔을 때 바로 '내 마음'을 돌아보는 것, 이것이 바로 상시훈련의 핵심입니다. 작은 경계 하나를 이렇게 공부 거리로 삼으시니 참으로 공부인다운 하루를 보내셨네요. 앞으로도 이 유념의 힘을 키워가시기 바랍니다. 법위가 쑥쑥 오르고 있습니다 🙏", rating: "수행" } },
  { id: 2, author: "이도현", avatar: "이", avatarBg: "#FEF3EB", avatarColor: "#F4894B", date: "2025.06.17", time: "오후 6:20", category: "유무념일기", categoryColor: "#D97706", categoryBg: "#FFF7ED", yumyeon: false, title: "동료와 다투고 나서야 알아챘습니다", preview: "오후에 팀 회의에서 의견 충돌이 있었는데, 그 자리에서는 전혀 마음공부가 되지 않았습니다...", content: `오후에 팀 회의에서 의견 충돌이 있었는데, 그 자리에서는 전혀 마음공부가 되지 않았습니다. 상대방이 제 의견을 무시하는 것 같아서 목소리가 높아졌고, 결국 분위기가 냉랭해졌습니다.\n\n집에 돌아오는 길에야 '아, 내가 그때 무념(無念)이었구나' 하는 것을 깨달았습니다. 그 순간 마음을 살필 여유가 없었던 것입니다.\n\n정전에서 '일이 지나간 뒤에 허물을 뉘우치지 말고, 일을 당하기 전에 미리 마음을 다잡아라'고 하셨는데, 저는 아직 그 경지에 멀었나봅니다.\n\n내일 출근하면 그 동료에게 먼저 사과를 드리고, 다음 번 회의에서는 상대의 말을 먼저 유념으로 들어야겠다고 다짐합니다.`, tags: ["무념반성", "직장경계", "사과결심"], dharmaComment: null },
  { id: 3, author: "최수연", avatar: "최", avatarBg: "#EEF2FF", avatarColor: "#4F6EF5", date: "2025.06.16", time: "오전 11:05", category: "상시일기", categoryColor: "#4F6EF5", categoryBg: "#EEF2FF", yumyeon: true, title: "어머니 전화를 받으며 마음을 살폈습니다", preview: "오늘 어머니께서 전화하셔서 '언제 시집 갈 거냐'고 하셨는데, 예전 같았으면 바로 짜증이 났을 텐데...", content: `오늘 어머니께서 전화하셔서 또 '언제 시집 갈 거냐'고 하셨는데, 예전 같았으면 바로 짜증이 올라오며 말을 끊었을 것입니다.\n\n그런데 오늘은 전화기를 들기 전에 잠깐 '어머니는 나를 걱정하시기 때문에 저렇게 말씀하시는 것이다'라고 먼저 마음속으로 생각했습니다.\n\n통화 내내 어머니 말씀을 유념으로 들으며, 내 마음이 어떻게 반응하는지 바라보았습니다. 물론 중간에 살짝 짜증이 고개를 들었지만, '저기, 짜증이 오는구나' 하고 알아챌 수 있었습니다.\n\n전화를 끊고 나서 마음이 훨씬 가벼웠습니다.`, tags: ["가족경계", "유념", "이해"], dharmaComment: { author: "박혜원 교무", date: "2025.06.16 오후 2:30", content: "수연 교도님, 가족과의 관계에서 나오는 경계가 사실 가장 어렵습니다. 전화를 받기 전에 먼저 어머니의 마음을 헤아리신 것, 그것이 이미 큰 공부입니다. '짜증이 오는구나' 하고 알아채는 것 자체가 무념에서 유념으로 넘어가는 순간입니다 🌿", rating: "정진" } },
  { id: 4, author: "박재현", avatar: "박", avatarBg: "#FCE7F3", avatarColor: "#DB2777", date: "2025.06.16", time: "오후 9:55", category: "유무념일기", categoryColor: "#DB2777", categoryBg: "#FCE7F3", yumyeon: true, title: "아이 숙제를 도와주다가 욱했을 때", preview: "초등학교 2학년 아이가 수학 숙제를 못 풀어서 한 시간째 옆에서 설명하고 있었는데...", content: `초등학교 2학년 아이가 수학 숙제를 못 풀어서 한 시간째 옆에 앉아 설명하고 있었는데, 아이가 같은 문제에서 계속 실수를 하자 저도 모르게 목소리가 높아졌습니다.\n\n"왜 이것도 몰라!" 하고 소리가 나왔고, 아이가 울먹이는 것을 보고 나서야 제 마음이 얼마나 흔들렸는지 알았습니다.\n\n바로 멈추고 아이를 안아주며 "아빠가 목소리 높인 것 미안해"라고 했습니다.`, tags: ["자녀경계", "조급함", "참을인"], dharmaComment: null },
  { id: 5, author: "정은미", avatar: "정", avatarBg: "#ECFDF5", avatarColor: "#059669", date: "2025.06.15", time: "오후 3:15", category: "상시일기", categoryColor: "#059669", categoryBg: "#ECFDF5", yumyeon: true, title: "마트 계산대 줄에서 선정(禪定)을 경험했습니다", preview: "주말에 마트에서 카트 한 가득 장을 보고 줄을 섰는데, 제 앞에 계신 분이 영수증 확인을 한참 하셔서...", content: `줄을 서서 기다리며 '이 기다림이 공부다'라고 생각하니 마음이 점점 고요해졌습니다. '동 중 정(動中靜)', 움직임 속에서 고요함을 찾는 것이 바로 이런 것이구나 싶었습니다.`, tags: ["동중정", "인내", "선정"], dharmaComment: { author: "박혜원 교무", date: "2025.06.15 오후 5:00", content: "은미 교도님, '동 중 정'을 마트 계산줄에서 체험하셨군요! 바로 일상의 그 줄 서는 자리가 도량(道場)임을 몸소 증명하신 것입니다 🙏", rating: "수행" } },
  { id: 6, author: "한명준", avatar: "한", avatarBg: "#F3F4F6", avatarColor: "#6B7280", date: "2025.06.15", time: "오전 7:30", category: "유무념일기", categoryColor: "#6B7280", categoryBg: "#F3F4F6", yumyeon: false, title: "새벽 기도를 거르고 무념으로 하루를 시작했습니다", preview: "오늘 알람을 꺼버리고 새벽 기도를 거렀습니다. '오늘 하루쯤이야' 했는데 하루 종일 마음이 붕 떠있었습니다...", content: `알람을 꺼버리고 새벽 기도를 거렀습니다. 하루 종일 마음이 붕 떠있었고, 별것 아닌 일에도 쉽게 흔들렸습니다. 정전에서 '조석으로 심고(心告)를 하라'고 하신 것이 이유가 있었습니다. 내일은 반드시 새벽에 일어나 마음의 문을 먼저 열겠습니다.`, tags: ["새벽기도", "심고", "무념반성"], dharmaComment: null },
];

// ── 보시 내역 더미 데이터 (김정심 교도 개인) ──
const MY_DONATE_HISTORY = [
  { id: 1, date: "2025-06-17", label: "일반 보시 (유지비)", amount: 30000, method: "카카오페이", icon: "🟡" },
  { id: 2, date: "2025-06-01", label: "일반 보시 (유지비)", amount: 30000, method: "토스", icon: "🔵" },
  { id: 3, date: "2025-05-25", label: "특별 희사금 (하계훈련)", amount: 50000, method: "카카오페이", icon: "🟡" },
  { id: 4, date: "2025-05-11", label: "자선 보시 (불우이웃)", amount: 10000, method: "카드결제", icon: "💳" },
  { id: 5, date: "2025-05-01", label: "일반 보시 (유지비)", amount: 30000, method: "토스", icon: "🔵" },
  { id: 6, date: "2025-04-20", label: "특별 희사금 (성지순례)", amount: 100000, method: "카카오페이", icon: "🟡" },
  { id: 7, date: "2025-04-06", label: "일반 보시 (유지비)", amount: 30000, method: "카드결제", icon: "💳" },
  { id: 8, date: "2025-04-01", label: "자선 보시 (교당 수리)", amount: 20000, method: "토스", icon: "🔵" },
];

const DONATE_TYPES = [
  { id: "monthly", label: "일반 보시", sub: "유지비·운영비", icon: "🏛️", color: "#1A5C3A", bg: "#E8F4EF" },
  { id: "special", label: "특별 희사금", sub: "행사·훈련 후원", icon: "✨", color: "#D97706", bg: "#FFF7ED" },
  { id: "charity", label: "자선 보시", sub: "불우이웃 돕기", icon: "🤝", color: "#4F6EF5", bg: "#EEF2FF" },
];

const PAYMENT_METHODS = [
  {
    id: "kakao",
    name: "카카오페이",
    sub: "카카오 간편결제",
    color: "#FEE500",
    textColor: "#3C1E1E",
    logo: (
      <svg viewBox="0 0 60 24" fill="none" style={{ width: 64, height: 26 }}>
        <rect width="60" height="24" rx="4" fill="#FEE500"/>
        <text x="8" y="17" fontFamily="Arial Black, sans-serif" fontSize="11" fontWeight="900" fill="#3C1E1E">kakao</text>
        <text x="44" y="17" fontFamily="Arial Black, sans-serif" fontSize="11" fontWeight="900" fill="#3C1E1E">pay</text>
      </svg>
    ),
  },
  {
    id: "toss",
    name: "토스",
    sub: "토스 간편결제",
    color: "#0064FF",
    textColor: "#FFFFFF",
    logo: (
      <svg viewBox="0 0 60 24" fill="none" style={{ width: 64, height: 26 }}>
        <rect width="60" height="24" rx="4" fill="#0064FF"/>
        <text x="12" y="17" fontFamily="Arial Black, sans-serif" fontSize="13" fontWeight="900" fill="#FFFFFF">toss</text>
      </svg>
    ),
  },
  {
    id: "card",
    name: "카드결제",
    sub: "신용·체크카드",
    color: "#1A1A2E",
    textColor: "#FFFFFF",
    logo: (
      <svg viewBox="0 0 60 24" fill="none" style={{ width: 64, height: 26 }}>
        <rect width="60" height="24" rx="4" fill="#1A1A2E"/>
        <rect x="6" y="8" width="28" height="8" rx="2" fill="#C0A060"/>
        <circle cx="46" cy="12" r="5" fill="#E84040" fillOpacity="0.85"/>
        <circle cx="52" cy="12" r="5" fill="#F4A430" fillOpacity="0.85"/>
      </svg>
    ),
  },
];

function formatAmount(n) {
  if (!n) return "0";
  return Number(n).toLocaleString("ko-KR");
}

function groupByMonth(history) {
  const map = {};
  history.forEach(item => {
    const [y, m] = item.date.split("-");
    const key = `${y}년 ${parseInt(m)}월`;
    if (!map[key]) map[key] = [];
    map[key].push(item);
  });
  return map;
}

// ═══════════════════════════════════════════════════════
// SHARED LAYOUT COMPONENTS
// ═══════════════════════════════════════════════════════

function IlwonsangLogo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="20" stroke="#E8F4EF" strokeWidth="3" />
      <circle cx="22" cy="22" r="14" stroke="#1A5C3A" strokeWidth="2.5" fill="none" />
      <circle cx="22" cy="22" r="3" fill="#1A5C3A" />
    </svg>
  );
}

// 황금 일원상 (보시 화면 상단)
function GoldIlwonsang({ size = 88 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none">
      <defs>
        <radialGradient id="goldGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF7DC" />
          <stop offset="40%" stopColor="#F5C842" />
          <stop offset="80%" stopColor="#C8960A" />
          <stop offset="100%" stopColor="#A07008" />
        </radialGradient>
        <radialGradient id="goldShine" cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#FFFBE8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#E8B800" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* outer halo */}
      <circle cx="44" cy="44" r="42" stroke="#F5C842" strokeWidth="1" strokeOpacity="0.25" fill="none"/>
      <circle cx="44" cy="44" r="38" stroke="#F5C842" strokeWidth="0.5" strokeOpacity="0.15" fill="none"/>
      {/* main gold ring */}
      <circle cx="44" cy="44" r="32" stroke="url(#goldGlow)" strokeWidth="5" fill="none" filter="url(#glow)"/>
      {/* shine overlay */}
      <circle cx="44" cy="44" r="32" stroke="url(#goldShine)" strokeWidth="3" fill="none"/>

    </svg>
  );
}

function BottomNav({ active, setActive }) {
  const tabs = [
    { id: "home", label: "홈", Icon: Home },
    { id: "study", label: "마음공부", Icon: BookOpen },
    { id: "donate", label: "보시하기", Icon: Heart },
    { id: "mypage", label: "마이페이지", Icon: User },
  ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="max-w-md mx-auto">
        <div style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)", borderTop: "1px solid #EDEBE6", boxShadow: "0 -4px 24px rgba(0,0,0,0.06)" }}
          className="flex items-center justify-around px-2 pt-2 pb-6">
          {tabs.map(({ id, label, Icon }) => {
            const isActive = active === id;
            return (
              <button key={id} onClick={() => setActive(id)}
                className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all duration-200"
                style={{ color: isActive ? "#1A5C3A" : "#9CA3AF", background: isActive ? "#E8F4EF" : "transparent", minWidth: 64 }}>
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} style={{ color: isActive ? "#1A5C3A" : "#9CA3AF" }} />
                <span style={{ fontSize: 11, fontWeight: isActive ? 700 : 500 }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function SidebarNav({ active, setActive }) {
  const tabs = [
    { id: "home", label: "홈", Icon: Home },
    { id: "study", label: "마음공부", Icon: BookOpen },
    { id: "donate", label: "보시하기", Icon: Heart },
    { id: "mypage", label: "마이페이지", Icon: User },
  ];
  return (
    <aside className="hidden md:flex flex-col"
      style={{ width: 200, minHeight: "100vh", position: "sticky", top: 0, height: "100vh", background: "#FFFFFF", borderRight: "1px solid #EDEBE6", padding: "32px 16px", boxShadow: "2px 0 16px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-3 mb-10 px-2">
        <IlwonsangLogo size={36} />
        <div>
          <p style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500 }}>원불교</p>
          <p style={{ fontSize: 13, color: "#2C2C2C", fontWeight: 700 }}>마포교당</p>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => setActive(id)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left"
              style={{ background: isActive ? "#E8F4EF" : "transparent", color: isActive ? "#1A5C3A" : "#6B7280", fontWeight: isActive ? 700 : 500, fontSize: 14 }}>
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
              {label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl p-4" style={{ background: "#E8F4EF" }}>
        <p style={{ fontSize: 11, color: "#1A5C3A", fontWeight: 600, marginBottom: 4 }}>교무님 전용</p>
        <button className="flex items-center gap-1" style={{ fontSize: 13, color: "#1A5C3A", fontWeight: 700 }}>
          <TrendingUp size={13} />관리 대시보드<ChevronRight size={13} />
        </button>
      </div>
    </aside>
  );
}

function RightPanel() {
  return (
    <aside className="hidden lg:flex flex-col"
      style={{ width: 240, minHeight: "100vh", position: "sticky", top: 0, height: "100vh", padding: "32px 20px", gap: 16 }}>
      <p style={{ fontSize: 12, color: "#9CA3AF", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 4 }}>교무님 대시보드</p>
      {QUICK_STATS.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="rounded-2xl p-4" style={{ background: "#FFFFFF", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", border: "1px solid #F0EDE8" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-lg p-1.5" style={{ background: color + "18" }}><Icon size={14} style={{ color }} /></div>
            <span style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500 }}>{label}</span>
          </div>
          <p style={{ fontSize: 18, color: "#2C2C2C", fontWeight: 700 }}>{value}</p>
        </div>
      ))}
      <div className="rounded-2xl p-4 mt-2" style={{ background: "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)", boxShadow: "0 4px 20px rgba(26,92,58,0.25)" }}>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 6 }}>이번 주 법회</p>
        <p style={{ fontSize: 15, color: "#FFFFFF", fontWeight: 700, lineHeight: 1.4 }}>일요일 오전 10시 30분</p>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>📍 2층 법당</p>
      </div>
    </aside>
  );
}

// ═══════════════════════════════════════════════════════
// HOME SCREEN
// ═══════════════════════════════════════════════════════
function NewsCard({ card }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: "#FFFFFF", boxShadow: "0 2px 20px rgba(0,0,0,0.06)", border: "1px solid #F0EDE8", cursor: "pointer" }}>
      <div className="flex items-start gap-4">
        <div className="rounded-xl flex items-center justify-center flex-shrink-0" style={{ width: 52, height: 52, background: card.color, fontSize: 22 }}>{card.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, color: card.accent, background: card.color }}>{card.category}</span>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>{card.date}</span>
          </div>
          <p style={{ fontSize: 16, fontWeight: 700, color: "#2C2C2C", lineHeight: 1.4, marginBottom: 4 }}>{card.title}</p>
          <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.5 }}>{card.subtitle}</p>
        </div>
        <ChevronRight size={18} style={{ color: "#D1D5DB", flexShrink: 0, marginTop: 2 }} />
      </div>
    </div>
  );
}

function HomeScreen() {
  const now = new Date();
  const hours = now.getHours();
  const greeting = hours < 12 ? "좋은 아침이에요 ☀️" : hours < 18 ? "안녕하세요 🌿" : "오늘 하루도 수고하셨어요 🌙";
  return (
    <div className="flex flex-col min-h-full">
      <header className="sticky top-0 z-40 px-5 pt-14 pb-4 md:pt-6" style={{ background: "rgba(247,245,240,0.95)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IlwonsangLogo size={40} />
            <div>
              <p style={{ fontSize: 12, color: "#9CA3AF", fontWeight: 500 }}>원불교</p>
              <h1 style={{ fontSize: 18, color: "#2C2C2C", fontWeight: 800 }}>{TEMPLE_NAME}</h1>
            </div>
          </div>
          <button className="relative rounded-full p-2.5" style={{ background: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <Bell size={20} style={{ color: "#4B5563" }} />
            <span className="absolute top-2 right-2 rounded-full" style={{ width: 7, height: 7, background: "#F4894B" }} />
          </button>
        </div>
      </header>
      <div className="flex-1 px-5 pb-28 md:pb-8 space-y-6">
        <div className="rounded-3xl p-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)", boxShadow: "0 8px 32px rgba(26,92,58,0.22)" }}>
          <div className="absolute" style={{ right: -24, top: -24, width: 120, height: 120, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.12)" }} />
          <div className="absolute" style={{ right: 12, top: 12, width: 72, height: 72, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.18)" }} />
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 6 }}>{greeting}</p>
          <h2 style={{ fontSize: 22, color: "#FFFFFF", fontWeight: 800, lineHeight: 1.3, marginBottom: 16 }}>이번 주 법회는<br />일요일 오전 10시 30분입니다</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5"><Calendar size={13} style={{ color: "rgba(255,255,255,0.6)" }} /><span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{now.getMonth() + 1}월 {now.getDate()}일</span></div>
            <div className="flex items-center gap-1.5"><MapPin size={13} style={{ color: "rgba(255,255,255,0.6)" }} /><span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>2층 법당</span></div>
          </div>
          <button className="mt-5 flex items-center gap-2 rounded-xl px-4 py-2.5" style={{ background: "rgba(255,255,255,0.18)" }}>
            <span style={{ fontSize: 13, color: "#FFFFFF", fontWeight: 600 }}>주보 바로보기</span>
            <ArrowRight size={14} style={{ color: "#FFFFFF" }} />
          </button>
        </div>
        <div>
          <p style={{ fontSize: 14, color: "#9CA3AF", fontWeight: 600, marginBottom: 12 }}>빠른 메뉴</p>
          <div className="grid grid-cols-4 gap-3">
            {[{ label: "오늘 법문", icon: "📖", bg: "#E8F4EF" }, { label: "마음일기", icon: "✍️", bg: "#FEF3EB" }, { label: "보시하기", icon: "🙏", bg: "#EEF2FF" }, { label: "법회 신청", icon: "📅", bg: "#FFF7ED" }].map(item => (
              <button key={item.label} className="flex flex-col items-center gap-2 py-4 rounded-2xl" style={{ background: item.bg }}>
                <span style={{ fontSize: 22 }}>{item.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl p-5" style={{ background: "#FFFBF5", border: "1px solid #F0EDE8" }}>
          <div className="flex items-center gap-2 mb-3"><Sun size={14} style={{ color: "#F4894B" }} /><span style={{ fontSize: 12, color: "#F4894B", fontWeight: 600 }}>오늘의 법문</span></div>
          <p style={{ fontSize: 16, color: "#2C2C2C", fontWeight: 600, lineHeight: 1.7, fontStyle: "italic" }}>"마음이 맑으면 천지가 맑고,<br />마음이 밝으면 천지가 밝나니라."</p>
          <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 8 }}>— 대종경 수행품 3장</p>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontSize: 14, color: "#9CA3AF", fontWeight: 600 }}>교당 소식</p>
            <button style={{ fontSize: 13, color: "#1A5C3A", fontWeight: 600 }}>전체보기</button>
          </div>
          <div className="space-y-3">{NEWS_CARDS.map(card => <NewsCard key={card.id} card={card} />)}</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// STUDY SCREEN
// ═══════════════════════════════════════════════════════
function DhammaCommentSheet({ entry, onClose, onSubmitComment }) {
  const [commentText, setCommentText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = () => {
    if (!commentText.trim()) return;
    setSubmitted(true);
    setTimeout(() => { onSubmitComment(entry.id, commentText); setCommentText(""); }, 800);
  };
  return (
    <>
      <div className="fixed inset-0 z-50" style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(3px)" }} onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center" style={{ animation: "slideUp 0.32s cubic-bezier(0.32,0.72,0,1) both" }}>
        <div className="w-full rounded-t-3xl overflow-hidden" style={{ maxWidth: 448, background: "#FFFFFF", maxHeight: "92vh", display: "flex", flexDirection: "column", boxShadow: "0 -8px 40px rgba(0,0,0,0.18)" }}>
          <div className="flex justify-center pt-3 pb-1 flex-shrink-0"><div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} /></div>
          <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: "1px solid #F3F4F6" }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2C" }}>마음공부 일기</h3>
              <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>{entry.author} · {entry.date} {entry.time}</p>
            </div>
            <button onClick={onClose} className="rounded-full p-2" style={{ background: "#F3F4F6" }}><X size={18} style={{ color: "#6B7280" }} /></button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="px-5 py-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="rounded-full flex items-center justify-center font-bold flex-shrink-0" style={{ width: 44, height: 44, background: entry.avatarBg, color: entry.avatarColor, fontSize: 16 }}>{entry.avatar}</div>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "#2C2C2C" }}>{entry.author} 교도님</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, color: entry.categoryColor, background: entry.categoryBg }}>{entry.category}</span>
                    <span className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, background: entry.yumyeon ? "#DCFCE7" : "#FEF2F2", color: entry.yumyeon ? "#16A34A" : "#DC2626" }}>
                      {entry.yumyeon ? <CheckCircle2 size={10} /> : <Circle size={10} />}
                      {entry.yumyeon ? "유념" : "무념(반성)"}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2C", lineHeight: 1.4 }}>{entry.title}</h4>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {entry.tags.map(tag => (<span key={tag} className="rounded-full px-2.5 py-1" style={{ fontSize: 11, color: "#6B7280", background: "#F3F4F6", fontWeight: 500 }}>#{tag}</span>))}
                </div>
              </div>
              <div style={{ height: 1, background: "#F3F4F6" }} />
              <div className="rounded-2xl p-4" style={{ background: "#FAFAF9" }}>
                <p style={{ fontSize: 15, color: "#374151", lineHeight: 1.9, whiteSpace: "pre-line" }}>{entry.content}</p>
              </div>
              {entry.dharmaComment && (
                <div>
                  <div className="flex items-center gap-2 mb-3"><Sparkles size={14} style={{ color: "#1A5C3A" }} /><span style={{ fontSize: 13, fontWeight: 700, color: "#1A5C3A" }}>법담</span><span style={{ fontSize: 11, color: "#9CA3AF" }}>교무님 말씀</span></div>
                  <div className="rounded-2xl p-4" style={{ background: "#E8F4EF", border: "1px solid #C6E2D5" }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full flex items-center justify-center font-bold" style={{ width: 32, height: 32, background: "#1A5C3A", color: "#FFFFFF", fontSize: 12 }}>교</div>
                        <div><p style={{ fontSize: 13, fontWeight: 700, color: "#1A5C3A" }}>{entry.dharmaComment.author}</p><p style={{ fontSize: 10, color: "#4B9E6E" }}>{entry.dharmaComment.date}</p></div>
                      </div>
                      <span className="rounded-full px-2.5 py-1" style={{ fontSize: 10, fontWeight: 700, color: "#FFFFFF", background: "#1A5C3A" }}>{entry.dharmaComment.rating}</span>
                    </div>
                    <p style={{ fontSize: 14, color: "#1F4D33", lineHeight: 1.8 }}>{entry.dharmaComment.content}</p>
                  </div>
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-3"><Edit3 size={14} style={{ color: "#F4894B" }} /><span style={{ fontSize: 13, fontWeight: 700, color: "#F4894B" }}>{entry.dharmaComment ? "추가 법담 남기기" : "법담 남기기"}</span><span style={{ fontSize: 11, color: "#9CA3AF" }}>교무님 전용</span></div>
                {submitted ? (
                  <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "#E8F4EF", border: "1px solid #C6E2D5" }}>
                    <CheckCircle2 size={20} style={{ color: "#1A5C3A" }} />
                    <p style={{ fontSize: 14, color: "#1A5C3A", fontWeight: 600 }}>법담이 전달되었습니다 🙏</p>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {["수행", "정진", "격려", "조언"].map(r => (<button key={r} className="rounded-full px-3 py-1.5" style={{ fontSize: 12, fontWeight: 600, color: "#1A5C3A", background: "#E8F4EF", border: "1px solid #C6E2D5" }}>{r}</button>))}
                    </div>
                    <textarea value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="교도님의 일기에 법담을 남겨주세요." className="w-full rounded-2xl p-4 resize-none outline-none" rows={4} style={{ fontSize: 14, color: "#374151", background: "#F9FAFB", border: "1.5px solid #E5E7EB", lineHeight: 1.7 }} />
                    <button onClick={handleSubmit} disabled={!commentText.trim()} className="mt-3 w-full rounded-2xl py-4 flex items-center justify-center gap-2"
                      style={{ background: commentText.trim() ? "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)" : "#E5E7EB", color: commentText.trim() ? "#FFFFFF" : "#9CA3AF", fontWeight: 700, fontSize: 15 }}>
                      <Send size={16} />법담 전하기
                    </button>
                  </div>
                )}
              </div>
              <div style={{ height: 16 }} />
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
    </>
  );
}

function DiaryCard({ entry, onClick }) {
  return (
    <button onClick={() => onClick(entry)} className="w-full text-left rounded-2xl p-4" style={{ background: "#FFFFFF", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", border: "1px solid #F0EDE8" }}>
      <div className="flex items-start gap-3">
        <div className="rounded-full flex items-center justify-center font-bold flex-shrink-0" style={{ width: 42, height: 42, background: entry.avatarBg, color: entry.avatarColor, fontSize: 15 }}>{entry.avatar}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2C" }}>{entry.author}</span>
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, color: entry.categoryColor, background: entry.categoryBg }}>{entry.category}</span>
            <span className="flex items-center gap-0.5 rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, background: entry.yumyeon ? "#DCFCE7" : "#FEF2F2", color: entry.yumyeon ? "#16A34A" : "#DC2626" }}>
              {entry.yumyeon ? <CheckCircle2 size={9} /> : <Circle size={9} />}{entry.yumyeon ? "유념" : "무념"}
            </span>
          </div>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#1F2937", lineHeight: 1.4, marginBottom: 4 }}>{entry.title}</p>
          <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{entry.preview}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="flex items-center gap-1" style={{ fontSize: 11, color: "#9CA3AF" }}><Clock size={11} />{entry.time}</span>
            {entry.dharmaComment
              ? <span className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, color: "#1A5C3A", background: "#E8F4EF" }}><Sparkles size={9} />법담 완료</span>
              : <span className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 600, color: "#F4894B", background: "#FEF3EB" }}><MessageCircle size={9} />법담 대기</span>
            }
          </div>
        </div>
        <ChevronRight size={16} style={{ color: "#D1D5DB", flexShrink: 0 }} />
      </div>
    </button>
  );
}

function StudyScreen() {
  const [activeSubTab, setActiveSubTab] = useState("dharma");
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [entries, setEntries] = useState(DIARY_ENTRIES);
  const [yumyeon, setYumyeon] = useState(true);
  const [reflection, setReflection] = useState("");
  const pendingCount = entries.filter(e => !e.dharmaComment).length;
  const handleSubmitComment = (entryId, text) => {
    setEntries(prev => prev.map(e => e.id === entryId ? { ...e, dharmaComment: { author: "박혜원 교무", date: "방금", content: text, rating: "격려" } } : e));
    setSelectedEntry(prev => prev ? { ...prev, dharmaComment: { author: "박혜원 교무", date: "방금", content: text, rating: "격려" } } : null);
  };
  return (
    <>
      <div className="flex flex-col min-h-full">
        <header className="sticky top-0 z-40 px-5 pt-14 pb-0 md:pt-6" style={{ background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid #EDEBE6" }}>
          <div className="flex items-center justify-between mb-4">
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2C" }}>마음공부</h1>
            <div className="flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: "#FEF3EB" }}>
              <BookOpen size={13} style={{ color: "#F4894B" }} />
              <span style={{ fontSize: 12, color: "#F4894B", fontWeight: 700 }}>오늘 23명 완료</span>
            </div>
          </div>
          <div className="flex gap-1 pb-0">
            {[{ id: "dharma", label: "오늘의 법문" }, { id: "diary", label: "마음공부 일기" }].map(tab => (
              <button key={tab.id} onClick={() => setActiveSubTab(tab.id)} className="relative px-4 py-2.5 rounded-t-xl"
                style={{ fontWeight: activeSubTab === tab.id ? 700 : 500, fontSize: 14, color: activeSubTab === tab.id ? "#1A5C3A" : "#9CA3AF", background: activeSubTab === tab.id ? "#FFFFFF" : "transparent", borderBottom: activeSubTab === tab.id ? "2px solid #1A5C3A" : "2px solid transparent" }}>
                {tab.label}
                {tab.id === "diary" && pendingCount > 0 && <span className="ml-1.5 rounded-full px-1.5 py-0.5 inline-flex items-center" style={{ fontSize: 9, fontWeight: 700, background: "#F4894B", color: "#FFFFFF" }}>{pendingCount}</span>}
              </button>
            ))}
          </div>
        </header>
        <div className="flex-1 px-5 pb-28 md:pb-8 pt-5 space-y-5">
          {activeSubTab === "dharma" && (
            <>
              <div className="rounded-3xl p-6 relative overflow-hidden" style={{ background: "linear-gradient(160deg, #1A5C3A 0%, #2D7A52 100%)", boxShadow: "0 8px 32px rgba(26,92,58,0.22)" }}>
                <div className="absolute" style={{ right: -20, top: -20, width: 100, height: 100, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.12)" }} />
                <div className="flex items-center gap-2 mb-4"><Star size={13} style={{ color: "#FFD700" }} /><span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 600 }}>{TODAY_DHARMA.scripture}</span></div>
                <p style={{ fontSize: 17, color: "#FFFFFF", fontWeight: 600, lineHeight: 1.85, fontStyle: "italic", marginBottom: 20 }}>"{TODAY_DHARMA.verse}"</p>
                <div className="rounded-xl px-3 py-1.5 inline-flex" style={{ background: "rgba(255,255,255,0.15)" }}><span style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>🌿 {TODAY_DHARMA.theme}</span></div>
              </div>
              <div className="rounded-2xl p-5" style={{ background: "#FFFBF5", border: "1px solid #F0EDE8" }}>
                <div className="flex items-center gap-2 mb-3"><Sun size={14} style={{ color: "#F4894B" }} /><span style={{ fontSize: 12, color: "#F4894B", fontWeight: 700 }}>오늘의 공부 안내</span></div>
                <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.8 }}>{TODAY_DHARMA.guide}</p>
              </div>
              <div className="rounded-2xl p-5" style={{ background: "#FFFFFF", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", border: "1px solid #F0EDE8" }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: "#2C2C2C", marginBottom: 4 }}>오늘 나의 공부 상태</p>
                <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 16 }}>하루를 돌아보며 체크해주세요</p>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[{ val: true, label: "유념 (有念)", sub: "마음을 살피며 하루를 보냈다", icon: "✅" }, { val: false, label: "무념 (無念)", sub: "마음을 잃고 살았다 — 반성", icon: "🔴" }].map(opt => (
                    <button key={String(opt.val)} onClick={() => setYumyeon(opt.val)} className="rounded-2xl p-4 text-left"
                      style={{ border: `2px solid ${yumyeon === opt.val ? (opt.val ? "#1A5C3A" : "#EF4444") : "#E5E7EB"}`, background: yumyeon === opt.val ? (opt.val ? "#E8F4EF" : "#FEF2F2") : "#FAFAFA" }}>
                      <span style={{ fontSize: 20 }}>{opt.icon}</span>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#2C2C2C", marginTop: 6 }}>{opt.label}</p>
                      <p style={{ fontSize: 11, color: "#6B7280", marginTop: 2, lineHeight: 1.4 }}>{opt.sub}</p>
                    </button>
                  ))}
                </div>
                <textarea value={reflection} onChange={e => setReflection(e.target.value)} placeholder="오늘 마음에 남는 경계나 공부 내용을 적어주세요..." className="w-full rounded-2xl p-4 resize-none outline-none" rows={4} style={{ fontSize: 14, color: "#374151", background: "#F9FAFB", border: "1.5px solid #E5E7EB", lineHeight: 1.7 }} />
                <button className="mt-3 w-full rounded-2xl py-4 flex items-center justify-center gap-2"
                  style={{ background: reflection.trim() ? "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)" : "#E5E7EB", color: reflection.trim() ? "#FFFFFF" : "#9CA3AF", fontWeight: 700, fontSize: 15 }}>
                  <Edit3 size={16} />마음공부 일기 제출하기
                </button>
              </div>
            </>
          )}
          {activeSubTab === "diary" && (
            <>
              <div className="grid grid-cols-3 gap-3">
                {[{ label: "오늘 제출", value: `${entries.length}건`, color: "#1A5C3A", bg: "#E8F4EF" }, { label: "유념", value: `${entries.filter(e => e.yumyeon).length}명`, color: "#16A34A", bg: "#DCFCE7" }, { label: "법담 대기", value: `${pendingCount}건`, color: "#F4894B", bg: "#FEF3EB" }].map(s => (
                  <div key={s.label} className="rounded-2xl p-3 text-center" style={{ background: s.bg }}>
                    <p style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</p>
                    <p style={{ fontSize: 10, color: s.color, fontWeight: 500, marginTop: 2 }}>{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3"><div style={{ flex: 1, height: 1, background: "#E5E7EB" }} /><span style={{ fontSize: 12, color: "#9CA3AF", fontWeight: 600, whiteSpace: "nowrap" }}>📅 2025년 6월 17일 · 오늘</span><div style={{ flex: 1, height: 1, background: "#E5E7EB" }} /></div>
              <div className="space-y-3">{entries.map(entry => <DiaryCard key={entry.id} entry={entry} onClick={setSelectedEntry} />)}</div>
            </>
          )}
        </div>
      </div>
      {selectedEntry && <DhammaCommentSheet entry={selectedEntry} onClose={() => setSelectedEntry(null)} onSubmitComment={handleSubmitComment} />}
    </>
  );
}

// ═══════════════════════════════════════════════════════
// DONATE SCREEN — 보시하기
// ═══════════════════════════════════════════════════════

// 결제 로딩 토스트
function PaymentToast({ paymentName, onDone }) {
  const [phase, setPhase] = useState("loading"); // loading | success
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("success"), 2000);
    const t2 = setTimeout(() => onDone(), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <>
      <div className="fixed inset-0 z-[60]" style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }} />
      <div className="fixed inset-0 z-[60] flex items-center justify-center px-8">
        <div className="rounded-3xl p-8 flex flex-col items-center gap-5 w-full"
          style={{ maxWidth: 320, background: "#FFFFFF", boxShadow: "0 24px 64px rgba(0,0,0,0.22)", animation: "fadeScaleIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both" }}>
          {phase === "loading" ? (
            <>
              <div className="rounded-full p-4" style={{ background: "#EEF2FF" }}>
                <Loader2 size={32} style={{ color: "#4F6EF5", animation: "spin 1s linear infinite" }} />
              </div>
              <div className="text-center">
                <p style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2C", marginBottom: 6 }}>{paymentName} 요청 중</p>
                <p style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.6 }}>{paymentName}에 연결하고 있어요.<br />잠시만 기다려 주세요.</p>
              </div>
              <div className="w-full rounded-full overflow-hidden" style={{ height: 4, background: "#F3F4F6" }}>
                <div style={{ height: 4, background: "linear-gradient(90deg, #4F6EF5, #1A5C3A)", animation: "progressBar 2s ease-out forwards", width: "0%" }} />
              </div>
            </>
          ) : (
            <>
              <div className="rounded-full flex items-center justify-center" style={{ width: 72, height: 72, background: "#E8F4EF", animation: "bounceIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}>
                <Check size={36} style={{ color: "#1A5C3A" }} strokeWidth={3} />
              </div>
              <div className="text-center">
                <p style={{ fontSize: 20, fontWeight: 800, color: "#1A5C3A", marginBottom: 6 }}>보시 완료! 🙏</p>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>법신불 전에 헌공되었습니다.<br />공덕이 두루 미치기를 바랍니다.</p>
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fadeScaleIn { from { opacity:0; transform:scale(0.88); } to { opacity:1; transform:scale(1); } }
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes progressBar { from { width:0%; } to { width:100%; } }
        @keyframes bounceIn { 0%{transform:scale(0.5);opacity:0} 60%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
      `}</style>
    </>
  );
}

// 결제수단 선택 화면
function PaymentSelectScreen({ amount, donateType, onBack, onPay }) {
  const [selected, setSelected] = useState(null);
  const [paying, setPaying] = useState(false);
  const [paymentName, setPaymentName] = useState("");

  const handlePay = () => {
    if (!selected) return;
    const method = PAYMENT_METHODS.find(m => m.id === selected);
    setPaymentName(method.name);
    setPaying(true);
  };

  if (paying) return <PaymentToast paymentName={paymentName} onDone={onBack} />;

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-14 pb-4 md:pt-6 flex items-center gap-3"
        style={{ background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid #EDEBE6" }}>
        <button onClick={onBack} className="rounded-full p-2" style={{ background: "#F3F4F6" }}>
          <ChevronLeft size={20} style={{ color: "#4B5563" }} />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: "#2C2C2C" }}>결제 수단 선택</h1>
      </header>

      {/* 스크롤 영역: 모바일 탭바(88) + 결제버튼(~72) + 여유 = 200px */}
      <div className="flex-1 px-5 pt-6 space-y-5" style={{ paddingBottom: 200 }}>
        {/* 보시 요약 */}
        <div className="rounded-2xl p-5" style={{ background: "#FFFFFF", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", border: "1px solid #F0EDE8" }}>
          <p style={{ fontSize: 12, color: "#9CA3AF", fontWeight: 500, marginBottom: 8 }}>보시 내역 확인</p>
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: 14, color: "#6B7280" }}>{DONATE_TYPES.find(d => d.id === donateType)?.label || "일반 보시"}</p>
              <p style={{ fontSize: 28, fontWeight: 900, color: "#1A5C3A", letterSpacing: "-1px", marginTop: 2 }}>
                {formatAmount(amount)}<span style={{ fontSize: 16 }}>원</span>
              </p>
            </div>
            <div className="rounded-2xl p-3" style={{ background: "#E8F4EF" }}>
              <span style={{ fontSize: 28 }}>🙏</span>
            </div>
          </div>
          <div style={{ height: 1, background: "#F3F4F6", margin: "12px 0" }} />
          <p style={{ fontSize: 12, color: "#9CA3AF" }}>📍 서울 마포교당</p>
        </div>

        {/* 결제수단 목록 */}
        <div>
          <p style={{ fontSize: 14, color: "#9CA3AF", fontWeight: 600, marginBottom: 12 }}>간편결제 선택</p>
          <div className="space-y-3">
            {PAYMENT_METHODS.map(method => (
              <button key={method.id} onClick={() => setSelected(method.id)}
                className="w-full rounded-2xl p-4 flex items-center gap-4 transition-all duration-200"
                style={{
                  background: "#FFFFFF",
                  border: selected === method.id ? `2px solid ${method.color === "#FEE500" ? "#D4B800" : method.color}` : "2px solid #F0EDE8",
                  boxShadow: selected === method.id ? `0 4px 20px ${method.color}35` : "0 2px 12px rgba(0,0,0,0.05)",
                }}>
                <div className="rounded-xl overflow-hidden flex-shrink-0" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
                  {method.logo}
                </div>
                <div className="flex-1 text-left">
                  <p style={{ fontSize: 16, fontWeight: 700, color: "#2C2C2C" }}>{method.name}</p>
                  <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 1 }}>{method.sub}</p>
                </div>
                <div className="rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ width: 24, height: 24, border: `2px solid ${selected === method.id ? "#1A5C3A" : "#D1D5DB"}`, background: selected === method.id ? "#1A5C3A" : "transparent", transition: "all 0.15s" }}>
                  {selected === method.id && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 안내 문구 */}
        <p style={{ fontSize: 12, color: "#9CA3AF", textAlign: "center", lineHeight: 1.7 }}>
          보시금은 교당 운영 및 공익 사업에 사용됩니다.<br />
          결제 후 영수증이 문자로 발송됩니다.
        </p>
      </div>

      {/* 결제 버튼 — 모바일: 탭바(88px) 위, PC: 화면 맨 아래 */}
      {/* 모바일 */}
      <div className="fixed left-0 right-0 z-40 flex justify-center md:hidden" style={{ bottom: 88 }}>
        <div className="w-full px-5 pt-3 pb-3"
          style={{ maxWidth: 448, background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid #EDEBE6" }}>
          <button onClick={handlePay} disabled={!selected}
            className="w-full rounded-2xl py-4 flex items-center justify-center gap-2 transition-all duration-200"
            style={{
              background: selected ? "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)" : "#E5E7EB",
              color: selected ? "#FFFFFF" : "#9CA3AF",
              fontWeight: 800, fontSize: 16,
              boxShadow: selected ? "0 6px 24px rgba(26,92,58,0.35)" : "none",
            }}>
            {selected ? `${PAYMENT_METHODS.find(m => m.id === selected)?.name}으로 보시하기` : "결제 수단을 선택해주세요"}
          </button>
        </div>
      </div>
      {/* PC */}
      <div className="hidden md:flex fixed bottom-0 left-0 right-0 z-40 justify-center">
        <div className="w-full px-5 pt-4 pb-6"
          style={{ maxWidth: 448, background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid #EDEBE6" }}>
          <button onClick={handlePay} disabled={!selected}
            className="w-full rounded-2xl py-5 flex items-center justify-center gap-2 transition-all duration-200"
            style={{
              background: selected ? "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)" : "#E5E7EB",
              color: selected ? "#FFFFFF" : "#9CA3AF",
              fontWeight: 800, fontSize: 17,
              boxShadow: selected ? "0 6px 24px rgba(26,92,58,0.35)" : "none",
            }}>
            {selected ? `${PAYMENT_METHODS.find(m => m.id === selected)?.name}으로 보시하기` : "결제 수단을 선택해주세요"}
          </button>
        </div>
      </div>
    </div>
  );
}

// 내 보시 내역 탭
function MyDonateHistory() {
  const totalAmount = MY_DONATE_HISTORY.reduce((s, i) => s + i.amount, 0);
  const thisMonth = MY_DONATE_HISTORY.filter(i => i.date.startsWith("2025-06")).reduce((s, i) => s + i.amount, 0);
  const grouped = groupByMonth(MY_DONATE_HISTORY);

  return (
    <div className="space-y-5">
      {/* 요약 카드 */}
      <div className="rounded-2xl p-5 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)", boxShadow: "0 6px 24px rgba(26,92,58,0.22)" }}>
        <div className="absolute" style={{ right: -16, top: -16, width: 96, height: 96, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.12)" }} />
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>김정심 교도님의 누적 보시</p>
        <p style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-1.5px" }}>
          {formatAmount(totalAmount)}<span style={{ fontSize: 18 }}>원</span>
        </p>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "12px 0" }} />
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.65)" }}>이번 달 보시</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>{formatAmount(thisMonth)}원</span>
        </div>
      </div>

      {/* 내역 목록 */}
      {Object.entries(grouped).map(([month, items]) => (
        <div key={month}>
          <div className="flex items-center gap-3 mb-3">
            <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
            <span style={{ fontSize: 12, color: "#9CA3AF", fontWeight: 600, whiteSpace: "nowrap" }}>📅 {month}</span>
            <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
          </div>
          <div className="space-y-2">
            {items.map(item => (
              <div key={item.id} className="rounded-2xl px-4 py-4 flex items-center gap-4"
                style={{ background: "#FFFFFF", boxShadow: "0 1px 12px rgba(0,0,0,0.05)", border: "1px solid #F0EDE8" }}>
                <div className="rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ width: 44, height: 44, background: "#F9FAFB", fontSize: 20, border: "1px solid #F0EDE8" }}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#2C2C2C" }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>{item.date.replace(/-/g, ".")} · {item.method}</p>
                </div>
                <p style={{ fontSize: 16, fontWeight: 800, color: "#1A5C3A", flexShrink: 0 }}>
                  {formatAmount(item.amount)}원
                </p>
              </div>
            ))}
          </div>
          {/* 월 합계 */}
          <div className="flex items-center justify-between px-1 mt-2">
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>{month} 합계</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#1A5C3A" }}>
              {formatAmount(items.reduce((s, i) => s + i.amount, 0))}원
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 메인 보시 화면
function DonateScreen() {
  const [activeSubTab, setActiveSubTab] = useState("donate"); // donate | history
  const [donateType, setDonateType] = useState("monthly");
  const [amount, setAmount] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const PRESET_AMOUNTS = [5000, 10000, 20000, 50000];

  const addAmount = (v) => {
    setAmount(prev => prev + v);
    setCustomInput("");
  };

  const handleCustomChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setCustomInput(raw);
    setAmount(Number(raw));
  };

  const handleDonate = () => {
    if (amount <= 0) return;
    setShowPayment(true);
  };

  const handleBack = () => {
    setShowPayment(false);
    setAmount(0);
    setCustomInput("");
  };

  if (showPayment) return <PaymentSelectScreen amount={amount} donateType={donateType} onBack={handleBack} onPay={() => {}} />;

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-14 pb-0 md:pt-6"
        style={{ background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid #EDEBE6" }}>
        <div className="flex items-center justify-between mb-4">
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2C" }}>보시하기</h1>
        </div>
        {/* Sub tabs */}
        <div className="flex gap-1">
          {[{ id: "donate", label: "보시하기" }, { id: "history", label: "나의 보시 내역" }].map(tab => (
            <button key={tab.id} onClick={() => setActiveSubTab(tab.id)}
              className="px-4 py-2.5 rounded-t-xl"
              style={{ fontWeight: activeSubTab === tab.id ? 700 : 500, fontSize: 14, color: activeSubTab === tab.id ? "#1A5C3A" : "#9CA3AF", background: activeSubTab === tab.id ? "#FFFFFF" : "transparent", borderBottom: activeSubTab === tab.id ? "2px solid #1A5C3A" : "2px solid transparent" }}>
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* 스크롤 영역: 모바일에서 하단 탭바(80px) + 헌공버튼(88px) + 여유(16px) = 184px 확보 */}
      <div className="flex-1 px-5 pt-6 space-y-6" style={{ paddingBottom: activeSubTab === "donate" ? 200 : 100 }}>
        {/* ── 보시하기 탭 ── */}
        {activeSubTab === "donate" && (
          <>
            {/* 황금 일원상 + 타이틀 */}
            <div className="flex flex-col items-center pt-2 pb-2">
              <GoldIlwonsang size={96} />
              <p style={{ fontSize: 20, fontWeight: 800, color: "#2C2C2C", marginTop: 14, letterSpacing: "-0.5px" }}>우리 교당에 보시하기</p>
              <p style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>서울 마포교당 · 법신불 전에 헌공합니다</p>
            </div>

            {/* 보시 종류 선택 */}
            <div>
              <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600, marginBottom: 10 }}>보시 종류</p>
              <div className="grid grid-cols-3 gap-2">
                {DONATE_TYPES.map(type => (
                  <button key={type.id} onClick={() => setDonateType(type.id)}
                    className="rounded-2xl p-3 flex flex-col items-center gap-1.5 transition-all duration-200"
                    style={{
                      border: `2px solid ${donateType === type.id ? type.color : "#E5E7EB"}`,
                      background: donateType === type.id ? type.bg : "#FFFFFF",
                      boxShadow: donateType === type.id ? `0 4px 16px ${type.color}25` : "none",
                    }}>
                    <span style={{ fontSize: 22 }}>{type.icon}</span>
                    <p style={{ fontSize: 12, fontWeight: 700, color: donateType === type.id ? type.color : "#6B7280" }}>{type.label}</p>
                    <p style={{ fontSize: 10, color: "#9CA3AF", textAlign: "center", lineHeight: 1.3 }}>{type.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 금액 표시 (토스 스타일) */}
            <div className="rounded-3xl p-6 flex flex-col items-center"
              style={{ background: "#FFFFFF", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid #F0EDE8" }}>
              <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 8 }}>보시 금액</p>
              <div className="flex items-end gap-2" style={{ minHeight: 64 }}>
                <span
                  style={{
                    fontSize: amount > 0 ? (amount >= 100000 ? 36 : 44) : 44,
                    fontWeight: 900,
                    color: amount > 0 ? "#1A5C3A" : "#E5E7EB",
                    letterSpacing: "-2px",
                    lineHeight: 1,
                    transition: "all 0.15s",
                  }}>
                  {amount > 0 ? formatAmount(amount) : "0"}
                </span>
                <span style={{ fontSize: 20, fontWeight: 700, color: amount > 0 ? "#1A5C3A" : "#D1D5DB", marginBottom: 4 }}>원</span>
              </div>
              {amount > 0 && (
                <button onClick={() => { setAmount(0); setCustomInput(""); }}
                  className="mt-3 rounded-full px-3 py-1"
                  style={{ fontSize: 12, color: "#9CA3AF", background: "#F9FAFB", border: "1px solid #E5E7EB" }}>
                  초기화
                </button>
              )}
            </div>

            {/* 금액 프리셋 버튼 */}
            <div>
              <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600, marginBottom: 10 }}>금액 선택 (누를 때마다 추가)</p>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map(v => (
                  <button key={v} onClick={() => addAmount(v)}
                    className="rounded-2xl py-4 transition-all duration-150 active:scale-95"
                    style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                    <p style={{ fontSize: 15, fontWeight: 800, color: "#2C2C2C" }}>+{v >= 10000 ? `${v / 10000}만` : `${v / 1000}천`}</p>
                    <p style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>{formatAmount(v)}원</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 직접 입력 */}
            <div>
              <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600, marginBottom: 10 }}>직접 입력</p>
              <div className="relative">
                <input
                  type="number"
                  value={customInput}
                  onChange={handleCustomChange}
                  placeholder="금액을 직접 입력하세요"
                  className="w-full rounded-2xl px-5 py-4 outline-none"
                  style={{ fontSize: 16, fontWeight: 600, color: "#2C2C2C", background: "#FFFFFF", border: "1.5px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2" style={{ fontSize: 15, color: "#9CA3AF", fontWeight: 600 }}>원</span>
              </div>
            </div>
          </>
        )}

        {/* ── 나의 보시 내역 탭 ── */}
        {activeSubTab === "history" && <MyDonateHistory />}
      </div>

      {/* 하단 고정 버튼 (보시하기 탭만)
          모바일: 탭바가 z-50 / fixed bottom-0 이므로
          헌공버튼은 z-40 / bottom: 80px(탭바 높이) 으로 탭바 바로 위에 고정
          PC(md+): 탭바가 hidden이므로 bottom: 0 으로 내림 */}
      {activeSubTab === "donate" && (
        <>
          {/* 모바일용: 탭바 높이 = pt-2(8) + py-2(8) + icon(22) + gap(4) + text(11) + pb-6(24) ≈ 88px */}
          <div className="fixed left-0 right-0 z-40 flex justify-center md:hidden" style={{ bottom: 88 }}>
            <div className="w-full px-5 pt-3 pb-3" style={{ maxWidth: 448, background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid #EDEBE6" }}>
              <button onClick={handleDonate} disabled={amount <= 0}
                className="w-full rounded-2xl py-4 flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  background: amount > 0 ? "linear-gradient(135deg, #C8960A 0%, #F5C842 50%, #C8960A 100%)" : "#E5E7EB",
                  color: amount > 0 ? "#5C3D00" : "#9CA3AF",
                  fontWeight: 900, fontSize: 16,
                  boxShadow: amount > 0 ? "0 6px 24px rgba(200,150,10,0.4)" : "none",
                  letterSpacing: "-0.3px",
                }}>
                {amount > 0
                  ? `🙏 법신불 전에 ${formatAmount(amount)}원 헌공하기`
                  : "금액을 선택해 주세요"}
              </button>
            </div>
          </div>
          {/* PC용 */}
          <div className="hidden md:flex fixed bottom-0 left-0 right-0 z-40 justify-center">
            <div className="w-full px-5 pt-4 pb-6" style={{ maxWidth: 448, background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid #EDEBE6" }}>
              <button onClick={handleDonate} disabled={amount <= 0}
                className="w-full rounded-2xl py-5 flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  background: amount > 0 ? "linear-gradient(135deg, #C8960A 0%, #F5C842 50%, #C8960A 100%)" : "#E5E7EB",
                  color: amount > 0 ? "#5C3D00" : "#9CA3AF",
                  fontWeight: 900, fontSize: 17,
                  boxShadow: amount > 0 ? "0 6px 24px rgba(200,150,10,0.4)" : "none",
                  letterSpacing: "-0.3px",
                }}>
                {amount > 0
                  ? `🙏 법신불 전에 ${formatAmount(amount)}원 헌공하기`
                  : "금액을 선택해 주세요"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MYPAGE SCREEN
// ═══════════════════════════════════════════════════════

// 지도교무님 아이콘 — 법회복 입은 사람 SVG
function DharmaTeacherIcon({ size = 26, color = "#1A5C3A" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      {/* 머리 */}
      <circle cx="13" cy="7" r="3.5" stroke={color} strokeWidth="1.8" fill="none"/>
      {/* 법회복 (넓은 로브 실루엣) */}
      <path d="M6 22 C6 16 8 13 13 13 C18 13 20 16 20 22" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      {/* 소매 */}
      <path d="M8.5 15.5 L4 18" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M17.5 15.5 L22 18" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
      {/* 법복 중앙선 */}
      <path d="M13 13 L13 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5"/>
    </svg>
  );
}

// 황금 일원상 아이콘 (소형, 메뉴용)
function GoldCircleIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <defs>
        <radialGradient id="mgold" cx="40%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#FFF0A0"/>
          <stop offset="50%" stopColor="#F5C842"/>
          <stop offset="100%" stopColor="#A07008"/>
        </radialGradient>
      </defs>
      <circle cx="13" cy="13" r="10" stroke="url(#mgold)" strokeWidth="2.5" fill="none"/>
      <circle cx="13" cy="13" r="6" stroke="#F5C842" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
    </svg>
  );
}

// 프로필 더미 데이터
const MY_PROFILE = {
  dharmaName: "정심(正心)",
  realName: "김정심",
  temple: "서울 마포교당",
  grade: "정식 교도",
  joinYear: "2018년 입교",
  avatarBg: "linear-gradient(135deg, #E8F4EF 0%, #C6E2D5 100%)",
  avatarText: "정심",
};

// 메뉴 아이템 정의
const MENU_ITEMS = [
  {
    id: "find",
    label: "우리 교당 찾기",
    sub: "가까운 교당 검색",
    iconType: "lucide",
    iconName: Search,
    color: "#4F6EF5",
    bg: "#EEF2FF",
  },
  {
    id: "study",
    label: "나의 마음공부",
    sub: "일기 & 공부 기록",
    iconType: "lucide",
    iconName: BookOpen,
    color: "#1A5C3A",
    bg: "#E8F4EF",
  },
  {
    id: "wishlist",
    label: "관심 목록",
    sub: "찜한 법문 & 행사",
    iconType: "lucide",
    iconName: Heart,
    color: "#E11D48",
    bg: "#FFF1F2",
  },
  {
    id: "profile",
    label: "프로필 관리",
    sub: "법명 · 사진 수정",
    iconType: "lucide",
    iconName: UserCircle,
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    id: "donate",
    label: "나의 보시",
    sub: "보시 내역 확인",
    iconType: "gold",
    color: "#B8860B",
    bg: "#FFFBEB",
  },
  {
    id: "settings",
    label: "설정",
    sub: "알림 · 앱 환경설정",
    iconType: "lucide",
    iconName: Settings,
    color: "#6B7280",
    bg: "#F3F4F6",
  },
  {
    id: "help",
    label: "도움말",
    sub: "자주 묻는 질문",
    iconType: "lucide",
    iconName: Lightbulb,
    color: "#D97706",
    bg: "#FFF7ED",
  },
  {
    id: "teacher",
    label: "지도교무님",
    sub: "박혜원 교무 · 마포교당",
    iconType: "dharma",
    color: "#1A5C3A",
    bg: "#E8F4EF",
  },
];

function MyPageScreen() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-5 pt-14 pb-4 md:pt-6"
        style={{ background: "rgba(247,245,240,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid #EDEBE6" }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#2C2C2C" }}>마이페이지</h1>
      </header>

      <div className="flex-1 px-5 pt-6 pb-28 md:pb-10 space-y-6">

        {/* ── 프로필 카드 ── */}
        <div
          className="rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1A5C3A 0%, #2D7A52 100%)", boxShadow: "0 8px 28px rgba(26,92,58,0.22)" }}
        >
          {/* 배경 장식 원 */}
          <div className="absolute" style={{ right: -20, top: -20, width: 110, height: 110, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.12)" }} />
          <div className="absolute" style={{ right: 20, bottom: -30, width: 80, height: 80, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />

          {/* 프로필 원형 사진 */}
          <div
            className="rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
            style={{
              width: 72, height: 72,
              background: "linear-gradient(160deg, #C6E2D5 0%, #E8F4EF 100%)",
              border: "2.5px solid rgba(255,255,255,0.45)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
            }}
          >
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              {/* 배경 */}
              <rect width="72" height="72" fill="url(#profileBg)"/>
              <defs>
                <linearGradient id="profileBg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#C6E2D5"/>
                  <stop offset="100%" stopColor="#A8D4BE"/>
                </linearGradient>
                <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                  <stop offset="0%" stopColor="#FFE0C8"/>
                  <stop offset="100%" stopColor="#FFCFAE"/>
                </linearGradient>
                <linearGradient id="clothGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                  <stop offset="0%" stopColor="#2D7A52"/>
                  <stop offset="100%" stopColor="#1A5C3A"/>
                </linearGradient>
              </defs>

              {/* 몸통 (법복 느낌 — 둥근 어깨) */}
              <ellipse cx="36" cy="68" rx="22" ry="16" fill="url(#clothGrad)"/>
              {/* 목 */}
              <rect x="32" y="40" width="8" height="9" rx="3" fill="#FFCFAE"/>
              {/* 얼굴 */}
              <ellipse cx="36" cy="33" rx="13" ry="14" fill="url(#skinGrad)"/>
              {/* 머리카락 */}
              <ellipse cx="36" cy="22" rx="13" ry="8" fill="#3D2B1F"/>
              <ellipse cx="23.5" cy="28" rx="3.5" ry="7" fill="#3D2B1F"/>
              <ellipse cx="48.5" cy="28" rx="3.5" ry="7" fill="#3D2B1F"/>
              {/* 눈 */}
              <ellipse cx="31" cy="33" rx="2" ry="2.2" fill="#2C1A0E"/>
              <ellipse cx="41" cy="33" rx="2" ry="2.2" fill="#2C1A0E"/>
              {/* 눈 하이라이트 */}
              <circle cx="31.7" cy="32.2" r="0.7" fill="white"/>
              <circle cx="41.7" cy="32.2" r="0.7" fill="white"/>
              {/* 눈썹 */}
              <path d="M28.5 29.5 Q31 28.2 33.5 29.5" stroke="#3D2B1F" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
              <path d="M38.5 29.5 Q41 28.2 43.5 29.5" stroke="#3D2B1F" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
              {/* 코 */}
              <path d="M35 36 Q36 38 37 36" stroke="#D4A882" strokeWidth="1" strokeLinecap="round" fill="none"/>
              {/* 입 (미소) */}
              <path d="M32 40 Q36 43.5 40 40" stroke="#C07050" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
              {/* 볼 홍조 */}
              <ellipse cx="27" cy="37" rx="3.5" ry="2" fill="#FFB3A0" fillOpacity="0.45"/>
              <ellipse cx="45" cy="37" rx="3.5" ry="2" fill="#FFB3A0" fillOpacity="0.45"/>
              {/* 법복 깃 */}
              <path d="M27 52 L36 46 L45 52" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" fill="none"/>
            </svg>
          </div>

          {/* 텍스트 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <p style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.5px" }}>
                {MY_PROFILE.dharmaName}
              </p>
              <span
                className="rounded-full px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 700, color: "#1A5C3A", background: "rgba(255,255,255,0.9)" }}
              >
                {MY_PROFILE.grade}
              </span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginBottom: 2 }}>
              {MY_PROFILE.realName}
            </p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
              {MY_PROFILE.temple} · {MY_PROFILE.joinYear}
            </p>
          </div>

          {/* 수정 버튼 */}
          <button
            className="rounded-xl px-3 py-2 flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.3)" }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>수정</span>
          </button>
        </div>

        {/* ── 메뉴 그리드 ── */}
        <div>
          <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600, marginBottom: 12, letterSpacing: "0.2px" }}>
            메뉴
          </p>
          <div className="grid grid-cols-2 gap-3">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                className="rounded-2xl p-3 flex items-center gap-2.5 text-left transition-all duration-150 active:scale-95"
                style={{
                  background: "#FFFFFF",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  border: "1px solid #F0EDE8",
                }}
              >
                {/* 아이콘 */}
                <div
                  className="rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ width: 36, height: 36, background: item.bg }}
                >
                  {item.iconType === "lucide" && (
                    <item.iconName size={18} style={{ color: item.color }} strokeWidth={1.8} />
                  )}
                  {item.iconType === "gold" && (
                    <GoldCircleIcon size={20} />
                  )}
                  {item.iconType === "dharma" && (
                    <DharmaTeacherIcon size={20} color={item.color} />
                  )}
                </div>

                {/* 텍스트 */}
                <p style={{ fontSize: 12, fontWeight: 700, color: "#2C2C2C", lineHeight: 1.3, whiteSpace: "nowrap" }}>
                  {item.label}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* ── 앱 정보 ── */}
        <div className="rounded-2xl p-4" style={{ background: "#F9FAFB", border: "1px solid #F0EDE8" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IlwonsangLogo size={28} />
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#4B5563" }}>원불교 스마트 교당</p>
                <p style={{ fontSize: 11, color: "#9CA3AF" }}>ver 1.0.0 · 원불교 중앙총부</p>
              </div>
            </div>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>© 2025</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const renderContent = () => {
    switch (activeTab) {
      case "home": return <HomeScreen />;
      case "study": return <StudyScreen />;
      case "donate": return <DonateScreen />;
      case "mypage": return <MyPageScreen />;
      default: return <HomeScreen />;
    }
  };
  return (
    <div style={{ minHeight: "100vh", background: "#F7F5F0", fontFamily: "-apple-system, BlinkMacSystemFont, 'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif" }}>
      <div className="flex justify-center">
        <SidebarNav active={activeTab} setActive={setActiveTab} />
        <main className="flex-1 md:flex-none w-full" style={{ maxWidth: 448 }}>
          <div className="relative min-h-screen">{renderContent()}</div>
        </main>
        <RightPanel />
      </div>
      <BottomNav active={activeTab} setActive={setActiveTab} />
    </div>
  );
}
