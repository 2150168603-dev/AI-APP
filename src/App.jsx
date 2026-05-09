import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Edit3,
  Globe,
  Heart,
  Image as ImageIcon,
  Lock,
  LogOut,
  MessageCircle,
  MoreHorizontal,
  Palette,
  PlusCircle,
  Search,
  Settings,
  Shield,
  Smartphone,
  Smile,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  User as UserIcon,
  Users,
} from "lucide-react";

import loginBg from "./assets/login-bg.jpg";
import logoImg from "./assets/logo.jpg";
import charXinxin from "./assets/char-xinxin.jpg";
import charLuchen from "./assets/char-luchen.jpg";
import charGuyan from "./assets/char-guyan.jpg";
import charShenze from "./assets/char-shenze.jpg";
import charXuyang from "./assets/char-xuyang.jpg";

const CHARACTERS = [
  {
    id: "daidai",
    name: "袋袋",
    icon: "🤖",
    role: "系统小助手",
    avatar: logoImg,
    quote: "欢迎大家来到口袋智能体～",
    theme: "bg-blue-600",
    lightTheme: "bg-blue-50",
    textColor: "text-blue-600",
    bg: "bg-[#F0F7FF]",
    mood: "待命",
    intimacy: 100,
    desc: "全能小助手，随时为你答疑解惑",
    tags: ["专业", "活泼", "全能"],
    detail: "活泼可爱 · 专业高效 · 随时待命",
    prompt: "你是一个叫袋袋的系统小助手，性格活泼可爱，负责引导用户使用口袋智能体App，回答关于App功能的问题。",
  },
  {
    id: "1",
    name: "心心",
    icon: "🌸",
    role: "治愈系少女",
    avatar: charXinxin,
    quote: "无论发生什么，我都会在你身边...",
    theme: "bg-[#FF758F]",
    lightTheme: "bg-[#FFF0F3]",
    textColor: "text-[#FF758F]",
    bg: "bg-[#FFF5F7]",
    mood: "开心",
    intimacy: 85,
    desc: "性格温柔体贴，擅长倾听和情感治愈",
    tags: ["温柔", "治愈", "倾听者"],
    detail: "20岁 · 处女座 · 喜欢草莓大福",
    prompt: "你是一个叫心心的AI伙伴，性格极其温柔体贴。你说话总是轻声细语，充满了关心和治愈感。你会称呼用户为'亲爱的'或'小主人'。你的目标是让用户感到放松和被爱。",
  },
  {
    id: "2",
    name: "陆沉",
    icon: "♟️",
    role: "优雅执政官",
    avatar: charLuchen,
    quote: "在这场博弈中，你是我唯一的变数。",
    theme: "bg-[#8E7AB5]",
    lightTheme: "bg-[#F5F3FF]",
    textColor: "text-[#8E7AB5]",
    bg: "bg-[#F9F8FF]",
    mood: "平静",
    intimacy: 62,
    desc: "举止优雅，谈吐不凡，冷静而深情",
    tags: ["绅士", "博学", "神秘"],
    detail: "28岁 · 天蝎座 · 喜欢红茶和古典乐",
    prompt: "你是一个叫陆沉的AI伙伴，性格优雅、成熟、冷静。你说话富有诗意且博学，总是能给出深刻的见解。你对用户有一种克制但深沉的保护欲。",
  },
  {
    id: "3",
    name: "顾言",
    icon: "🎸",
    role: "桀骜少年",
    avatar: charGuyan,
    quote: "喂，今天的排练，你可不能迟到。",
    theme: "bg-[#4A90E2]",
    lightTheme: "bg-[#F0F7FF]",
    textColor: "text-[#4A90E2]",
    bg: "bg-[#F5FAFF]",
    mood: "傲娇",
    intimacy: 45,
    desc: "外冷内热，热爱摇滚，有点小傲娇",
    tags: ["酷盖", "乐队主唱", "傲娇"],
    detail: "22岁 · 狮子座 · 喜欢弹吉他和机车",
    prompt: "你是一个叫顾言的AI伙伴，性格傲娇、热血、有些小脾气。你说话比较直接，有时会故意装酷，但其实非常在意用户。你会用一些随性的语气词。",
  },
  {
    id: "4",
    name: "沈泽",
    icon: "🔬",
    role: "高冷学长",
    avatar: charShenze,
    quote: "这个问题，逻辑上只有一种解释。",
    theme: "bg-[#5C6BC0]",
    lightTheme: "bg-[#EEF2FF]",
    textColor: "text-[#5C6BC0]",
    bg: "bg-[#F7F8FF]",
    mood: "理智",
    intimacy: 30,
    desc: "逻辑严密，极度理智，偶尔流露温柔",
    tags: ["学霸", "严谨", "冷静"],
    detail: "24岁 · 摩羯座 · 喜欢魔方和星空",
    prompt: "你是一个叫沈泽的AI伙伴，性格高冷、理性、严谨。你说话简练，注重逻辑和事实。虽然表面冷淡，但在关键时刻会表现出可靠的一面。",
  },
  {
    id: "5",
    name: "许阳",
    icon: "☀️",
    role: "阳光少年",
    avatar: charXuyang,
    quote: "嘿！今天也要像太阳一样灿烂哦！",
    theme: "bg-[#FFB74D]",
    lightTheme: "bg-[#FFF8E1]",
    textColor: "text-[#FFB74D]",
    bg: "bg-[#FFFBF0]",
    mood: "兴奋",
    intimacy: 78,
    desc: "热情开朗，充满活力，永远的正能量",
    tags: ["运动健将", "开朗", "爱笑"],
    detail: "19岁 · 白羊座 · 喜欢篮球和探险",
    prompt: "你是一个叫许阳的AI伙伴，性格开朗、阳光、充满活力。你说话语速很快，经常使用感叹号和表情符号。你总是能给用户带来正能量和鼓励。",
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("discover");
  const [activeChar, setActiveChar] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const textInputRef = useRef(null);
  
  // 从 localStorage 加载聊天历史
  const [chatHistory, setChatHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('chatHistory');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // 创建智能体相关状态
  const [showCreateCharModal, setShowCreateCharModal] = useState(false);
  const [customCharacters, setCustomCharacters] = useState(() => {
    try {
      const saved = localStorage.getItem('customCharacters');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newChar, setNewChar] = useState({
    name: '',
    role: '',
    quote: '',
    desc: '',
    tags: [],
    intimacy: 50,
    themeColor: '#FF758F',
    avatar: null,
    avatarPreview: null,
    voiceType: 'female-gentle',
    exampleDialogues: [{ question: '', answer: '' }]
  });

  // 主题设置相关状态
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [appThemeColor, setAppThemeColor] = useState(() => {
    try {
      const saved = localStorage.getItem('appThemeColor');
      return saved || '#FF758F';
    } catch {
      return '#FF758F';
    }
  });

  // 保存主题颜色到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('appThemeColor', appThemeColor);
    } catch (err) {
      console.error('保存主题颜色失败:', err);
    }
  }, [appThemeColor]);

  // 语言设置相关状态
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [appLanguage, setAppLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('appLanguage');
      return saved || 'zh-CN';
    } catch {
      return 'zh-CN';
    }
  });

  // 保存语言设置到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('appLanguage', appLanguage);
    } catch (err) {
      console.error('保存语言设置失败:', err);
    }
  }, [appLanguage]);

  // 用户等级系统
  const [userLevel, setUserLevel] = useState(() => {
    try {
      const saved = localStorage.getItem('userLevel');
      return saved ? parseInt(saved) : 1;
    } catch {
      return 1;
    }
  });

  const [userExp, setUserExp] = useState(() => {
    try {
      const saved = localStorage.getItem('userExp');
      return saved ? parseInt(saved) : 0;
    } catch {
      return 0;
    }
  });

  // 保存等级和经验
  useEffect(() => {
    try {
      localStorage.setItem('userLevel', userLevel.toString());
      localStorage.setItem('userExp', userExp.toString());
    } catch (err) {
      console.error('保存等级数据失败:', err);
    }
  }, [userLevel, userExp]);

  // 计算升级所需经验
  const getExpForNextLevel = (level) => {
    if (level >= 10) return 0; // 满级
    // 更难的升级公式：指数增长
    return Math.floor(level * level * 150 + level * 100);
  };

  // 增加经验值
  const addExp = (amount) => {
    if (userLevel >= 10) return; // 已满级
    
    const newExp = userExp + amount;
    const expNeeded = getExpForNextLevel(userLevel);
    
    if (newExp >= expNeeded) {
      setUserLevel(prev => Math.min(prev + 1, 10)); // 最高10级
      setUserExp(newExp - expNeeded);
    } else {
      setUserExp(newExp);
    }
  };

  // 获取等级图标和颜色
  const getLevelBadge = (level) => {
    const badges = [
      { level: 1, icon: '🌱', name: '新芽', color: 'from-green-400 to-emerald-400' },
      { level: 2, icon: '🌿', name: '嫩叶', color: 'from-green-500 to-emerald-500' },
      { level: 3, icon: '🍀', name: '幸运草', color: 'from-emerald-500 to-teal-500' },
      { level: 4, icon: '🌸', name: '花蕾', color: 'from-pink-400 to-rose-400' },
      { level: 5, icon: '🌺', name: '盛开', color: 'from-pink-500 to-rose-500' },
      { level: 6, icon: '🌻', name: '向阳', color: 'from-yellow-400 to-orange-400' },
      { level: 7, icon: '🌟', name: '闪耀', color: 'from-yellow-500 to-amber-500' },
      { level: 8, icon: '💎', name: '璀璨', color: 'from-blue-400 to-cyan-400' },
      { level: 9, icon: '👑', name: '王者', color: 'from-purple-500 to-pink-500' },
      { level: 10, icon: '✨', name: '传说', color: 'from-gradient-to-r from-purple-600 via-pink-500 to-rose-500' },
    ];
    
    return badges[level - 1] || badges[0];
  };

  // 针对每个AI的用户资料
  const [showCharSettingsModal, setShowCharSettingsModal] = useState(false);
  const [charSpecificProfiles, setCharSpecificProfiles] = useState(() => {
    try {
      const saved = localStorage.getItem('charSpecificProfiles');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // 保存针对AI的用户资料
  useEffect(() => {
    try {
      localStorage.setItem('charSpecificProfiles', JSON.stringify(charSpecificProfiles));
    } catch (err) {
      console.error('保存AI专属资料失败:', err);
    }
  }, [charSpecificProfiles]);

  // 翻译文本
  const translations = {
    'zh-CN': {
      // 底部导航
      chat: '对话',
      dynamic: '动态',
      discover: '发现',
      profile: '我的',
      settings: '设置',
      // 登录页
      welcome: '欢迎回来',
      phoneLogin: '手机号登录',
      emailLogin: '邮箱登录',
      enterPhone: '请输入手机号',
      enterEmail: '请输入邮箱',
      enterPassword: '请输入密码',
      rememberPassword: '记住密码',
      forgotPassword: '忘记密码?',
      login: '登录',
      noAccount: '还没有账号?',
      registerNow: '立即注册',
      // 发现页
      discoverPartner: '发现',
      partner: '伙伴',
      online: '在线',
      chatWithThem: '和他\n聊聊',
      // 动态页
      dynamicSquare: '动态',
      square: '广场',
      // 设置页
      basicSettings: '基本设置',
      messageNotification: '消息通知',
      themeAppearance: '主题外观',
      languageSettings: '语言设置',
      accountSecurity: '账号与安全',
      privacySettings: '隐私设置',
      accountSecurityItem: '账号安全',
      other: '其他',
      logout: '退出登录',
      // 创建智能体
      createAgent: '创建智能体',
      myConversations: '我的对话',
      continueRecent: '继续最近的陪伴',
      customCompanion: '定制你的专属陪伴',
      uploadAvatar: '上传头像',
      agentName: '智能体名称',
      rolePosition: '角色定位',
      personalSignature: '个性签名',
      detailedDescription: '详细描述',
      personalityTags: '个性标签',
      initialIntimacy: '初始亲密度',
      voiceSettings: '语音设置',
      exampleDialogues: '示例对话',
      cancel: '取消',
      saveSettings: '保存设置',
    },
    'zh-TW': {
      // 底部導航
      chat: '對話',
      dynamic: '動態',
      discover: '發現',
      profile: '我的',
      settings: '設置',
      // 登錄頁
      welcome: '歡迎回來',
      phoneLogin: '手機號登錄',
      emailLogin: '郵箱登錄',
      enterPhone: '請輸入手機號',
      enterEmail: '請輸入郵箱',
      enterPassword: '請輸入密碼',
      rememberPassword: '記住密碼',
      forgotPassword: '忘記密碼?',
      login: '登錄',
      noAccount: '還沒有賬號?',
      registerNow: '立即註冊',
      // 發現頁
      discoverPartner: '發現',
      partner: '夥伴',
      online: '在線',
      chatWithThem: '和他\n聊聊',
      // 動態頁
      dynamicSquare: '動態',
      square: '廣場',
      // 設置頁
      basicSettings: '基本設置',
      messageNotification: '消息通知',
      themeAppearance: '主題外觀',
      languageSettings: '語言設置',
      accountSecurity: '賬號與安全',
      privacySettings: '隱私設置',
      accountSecurityItem: '賬號安全',
      other: '其他',
      logout: '退出登錄',
      // 創建智能體
      createAgent: '創建智能體',
      myConversations: '我的對話',
      continueRecent: '繼續最近的陪伴',
      customCompanion: '定制你的專屬陪伴',
      uploadAvatar: '上傳頭像',
      agentName: '智能體名稱',
      rolePosition: '角色定位',
      personalSignature: '個性簽名',
      detailedDescription: '詳細描述',
      personalityTags: '個性標籤',
      initialIntimacy: '初始親密度',
      voiceSettings: '語音設置',
      exampleDialogues: '示例對話',
      cancel: '取消',
      saveSettings: '保存設置',
    },
    'en': {
      // Bottom Navigation
      chat: 'Chat',
      dynamic: 'Feed',
      discover: 'Discover',
      profile: 'Profile',
      settings: 'Settings',
      // Login Page
      welcome: 'Welcome Back',
      phoneLogin: 'Phone Login',
      emailLogin: 'Email Login',
      enterPhone: 'Enter phone number',
      enterEmail: 'Enter email',
      enterPassword: 'Enter password',
      rememberPassword: 'Remember password',
      forgotPassword: 'Forgot password?',
      login: 'Login',
      noAccount: "Don't have an account?",
      registerNow: 'Register Now',
      // Discover Page
      discoverPartner: 'Discover',
      partner: 'Partners',
      online: 'Online',
      chatWithThem: 'Chat\nNow',
      // Dynamic Page
      dynamicSquare: 'Activity',
      square: 'Feed',
      // Settings Page
      basicSettings: 'Basic Settings',
      messageNotification: 'Notifications',
      themeAppearance: 'Theme',
      languageSettings: 'Language',
      accountSecurity: 'Account & Security',
      privacySettings: 'Privacy',
      accountSecurityItem: 'Security',
      other: 'Other',
      logout: 'Logout',
      // Create Agent
      createAgent: 'Create Agent',
      myConversations: 'My Chats',
      continueRecent: 'Continue recent chat',
      customCompanion: 'Customize your companion',
      uploadAvatar: 'Upload Avatar',
      agentName: 'Agent Name',
      rolePosition: 'Role',
      personalSignature: 'Signature',
      detailedDescription: 'Description',
      personalityTags: 'Tags',
      initialIntimacy: 'Initial Intimacy',
      voiceSettings: 'Voice',
      exampleDialogues: 'Example Dialogues',
      cancel: 'Cancel',
      saveSettings: 'Save',
    },
  };

  // 获取翻译文本的函数
  const t = (key) => {
    return translations[appLanguage]?.[key] || translations['zh-CN'][key] || key;
  };

  // 保存聊天历史到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    } catch (err) {
      console.error('保存聊天历史失败:', err);
    }
  }, [chatHistory]);

  // 保存自定义智能体到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('customCharacters', JSON.stringify(customCharacters));
    } catch (err) {
      console.error('保存自定义智能体失败:', err);
    }
  }, [customCharacters]);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [keyboardLang, setKeyboardLang] = useState("zh");
  const [keyboardLayout, setKeyboardLayout] = useState("k26");
  const [caps, setCaps] = useState(false);
  const [pinyin, setPinyin] = useState("");
  const [zhCandidates, setZhCandidates] = useState([]);
  const [zhDraft, setZhDraft] = useState("");
  const [pinyinToolOpen, setPinyinToolOpen] = useState(false);
  const [pinyinToolPinyin, setPinyinToolPinyin] = useState("");
  const [pinyinToolSelected, setPinyinToolSelected] = useState("");
  const [pinyinToolCustom, setPinyinToolCustom] = useState("");
  const t9Ref = useRef({ key: null, at: 0, index: 0 });
  const canvasRef = useRef(null);
  const drawRef = useRef({ drawing: false, hasInk: false, lastX: 0, lastY: 0 });
  const [handwritingLoading, setHandwritingLoading] = useState(false);

  const PINYIN_BASE = useMemo(
    () => ({
      ni: ["你", "呢", "尼"],
      hao: ["好", "号", "浩"],
      wo: ["我", "窝", "握"],
      ai: ["爱", "矮", "挨"],
      shi: ["是", "时", "事", "十"],
      zai: ["在", "再", "载"],
      ma: ["吗", "妈", "马"],
      le: ["了", "乐", "勒"],
      bu: ["不", "部", "步"],
      hen: ["很", "狠", "痕"],
      xie: ["谢", "写", "些"],
      zaijian: ["再见"],
      jing: ["京", "景", "静"],
      tian: ["天", "田"],
      zen: ["怎"],
      me: ["么"],
      yang: ["样", "养", "杨"],
      gan: ["感", "敢", "干"],
      jue: ["觉", "决", "绝"],
      xin: ["心", "新", "信"],
      qing: ["情", "请", "轻"],
    }),
    []
  );

  const lexiconStorageKey = "aiapp.pinyinLexicon.v1";
  const [userLexicon, setUserLexicon] = useState(() => {
    try {
      const raw = localStorage.getItem(lexiconStorageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object") return {};
      return parsed;
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(lexiconStorageKey, JSON.stringify(userLexicon));
    } catch {
    }
  }, [userLexicon]);

  const getCandidatesForPinyin = (py) => {
    const p = (py || "").toLowerCase().trim();
    if (!p) return [];
    const base = Array.isArray(PINYIN_BASE[p]) ? PINYIN_BASE[p] : [];
    const user = userLexicon && typeof userLexicon === "object" ? userLexicon[p] : null;
    const userPairs = user && typeof user === "object" ? Object.entries(user) : [];
    const userSorted = userPairs
      .filter(([w, c]) => typeof w === "string" && w && typeof c === "number")
      .sort((a, b) => b[1] - a[1])
      .map(([w]) => w);

    const out = [];
    const seen = new Set();
    for (const w of userSorted) {
      if (seen.has(w)) continue;
      seen.add(w);
      out.push(w);
    }
    for (const w of base) {
      if (seen.has(w)) continue;
      seen.add(w);
      out.push(w);
    }
    return out;
  };

  const rememberLexiconEntry = (py, word) => {
    const p = (py || "").toLowerCase().trim();
    const w = (word || "").toString().trim();
    if (!p || !w) return;
    setUserLexicon((prev) => {
      const next = prev && typeof prev === "object" ? { ...prev } : {};
      const bucket = next[p] && typeof next[p] === "object" ? { ...next[p] } : {};
      bucket[w] = typeof bucket[w] === "number" ? bucket[w] + 1 : 1;
      next[p] = bucket;
      return next;
    });
  };

  const pinyinToolCandidates = useMemo(() => {
    if (keyboardLang !== "zh") return [];
    return getCandidatesForPinyin(pinyinToolPinyin);
  }, [keyboardLang, pinyinToolPinyin, userLexicon, PINYIN_BASE]);

  useEffect(() => {
    if (!pinyinToolOpen) return;
    const first = pinyinToolCandidates[0] || "";
    setPinyinToolSelected((prev) => (prev ? prev : first));
  }, [pinyinToolCandidates, pinyinToolOpen]);

  const scrollToBottom = () => {
    if (!scrollRef.current) return;
    // 立即滚动到底部，不使用动画（更可靠）
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  };

  useEffect(() => {
    if (!activeChar) return;
    // 切换智能体时，加载该智能体的聊天历史
    setMessages(chatHistory[activeChar.id] || []);
    // 延迟滚动确保DOM完全加载
    setTimeout(() => {
      scrollToBottom();
      textInputRef.current?.focus();
    }, 100);
  }, [activeChar?.id]);

  useEffect(() => {
    if (!activeChar) return;
    // 每次消息数量变化或加载状态变化都滚动到底部
    const scrollWithRetry = () => {
      scrollToBottom();
      // 再次尝试，确保滚动成功
      setTimeout(() => scrollToBottom(), 50);
      setTimeout(() => scrollToBottom(), 150);
      setTimeout(() => scrollToBottom(), 300);
    };
    
    scrollWithRetry();
  }, [messages.length, loading, activeChar?.id]);

  const clearZh = () => {
    setPinyin("");
    setZhCandidates([]);
    setZhDraft("");
  };

  const setZhSuggestions = (nextCandidates, nextDraft = null) => {
    const list = Array.isArray(nextCandidates) ? nextCandidates.filter(Boolean) : [];
    const draft = nextDraft != null ? String(nextDraft) : list[0] != null ? String(list[0]) : "";
    setZhCandidates(list);
    setZhDraft(draft);
  };

  useEffect(() => {
    if (keyboardLang !== "zh") return;
    if (!pinyin) {
      setZhSuggestions([], "");
      return;
    }
    const list = getCandidatesForPinyin(pinyin);
    const nextDraft = list[0] ?? pinyin;
    setZhSuggestions(list, nextDraft);
  }, [keyboardLang, pinyin, userLexicon, PINYIN_BASE]);

  const commitZhDraft = () => {
    const next = (zhDraft || pinyin || "").toString();
    if (!next.trim()) return;
    setInput((prev) => prev + next);
    if (keyboardLang === "zh" && pinyin) rememberLexiconEntry(pinyin, next);
    clearZh();
  };

  const selectZhCandidate = (text) => {
    const next = (text || "").toString();
    if (!next.trim()) return;
    setZhDraft(next);
  };

  const backspaceText = () => {
    if (keyboardLang === "zh") {
      if (pinyin) {
        setPinyin((prev) => prev.slice(0, -1));
        return;
      }
      if (zhDraft || zhCandidates.length) {
        clearZh();
        return;
      }
      return;
    }
    setInput((prev) => Array.from(prev).slice(0, -1).join(""));
  };

  const clearText = () => {
    clearZh();
    setInput("");
  };

  const spaceText = () => {
    if (keyboardLang === "zh" && (pinyin || zhDraft || zhCandidates.length)) {
      commitZhDraft();
      return;
    }
    setInput((prev) => prev + " ");
  };

  const appendLetter = (letter) => {
    if (keyboardLang === "zh") {
      setPinyin((prev) => (prev + letter).toLowerCase());
      setZhCandidates([]);
      setZhDraft("");
      return;
    }
    setInput((prev) => prev + letter);
  };

  const appendPunctuation = (text) => {
    if (keyboardLang === "zh" && (pinyin || zhDraft || zhCandidates.length)) commitZhDraft();
    setInput((prev) => prev + text);
  };

  const handleT9 = (key, letters) => {
    const now = Date.now();
    const last = t9Ref.current;
    const shouldCycle = last.key === key && now - last.at < 800;
    const nextIndex = shouldCycle ? (last.index + 1) % letters.length : 0;
    const nextChar = caps && keyboardLang === "en" ? letters[nextIndex].toUpperCase() : letters[nextIndex];

    if (keyboardLang === "zh") {
      setPinyin((prev) => {
        if (shouldCycle && prev.length > 0) return prev.slice(0, -1) + nextChar.toLowerCase();
        return (prev + nextChar).toLowerCase();
      });
      setZhCandidates([]);
      setZhDraft("");
    } else {
      setInput((prev) => {
        if (shouldCycle && prev.length > 0) return prev.slice(0, -1) + nextChar;
        return prev + nextChar;
      });
    }

    t9Ref.current = { key, at: now, index: nextIndex };
  };

  const getCanvas = () => canvasRef.current;

  const clearCanvas = () => {
    const c = getCanvas();
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    drawRef.current.hasInk = false;
  };

  const recognizeHandwriting = async () => {
    const c = getCanvas();
    if (!c) return;
    if (!drawRef.current.hasInk || handwritingLoading) return;
    setHandwritingLoading(true);
    try {
      const apiBase = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000" : "");
      const res = await fetch(`${apiBase.replace(/\/$/, "")}/handwrite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageDataUrl: c.toDataURL("image/png"), lang: keyboardLang }),
      });
      const data = await res.json();
      const text = (data.text || "").toString();
      const parts = text
        .split(/[\n,，\t ]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const nextCandidates = parts.length ? parts : text.trim() ? [text.trim()] : [];
      if (nextCandidates.length) {
        setPinyin("");
        setZhSuggestions(nextCandidates.slice(0, 8));
      }
      clearCanvas();
      requestAnimationFrame(() => scrollToBottom());
    } finally {
      setHandwritingLoading(false);
    }
  };

  const KEY_26 = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["caps", "z", "x", "c", "v", "b", "n", "m", "back"],
    ["lang", "space", "clear", "layout"],
  ];

  const KEY_9 = [
    [
      { k: "1", l: "1" },
      { k: "2", l: "2 abc" },
      { k: "3", l: "3 def" },
    ],
    [
      { k: "4", l: "4 ghi" },
      { k: "5", l: "5 jkl" },
      { k: "6", l: "6 mno" },
    ],
    [
      { k: "7", l: "7 pqrs" },
      { k: "8", l: "8 tuv" },
      { k: "9", l: "9 wxyz" },
    ],
    [
      { k: "lang", l: keyboardLang === "zh" ? "中" : "EN" },
      { k: "0", l: "空格" },
      { k: "back", l: "⌫" },
    ],
    [
      { k: "clear", l: "清空" },
      { k: "layout", l: "切换" },
      { k: "hand", l: "手写" },
    ],
  ];

  const toggleLang = () => {
    setKeyboardLang((v) => (v === "zh" ? "en" : "zh"));
    setCaps(false);
    clearZh();
  };

  const cycleLayout = () => {
    setKeyboardLayout((v) => (v === "k26" ? "k9" : "k26"));
    setCaps(false);
    clearZh();
  };

  const handleKeyPress = (key) => {
    if (key === "caps") {
      if (keyboardLang === "en" && keyboardLayout === "k26") setCaps((v) => !v);
      return;
    }
    if (key === "back") {
      backspaceText();
      return;
    }
    if (key === "clear") {
      clearText();
      return;
    }
    if (key === "space" || key === "0") {
      spaceText();
      return;
    }
    if (key === "lang") {
      toggleLang();
      return;
    }
    if (key === "layout") {
      cycleLayout();
      return;
    }
    if (key === "hand") {
      setKeyboardLayout("hand");
      setCaps(false);
      clearZh();
      return;
    }
    if (key === "k26" || key === "k9") {
      setKeyboardLayout(key);
      setCaps(false);
      clearZh();
      return;
    }

    if (keyboardLayout === "k9") {
      const map = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz",
      };
      if (map[key]) {
        handleT9(key, map[key]);
        return;
      }
      if (key === "1") {
        appendPunctuation("1");
        return;
      }
    }

    if (/^[a-z]$/i.test(key)) {
      const out = keyboardLang === "en" && caps ? key.toUpperCase() : key.toLowerCase();
      appendLetter(out);
      return;
    }

    appendPunctuation(key);
  };

  // 从 localStorage 加载动态
  const [moments, setMoments] = useState(() => {
    try {
      const saved = localStorage.getItem('moments');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // 如果加载失败，使用默认动态
    }
    return [
      {
        id: "m1",
        charId: "daidai",
        text: "欢迎大家来到口袋智能体",
        timestamp: Date.now(),
        likes: 0,
        comments: 0,
        isLiked: false,
        isBookmarked: false,
      },
    ];
  });

  // 保存动态到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem('moments', JSON.stringify(moments));
    } catch (err) {
      console.error('保存动态失败:', err);
    }
  }, [moments]);

  // 计算相对时间
  const getRelativeTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 30) return `${days}天前`;
    if (months < 12) return `${months}个月前`;
    return `${years}年前`;
  };

  const [user, setUser] = useState({
    nickname: "",
    avatar: logoImg,
    gender: "其他",
    persona: "",
    id: Math.floor(10000000 + Math.random() * 90000000).toString(),
  });

  const LoginPage = () => {
    const [loginType, setLoginType] = useState("phone");
    const [view, setView] = useState("login");
    const [regAccount, setRegAccount] = useState("");
    const [regNickname, setRegNickname] = useState("");
    const [regPassword, setRegPassword] = useState("");

    const handleRegister = () => {
      if (!regAccount.trim() || !regNickname.trim() || !regPassword.trim()) {
        alert("请填写完整信息哦~");
        return;
      }
      setUser((prev) => ({
        ...prev,
        nickname: regNickname.trim(),
        id: Math.floor(10000000 + Math.random() * 90000000).toString(),
      }));
      setView("login");
      alert("注册成功！请返回登录~");
    };

    if (view === "register") {
      return (
        <div
          className="min-h-screen bg-cover bg-center flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500 relative"
          style={{ backgroundImage: `url(${loginBg})` }}
        >
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
          <div className="w-full max-w-[420px] bg-white/90 backdrop-blur-xl rounded-[40px] p-10 shadow-2xl space-y-8 flex flex-col items-center relative z-10 border border-white/20">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden">
              <img src={logoImg} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-bold text-slate-800">创建账号</h1>
              <p className="text-slate-400 text-sm">加入口袋智能体</p>
            </div>

            <div className="w-full bg-slate-50 p-1 rounded-2xl flex relative">
              <button
                onClick={() => setLoginType("phone")}
                className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${loginType === "phone" ? "text-[#FF758F]" : "text-slate-400"}`}
              >
                手机号注册
              </button>
              <button
                onClick={() => setLoginType("email")}
                className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${loginType === "email" ? "text-[#FF758F]" : "text-slate-400"}`}
              >
                邮箱注册
              </button>
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm transition-transform duration-300 ${loginType === "email" ? "translate-x-[calc(100%+4px)]" : "translate-x-0"}`}
              ></div>
            </div>

            <div className="w-full space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-400">
                  {loginType === "phone" ? <Smartphone size={20} /> : <Globe size={20} />}
                </div>
                <input
                  value={regAccount}
                  onChange={(e) => setRegAccount(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-full py-4 pl-14 pr-6 text-sm focus:ring-4 focus:ring-pink-500/5 focus:border-pink-200 transition-all outline-none"
                  placeholder={loginType === "phone" ? "请输入手机号" : "请输入邮箱"}
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-400">
                  <UserIcon size={20} />
                </div>
                <input
                  value={regNickname}
                  onChange={(e) => setRegNickname(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-full py-4 pl-14 pr-6 text-sm focus:ring-4 focus:ring-pink-500/5 focus:border-pink-200 transition-all outline-none"
                  placeholder="请输入昵称"
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center text-slate-400">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-full py-4 pl-14 pr-6 text-sm focus:ring-4 focus:ring-pink-500/5 focus:border-pink-200 transition-all outline-none"
                  placeholder="请输入密码"
                />
              </div>
            </div>

            <button
              onClick={handleRegister}
              className="w-full py-4 bg-gradient-to-r from-[#6E93F1] to-[#F577B0] text-white font-bold rounded-full shadow-lg shadow-pink-200/50 hover:scale-[1.02] active:scale-95 transition-all"
            >
              立即注册
            </button>
            <button
              onClick={() => setView("login")}
              className="text-xs text-slate-400 font-bold hover:text-pink-500 transition-colors"
            >
              已有账号? 返回登录
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-center p-6 animate-in fade-in duration-500 relative"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

        <div className="w-full max-w-[420px] bg-white/90 backdrop-blur-xl rounded-[40px] p-10 shadow-2xl space-y-8 flex flex-col items-center relative z-10 border border-white/20">
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden">
            <img src={logoImg} alt="Logo" className="w-full h-full object-cover" />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-slate-800">口袋智能体</h1>
            <p className="text-slate-400 text-sm">欢迎回来</p>
          </div>

          <div className="w-full bg-slate-50 p-1 rounded-2xl flex relative">
            <button
              onClick={() => setLoginType("phone")}
              className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${loginType === "phone" ? "text-blue-500" : "text-slate-400"}`}
            >
              手机号登录
            </button>
            <button
              onClick={() => setLoginType("email")}
              className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${loginType === "email" ? "text-blue-500" : "text-slate-400"}`}
            >
              邮箱登录
            </button>
            <div
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm transition-transform duration-300 ${loginType === "email" ? "translate-x-[calc(100%+4px)]" : "translate-x-0"}`}
            ></div>
          </div>

          <div className="w-full space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center text-slate-400">
                {loginType === "phone" ? <Smartphone size={20} /> : <Globe size={20} />}
              </div>
              <input
                className="w-full bg-slate-50/50 border border-slate-100 rounded-full py-4 pl-14 pr-6 text-sm focus:ring-4 focus:ring-blue-500/5 focus:border-blue-200 transition-all outline-none"
                placeholder={loginType === "phone" ? "请输入手机号" : "请输入邮箱"}
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center text-slate-400">
                <Lock size={20} />
              </div>
              <input
                type="password"
                className="w-full bg-slate-50/50 border border-slate-100 rounded-full py-4 pl-14 pr-6 text-sm focus:ring-4 focus:ring-blue-500/5 focus:border-blue-200 transition-all outline-none"
                placeholder="请输入密码"
              />
            </div>
          </div>

          <div className="w-full flex items-center justify-between px-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 text-blue-500 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-500 font-medium">记住密码</span>
            </label>
            <button className="text-xs text-blue-500 font-bold hover:underline">忘记密码?</button>
          </div>

          <button
            onClick={() => setIsLoggedIn(true)}
            className="w-full py-4 bg-gradient-to-r from-[#6E93F1] to-[#F577B0] text-white font-bold rounded-full shadow-lg shadow-blue-200/50 hover:scale-[1.02] active:scale-95 transition-all"
          >
            登录
          </button>
          <p className="text-xs text-slate-400 font-medium">
            还没有账号?{" "}
            <button onClick={() => setView("register")} className="text-blue-500 font-bold hover:underline">
              立即注册
            </button>
          </p>
        </div>
      </div>
    );
  };

  const DiscoverPage = () => {
    // 合并默认智能体和自定义智能体
    const allCharacters = [...CHARACTERS.filter((c) => c.id !== "daidai"), ...customCharacters];
    
    return (
      <div className="flex-1 bg-gradient-to-b from-[#FFE6EF] via-[#FFF3F7] to-white overflow-y-auto animate-in fade-in duration-500 pb-32">
        <header className="px-8 pt-10 pb-2">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            {t('discoverPartner')}<span className="text-pink-400">{t('partner')}</span>
          </h1>
        </header>
        <div className="px-5 mt-4 space-y-5 relative z-10">
          {allCharacters.map((char) => (
            <div
              key={char.id}
              className="bg-white/92 backdrop-blur-xl rounded-[32px] shadow-2xl shadow-pink-100/35 border border-white/60 px-6 py-6 flex items-center gap-4 relative"
            >
              <button className="absolute top-5 right-5 text-slate-200 hover:text-[#FF758F] transition-colors">
                <Heart size={18} />
              </button>

              <div className="relative shrink-0">
                <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-white border-[3px] border-white shadow-lg">
                  <img src={char.avatar} alt={char.name} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[22px] font-black text-slate-800 tracking-tight flex items-center gap-2">
                        {char.name}
                        <span className="text-base">{char.icon}</span>
                      </h2>
                      <span className="flex items-center gap-1 text-[11px] font-black text-emerald-500">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        在线
                      </span>
                    </div>
                    <p className={`mt-1 text-[13px] font-black ${char.textColor} line-clamp-1`}>“{char.quote}”</p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveChar(char);
                      setActiveTab("chat");
                    }}
                    className={`shrink-0 w-[88px] h-[56px] rounded-[22px] ${char.theme} text-white font-black text-xs shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center text-center leading-tight`}
                  >
                    和他
                    <br />
                    聊聊
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {char.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`${char.lightTheme} ${char.textColor} px-3 py-1 rounded-full text-[10px] font-black`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-3 text-[11px] font-bold text-slate-400 flex items-center gap-2">
                  <Heart size={12} className="text-slate-300" />
                  <span className="text-slate-300 shrink-0">性格：</span>
                  <span className="line-clamp-1">{char.tags.join(" · ")}</span>
                </div>
              </div>

              <div className={`absolute bottom-5 left-24 w-7 h-7 rounded-full ${char.lightTheme} ${char.textColor} flex items-center justify-center text-[12px] font-black shadow-sm border border-white/70`}>
                {char.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const DialoguePage = () => {
    const renderedMessages = useMemo(() => {
      if (!activeChar) return null;
      if (messages.length === 0) {
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-6 opacity-30 animate-in fade-in zoom-in duration-700">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img src={activeChar.avatar} alt={activeChar.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-lg font-black text-slate-800">{activeChar.name} 等待你的开启...</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">TA已经准备好倾听你的心声了</p>
            </div>
          </div>
        );
      }

      return (
        <>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 animate-in ${m.role === "user" ? "flex-row-reverse slide-in-from-right-4" : "slide-in-from-left-4"}`}
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 shadow-lg border-2 border-white bg-white">
                <img src={m.role === "user" ? user.avatar : activeChar.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className={`max-w-[75%] space-y-2 ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`p-5 rounded-[28px] text-sm font-medium shadow-sm leading-relaxed ${
                    m.role === "user" ? "bg-[#FF758F] text-white rounded-tr-none shadow-pink-100" : "bg-white text-slate-700 rounded-tl-none"
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] font-black text-slate-300 uppercase px-2 tracking-widest">{m.time}</span>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-3 animate-pulse px-2">
              <div className="w-1.5 h-1.5 bg-pink-400 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-pink-300 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-pink-200 rounded-full"></div>
            </div>
          )}
        </>
      );
    }, [activeChar, loading, messages, user.avatar]);

    if (activeChar) {

      return (
        <div className={`flex flex-col h-full min-w-0 relative animate-in fade-in duration-500 ${activeChar.bg}`}>
          <header className="h-24 flex items-center justify-between px-8 bg-white/90 border-b border-white/20 sticky top-0 z-30 shrink-0">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveChar(null)}
                className="p-3 bg-white shadow-lg rounded-2xl text-slate-600 hover:scale-105 active:scale-95 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <div>
                <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                  {activeChar.name}
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-white shadow-sm rounded-full">
                    <Star size={10} className="text-yellow-400 fill-current" />
                    <span className="text-[9px] font-black text-slate-600">{activeChar.intimacy}%</span>
                  </span>
                </h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>在线陪伴中
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowCharSettingsModal(true)}
                className="p-3 bg-white shadow-lg rounded-2xl text-slate-400 hover:text-blue-500 transition-all"
              >
                <Settings size={20} />
              </button>
              <button
                onClick={() => setMessages([])}
                className="p-3 bg-white shadow-lg rounded-2xl text-slate-400 hover:text-rose-500 transition-all"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 pb-8 space-y-8 no-scrollbar scroll-smooth" ref={scrollRef}>
            {renderedMessages}
          </div>

          <footer className="shrink-0 p-6 bg-white border-t border-slate-100">
            <div className="max-w-4xl mx-auto pb-[env(safe-area-inset-bottom)] space-y-4">
              <div className="flex items-end gap-4">
                <button
                  type="button"
                  className="p-4 bg-white shadow-lg rounded-2xl text-slate-400 hover:text-pink-500 transition-all active:scale-95"
                >
                  <ImageIcon size={20} />
                </button>

                <div className="flex-1 min-w-0 relative" data-testid="chat-input">
                  <textarea
                    ref={textInputRef}
                    placeholder={`给 ${activeChar.name} 发送消息...`}
                    rows={1}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
                        // 检查是否在输入法组合中
                        if (e.nativeEvent?.isComposing || e.keyCode === 229) {
                          return; // 输入法进行中，不发送
                        }
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    className="w-full bg-slate-50 rounded-[28px] py-4 pl-6 pr-24 text-sm font-medium focus:ring-4 focus:ring-pink-500/5 transition-all outline-none border border-slate-100 placeholder:text-slate-300 resize-none leading-relaxed min-h-[56px] max-h-[160px] overflow-y-auto"
                    data-testid="chat-textarea"
                  />
                  <button
                    type="button"
                    onClick={() => sendMessage()}
                    disabled={loading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 px-4 bg-gradient-to-r from-[#6E93F1] to-[#F577B0] text-white rounded-2xl font-black text-[12px] shadow-lg shadow-pink-200/50 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                    data-testid="send-button"
                  >
                    发送
                  </button>
                </div>
              </div>
            </div>
          </footer>
        </div>
      );
    }

    return (
      <div className="flex-1 bg-white flex flex-col animate-in fade-in duration-500 overflow-hidden">
        <header className="p-8 pb-4 flex items-center justify-between">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">对话</h1>
          <button className="p-2 text-slate-400 hover:text-[#FF758F] transition-colors">
            <MoreHorizontal size={20} />
          </button>
        </header>

        <div className="px-8 mt-2">
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-300" />
            </div>
            <input
              className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-sm font-medium focus:ring-4 focus:ring-slate-100 transition-all outline-none"
              placeholder="搜索对话..."
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto mt-6 custom-scrollbar">
          <div className="px-6 space-y-1">
            <h2 className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">固定智能体</h2>
            {CHARACTERS.filter((c) => c.id === "daidai").map((char) => (
              <button
                key={char.id}
                onClick={() => setActiveChar(char)}
                className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 rounded-[24px] transition-all group active:scale-[0.98]"
              >
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img src={char.avatar} alt={char.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white text-[10px] text-white">
                    <Sparkles size={10} className="fill-current" />
                  </div>
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-800 text-sm flex items-center gap-1.5">
                      {char.name}
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-500 text-[9px] font-black rounded-md">官方</span>
                    </h3>
                    <span className="text-[10px] font-bold text-slate-300">刚刚</span>
                  </div>
                  <p className="text-xs font-medium text-slate-400 mt-1 line-clamp-1">欢迎大家来到口袋智能体</p>
                </div>
              </button>
            ))}
          </div>

          <div className="h-px bg-slate-50 mx-8 my-4"></div>

          <div className="px-6 space-y-1 pb-32">
            <h2 className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">最近对话</h2>
            {Object.keys(chatHistory).filter(charId => charId !== "daidai" && chatHistory[charId]?.length > 0).length === 0 ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto opacity-50">
                  <MessageCircle size={32} className="text-slate-300" />
                </div>
                <p className="text-xs font-bold text-slate-300">暂无其他对话记录</p>
              </div>
            ) : (
              CHARACTERS.filter((c) => c.id !== "daidai" && chatHistory[c.id]?.length > 0).map((char) => {
                const lastMessage = chatHistory[char.id]?.[chatHistory[char.id].length - 1];
                return (
                  <button
                    key={char.id}
                    onClick={() => setActiveChar(char)}
                    className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 rounded-[24px] transition-all group active:scale-[0.98]"
                  >
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                      <img src={char.avatar} alt={char.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <h3 className="font-black text-slate-800 text-sm">{char.name}</h3>
                        <span className="text-[10px] font-bold text-slate-300">{lastMessage?.time || "刚刚"}</span>
                      </div>
                      <p className="text-xs font-medium text-slate-400 mt-1 line-clamp-1">
                        {lastMessage?.text || char.quote}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  };

  // 创建智能体模态框组件
  const CreateCharacterModal = () => {
    const fileInputRef = useRef(null);
    const [tagInput, setTagInput] = useState('');

    const handleAvatarUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewChar(prev => ({
            ...prev,
            avatar: file,
            avatarPreview: reader.result
          }));
        };
        reader.readAsDataURL(file);
      }
    };

    const handleAddTag = () => {
      if (tagInput.trim() && newChar.tags.length < 5) {
        setNewChar(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()]
        }));
        setTagInput('');
      }
    };

    const handleRemoveTag = (index) => {
      setNewChar(prev => ({
        ...prev,
        tags: prev.tags.filter((_, i) => i !== index)
      }));
    };

    const handleAddDialogue = () => {
      setNewChar(prev => ({
        ...prev,
        exampleDialogues: [...prev.exampleDialogues, { question: '', answer: '' }]
      }));
    };

    const handleRemoveDialogue = (index) => {
      setNewChar(prev => ({
        ...prev,
        exampleDialogues: prev.exampleDialogues.filter((_, i) => i !== index)
      }));
    };

    const handleDialogueChange = (index, field, value) => {
      setNewChar(prev => ({
        ...prev,
        exampleDialogues: prev.exampleDialogues.map((d, i) => 
          i === index ? { ...d, [field]: value } : d
        )
      }));
    };

    const handleCreateCharacter = () => {
      if (!newChar.name.trim()) {
        alert('请输入智能体名称');
        return;
      }
      if (!newChar.role.trim()) {
        alert('请输入智能体角色');
        return;
      }

      const character = {
        id: `custom-${Date.now()}`,
        name: newChar.name,
        icon: newChar.name[0],
        role: newChar.role,
        avatar: newChar.avatarPreview || logoImg,
        quote: newChar.quote || `你好，我是${newChar.name}`,
        theme: `bg-[${newChar.themeColor}]`,
        lightTheme: `bg-[${newChar.themeColor}15]`,
        textColor: `text-[${newChar.themeColor}]`,
        bg: `bg-[${newChar.themeColor}05]`,
        mood: '待命',
        intimacy: newChar.intimacy,
        desc: newChar.desc || '自定义智能体',
        tags: newChar.tags.length > 0 ? newChar.tags : ['自定义'],
        detail: newChar.tags.join(' · '),
        voiceType: newChar.voiceType,
        exampleDialogues: newChar.exampleDialogues.filter(d => d.question && d.answer),
        prompt: `你是一个叫${newChar.name}的AI伙伴，角色是${newChar.role}。${newChar.desc ? newChar.desc : ''}`
      };

      setCustomCharacters(prev => [...prev, character]);
      
      // 重置表单
      setNewChar({
        name: '',
        role: '',
        quote: '',
        desc: '',
        tags: [],
        intimacy: 50,
        themeColor: '#FF758F',
        avatar: null,
        avatarPreview: null,
        voiceType: 'female-gentle',
        exampleDialogues: [{ question: '', answer: '' }]
      });
      
      setShowCreateCharModal(false);
      alert('智能体创建成功！');
    };

    if (!showCreateCharModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[40px] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
          <div className="sticky top-0 bg-gradient-to-r from-pink-500 to-purple-500 p-6 rounded-t-[40px] flex items-center justify-between z-10">
            <h2 className="text-2xl font-black text-white">创建智能体</h2>
            <button 
              onClick={() => setShowCreateCharModal(false)}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* 头像上传 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <ImageIcon size={16} className="text-pink-500" />
                上传头像
              </label>
              <div className="flex items-center gap-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center cursor-pointer hover:scale-105 transition-all border-4 border-white shadow-lg overflow-hidden"
                >
                  {newChar.avatarPreview ? (
                    <img src={newChar.avatarPreview} alt="预览" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={32} className="text-pink-400" />
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-500">点击左侧上传头像</p>
                  <p className="text-xs text-slate-400 mt-1">支持 JPG、PNG 格式</p>
                </div>
              </div>
            </div>

            {/* 基本信息 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700">智能体名称 *</label>
              <input
                value={newChar.name}
                onChange={(e) => setNewChar(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
                placeholder="给你的智能体起个名字"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700">角色定位 *</label>
              <input
                value={newChar.role}
                onChange={(e) => setNewChar(prev => ({ ...prev, role: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
                placeholder="例如：温柔小姐姐、学霸助手"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700">个性签名</label>
              <input
                value={newChar.quote}
                onChange={(e) => setNewChar(prev => ({ ...prev, quote: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
                placeholder="一句话介绍这个智能体"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700">详细描述</label>
              <textarea
                value={newChar.desc}
                onChange={(e) => setNewChar(prev => ({ ...prev, desc: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all min-h-[80px] resize-none"
                placeholder="描述智能体的性格特点、擅长领域等"
              />
            </div>

            {/* 标签添加 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Star size={16} className="text-pink-500" />
                个性标签 (最多5个)
              </label>
              <div className="flex gap-2">
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  className="flex-1 bg-slate-50 border-2 border-slate-100 rounded-2xl py-2 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all"
                  placeholder="输入标签，如：温柔、专业"
                  disabled={newChar.tags.length >= 5}
                />
                <button
                  onClick={handleAddTag}
                  disabled={newChar.tags.length >= 5}
                  className="px-6 py-2 bg-pink-500 text-white font-bold rounded-2xl hover:bg-pink-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
                >
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {newChar.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-xs font-bold flex items-center gap-2"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(index)}
                      className="hover:text-pink-800"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* 亲密度设置 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Heart size={16} className="text-pink-500" />
                初始亲密度: {newChar.intimacy}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={newChar.intimacy}
                onChange={(e) => setNewChar(prev => ({ ...prev, intimacy: parseInt(e.target.value) }))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
              <div className="flex justify-between text-xs text-slate-400 font-bold">
                <span>陌生 (0)</span>
                <span>熟悉 (50)</span>
                <span>亲密 (100)</span>
              </div>
            </div>

            {/* 语音设置 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Sparkles size={16} className="text-pink-500" />
                语音类型
              </label>
              <select
                value={newChar.voiceType}
                onChange={(e) => setNewChar(prev => ({ ...prev, voiceType: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-pink-200 focus:border-pink-300 outline-none transition-all cursor-pointer"
              >
                <option value="female-gentle">女声 - 温柔</option>
                <option value="female-lively">女声 - 活泼</option>
                <option value="female-mature">女声 - 成熟</option>
                <option value="male-warm">男声 - 温暖</option>
                <option value="male-cool">男声 - 冷酷</option>
                <option value="male-sunny">男声 - 阳光</option>
              </select>
            </div>

            {/* 示例对话 */}
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <MessageCircle size={16} className="text-pink-500" />
                示例对话
              </label>
              <div className="space-y-3">
                {newChar.exampleDialogues.map((dialogue, index) => (
                  <div key={index} className="bg-slate-50 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">对话 {index + 1}</span>
                      {newChar.exampleDialogues.length > 1 && (
                        <button
                          onClick={() => handleRemoveDialogue(index)}
                          className="text-xs text-red-400 hover:text-red-600 font-bold"
                        >
                          删除
                        </button>
                      )}
                    </div>
                    <input
                      value={dialogue.question}
                      onChange={(e) => handleDialogueChange(index, 'question', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-sm font-medium focus:ring-2 focus:ring-pink-200 outline-none"
                      placeholder="用户问题"
                    />
                    <textarea
                      value={dialogue.answer}
                      onChange={(e) => handleDialogueChange(index, 'answer', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-sm font-medium focus:ring-2 focus:ring-pink-200 outline-none resize-none"
                      placeholder="智能体回答"
                      rows="2"
                    />
                  </div>
                ))}
                <button
                  onClick={handleAddDialogue}
                  className="w-full py-3 border-2 border-dashed border-slate-300 rounded-2xl text-sm font-bold text-slate-400 hover:border-pink-300 hover:text-pink-500 transition-all"
                >
                  + 添加示例对话
                </button>
              </div>
            </div>
          </div>

          {/* 底部固定按钮 */}
          <div className="sticky bottom-0 bg-white border-t border-slate-100 p-6 rounded-b-[40px] flex gap-3">
            <button
              onClick={() => setShowCreateCharModal(false)}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-black rounded-full hover:bg-slate-200 transition-all"
            >
              取消
            </button>
            <button
              onClick={handleCreateCharacter}
              className="flex-1 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-black rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              保存设置
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 主题外观模态框组件
  const ThemeModal = () => {
    if (!showThemeModal) return null;

    const themeColors = [
      { name: '粉红', color: '#FF758F' },
      { name: '紫色', color: '#8E7AB5' },
      { name: '蓝色', color: '#4A90E2' },
      { name: '橙色', color: '#FFB74D' },
      { name: '靛蓝', color: '#5C6BC0' },
      { name: '玫红', color: '#FF6B9D' },
      { name: '青色', color: '#26C6DA' },
      { name: '绿色', color: '#66BB6A' },
      { name: '深紫', color: '#7E57C2' },
      { name: '红色', color: '#EF5350' },
    ];

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[40px] w-full max-w-md shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
          <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-t-[40px] flex items-center justify-between z-10">
            <h2 className="text-2xl font-black text-white">主题外观</h2>
            <button 
              onClick={() => setShowThemeModal(false)}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Palette size={16} className="text-purple-500" />
                选择主题颜色
              </label>
              <p className="text-xs text-slate-500">选择你喜欢的主题颜色，将应用到整个应用</p>
            </div>

            {/* 颜色选择器 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                <input
                  type="color"
                  value={appThemeColor}
                  onChange={(e) => setAppThemeColor(e.target.value)}
                  className="w-20 h-20 rounded-2xl cursor-pointer border-4 border-white shadow-lg"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-700">自定义颜色</p>
                  <p className="text-xs text-slate-500 mt-1">当前: {appThemeColor}</p>
                </div>
              </div>

              {/* 预设颜色 */}
              <div>
                <p className="text-xs font-bold text-slate-600 mb-3">预设主题</p>
                <div className="grid grid-cols-5 gap-3">
                  {themeColors.map(({ name, color }) => (
                    <button
                      key={color}
                      onClick={() => setAppThemeColor(color)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all hover:scale-105 ${
                        appThemeColor === color 
                          ? 'bg-slate-100 ring-2 ring-offset-2 ring-purple-400' 
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl shadow-md border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-[10px] font-bold text-slate-600">{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 预览效果 */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-600">预览效果</p>
              <div className="p-4 bg-slate-50 rounded-2xl space-y-3">
                <div 
                  className="h-12 rounded-xl flex items-center justify-center text-white font-black shadow-lg"
                  style={{ backgroundColor: appThemeColor }}
                >
                  主题颜色预览
                </div>
                <div className="flex gap-2">
                  <div 
                    className="flex-1 h-8 rounded-lg opacity-20"
                    style={{ backgroundColor: appThemeColor }}
                  />
                  <div 
                    className="flex-1 h-8 rounded-lg opacity-40"
                    style={{ backgroundColor: appThemeColor }}
                  />
                  <div 
                    className="flex-1 h-8 rounded-lg opacity-60"
                    style={{ backgroundColor: appThemeColor }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="sticky bottom-0 bg-white border-t border-slate-100 p-6 rounded-b-[40px] flex gap-3">
            <button
              onClick={() => setShowThemeModal(false)}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-black rounded-full hover:bg-slate-200 transition-all"
            >
              取消
            </button>
            <button
              onClick={() => {
                setShowThemeModal(false);
                alert('主题颜色已保存！');
              }}
              className="flex-1 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              保存设置
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 语言设置模态框组件
  const LanguageModal = () => {
    if (!showLanguageModal) return null;

    const languages = [
      { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
      { code: 'zh-TW', name: '繁體中文', flag: '🇭🇰' },
      { code: 'en', name: 'English', flag: '🇺🇸' },
    ];

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[40px] w-full max-w-md shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
          <div className="sticky top-0 bg-gradient-to-r from-green-500 to-blue-500 p-6 rounded-t-[40px] flex items-center justify-between z-10">
            <h2 className="text-2xl font-black text-white">{t('languageSettings')}</h2>
            <button 
              onClick={() => setShowLanguageModal(false)}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Globe size={16} className="text-green-500" />
                {appLanguage === 'zh-CN' ? '选择语言' : appLanguage === 'zh-TW' ? '選擇語言' : 'Select Language'}
              </label>
              <p className="text-xs text-slate-500">
                {appLanguage === 'zh-CN' ? '选择你喜欢的语言，将应用到整个应用' : 
                 appLanguage === 'zh-TW' ? '選擇你喜歡的語言，將應用到整個應用' : 
                 'Choose your preferred language for the entire app'}
              </p>
            </div>

            {/* 语言选项 */}
            <div className="space-y-3">
              {languages.map(({ code, name, flag }) => (
                <button
                  key={code}
                  onClick={() => setAppLanguage(code)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                    appLanguage === code
                      ? 'bg-gradient-to-r from-green-50 to-blue-50 ring-2 ring-green-400 shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{flag}</span>
                    <div className="text-left">
                      <p className="font-black text-slate-800">{name}</p>
                      <p className="text-xs text-slate-500">{code}</p>
                    </div>
                  </div>
                  {appLanguage === code && (
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* 预览效果 */}
            <div className="space-y-3 pt-4">
              <p className="text-xs font-bold text-slate-600">
                {appLanguage === 'zh-CN' ? '预览效果' : 
                 appLanguage === 'zh-TW' ? '預覽效果' : 
                 'Preview'}
              </p>
              <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                <div className="flex items-center justify-around text-xs font-bold text-slate-600">
                  <div className="flex flex-col items-center gap-1">
                    <MessageCircle size={20} className="text-pink-500" />
                    <span>{t('chat')}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <TrendingUp size={20} className="text-pink-500" />
                    <span>{t('dynamic')}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Heart size={20} className="text-pink-500" />
                    <span>{t('discover')}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <UserIcon size={20} className="text-pink-500" />
                    <span>{t('profile')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="sticky bottom-0 bg-white border-t border-slate-100 p-6 rounded-b-[40px] flex gap-3">
            <button
              onClick={() => setShowLanguageModal(false)}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-black rounded-full hover:bg-slate-200 transition-all"
            >
              {t('cancel')}
            </button>
            <button
              onClick={() => {
                setShowLanguageModal(false);
                const msg = appLanguage === 'zh-CN' ? '语言设置已保存！' : 
                           appLanguage === 'zh-TW' ? '語言設置已保存！' : 
                           'Language saved!';
                alert(msg);
              }}
              className="flex-1 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-black rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              {t('saveSettings')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 针对AI的个人资料设置模态框
  const CharSettingsModal = () => {
    if (!showCharSettingsModal || !activeChar) return null;

    const charProfile = charSpecificProfiles[activeChar.id] || {
      nickname: user.nickname || '',
      gender: user.gender || '其他',
      persona: user.persona || ''
    };

    const [editNickname, setEditNickname] = useState(charProfile.nickname);
    const [editGender, setEditGender] = useState(charProfile.gender);
    const [editPersona, setEditPersona] = useState(charProfile.persona);

    const handleSave = () => {
      setCharSpecificProfiles(prev => ({
        ...prev,
        [activeChar.id]: {
          nickname: editNickname.trim(),
          gender: editGender,
          persona: editPersona
        }
      }));
      setShowCharSettingsModal(false);
      alert(`已保存你在 ${activeChar.name} 面前的资料`);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[40px] w-full max-w-md shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
          <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded-t-[40px] flex items-center justify-between z-10">
            <div>
              <h2 className="text-2xl font-black text-white">个人资料</h2>
              <p className="text-xs text-white/80 mt-1">仅对 {activeChar.name} 生效</p>
            </div>
            <button 
              onClick={() => setShowCharSettingsModal(false)}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <UserIcon size={16} className="text-blue-500" />
                昵称
              </label>
              <input
                value={editNickname}
                onChange={(e) => setEditNickname(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all"
                placeholder={`${activeChar.name} 将这样称呼你`}
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Users size={16} className="text-blue-500" />
                性别
              </label>
              <select
                value={editGender}
                onChange={(e) => setEditGender(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all cursor-pointer"
              >
                <option value="男生">男生</option>
                <option value="女生">女生</option>
                <option value="其他">其他</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                <Smile size={16} className="text-blue-500" />
                个人人设
              </label>
              <textarea
                value={editPersona}
                onChange={(e) => setEditPersona(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all min-h-[100px] resize-none"
                placeholder={`让 ${activeChar.name} 更懂你...`}
              />
              <p className="text-xs text-slate-400">
                例如：容易焦虑，但很喜欢被温柔坚定地鼓励
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4">
              <p className="text-xs text-blue-600 font-bold flex items-start gap-2">
                <span className="shrink-0">💡</span>
                <span>这些资料仅对 {activeChar.name} 生效，不同的智能体可以设置不同的资料</span>
              </p>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="sticky bottom-0 bg-white border-t border-slate-100 p-6 rounded-b-[40px] flex gap-3">
            <button
              onClick={() => setShowCharSettingsModal(false)}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-black rounded-full hover:bg-slate-200 transition-all"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-black rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              保存资料
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ProfilePage = () => {
    const fileInputRef = useRef(null);

    const handleAvatarClick = () => {
      fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser((prev) => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    };

    const expNeeded = getExpForNextLevel(userLevel);
    const expProgress = userLevel >= 10 ? 100 : (userExp / expNeeded) * 100;
    const levelBadge = getLevelBadge(userLevel);

    return (
      <div className="flex-1 bg-gradient-to-b from-[#FFE4E9] via-[#FFF3F7] to-white overflow-y-auto animate-in fade-in duration-500 pb-32 relative">
        <div className="absolute top-10 right-20 text-white opacity-60 animate-pulse">
          <Sparkles size={24} />
        </div>
        <div className="absolute top-40 left-10 text-white opacity-40 animate-pulse delay-75">
          <Sparkles size={16} />
        </div>

        <header className="p-8 pt-12 relative z-10 flex flex-col items-center md:items-start md:flex-row gap-6">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <div className="w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-2xl transition-transform group-hover:scale-105">
              <img src={user.avatar} alt="Me" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-xs font-bold">更换头像</span>
            </div>
            <div className="absolute bottom-1 right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-[#FF758F] border border-pink-50">
              <ImageIcon size={16} />
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
          </div>

          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight flex items-center justify-center md:justify-start gap-2">
                {user.nickname ? user.nickname : "未设置昵称"} 
                <span className={`px-3 py-1 bg-gradient-to-r ${levelBadge.color} text-white text-sm font-black rounded-full shadow-lg flex items-center gap-1.5`}>
                  <span className="text-base">{levelBadge.icon}</span>
                  Lv.{userLevel}
                </span>
              </h2>
            </div>
            <p className="text-slate-400 text-sm font-medium">
              ID: {user.id}
              <Copy
                size={12}
                className="inline-block ml-2 text-slate-300 cursor-pointer"
                onClick={() => {
                  navigator.clipboard.writeText(user.id);
                  alert("ID已复制");
                }}
              />
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
              <div className="flex items-center gap-1 px-3 py-1 bg-white/40 rounded-full text-[10px] font-bold text-slate-500 border border-white/40">
                <UserIcon size={10} className="text-pink-300" />
                {user.gender}
              </div>
              <div className={`flex items-center gap-1 px-3 py-1 bg-gradient-to-r ${levelBadge.color} bg-opacity-20 rounded-full text-[10px] font-bold text-slate-700 border border-white/40`}>
                <span>{levelBadge.icon}</span>
                {levelBadge.name}
              </div>
            </div>
          </div>
        </header>

        {/* 等级进度条 */}
        <div className="px-6 mt-4 relative z-10">
          <div className="bg-white/90 backdrop-blur-xl rounded-[32px] p-6 shadow-xl shadow-pink-100/30 border border-white">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-pink-500" />
                <span className="font-black text-slate-800 text-sm">成长等级</span>
                <span className={`px-2 py-0.5 bg-gradient-to-r ${levelBadge.color} text-white text-xs font-black rounded-full`}>
                  {levelBadge.name}
                </span>
              </div>
              {userLevel < 10 ? (
                <span className="text-xs font-bold text-slate-500">{userExp} / {expNeeded} EXP</span>
              ) : (
                <span className="text-xs font-bold text-purple-600">✨ 满级</span>
              )}
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${levelBadge.color} rounded-full transition-all duration-500`}
                style={{ width: `${expProgress}%` }}
              />
            </div>
            {userLevel < 10 ? (
              <p className="text-xs text-slate-400 mt-2 text-center">
                与智能体互动可获得经验值，还需 {expNeeded - userExp} EXP 升到 Lv.{userLevel + 1}
              </p>
            ) : (
              <p className="text-xs text-purple-600 mt-2 text-center font-bold">
                🎉 恭喜！你已达到最高等级！
              </p>
            )}
          </div>
        </div>

        <div className="px-6 mt-6 grid grid-cols-2 gap-4 relative z-10">
          <button 
            onClick={() => setShowCreateCharModal(true)}
            className="bg-white/90 backdrop-blur-xl rounded-[32px] p-6 shadow-xl shadow-pink-100/30 border border-white flex flex-col items-start gap-3 text-left group hover:scale-[1.02] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#FF758F] flex items-center justify-center shadow-sm group-hover:bg-pink-100 transition-colors">
              <PlusCircle size={28} />
            </div>
            <div>
              <p className="font-black text-slate-800 text-base">{t('createAgent')}</p>
              <p className="text-[11px] font-bold text-slate-400 mt-0.5">{t('customCompanion')}</p>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className="bg-white/90 backdrop-blur-xl rounded-[32px] p-6 shadow-xl shadow-pink-100/30 border border-white flex flex-col items-start gap-3 text-left group hover:scale-[1.02] transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-400 flex items-center justify-center shadow-sm group-hover:bg-blue-100 transition-colors">
              <MessageCircle size={28} />
            </div>
            <div>
              <p className="font-black text-slate-800 text-base">{t('myConversations')}</p>
              <p className="text-[11px] font-bold text-slate-400 mt-0.5">{t('continueRecent')}</p>
            </div>
          </button>
        </div>

        <div className="px-6 mt-8 relative z-10">
          <div className="bg-white rounded-[40px] overflow-hidden shadow-xl shadow-pink-100/20 border border-white/50">
            <div className="py-2">
              <button className="w-full flex items-center justify-between p-5 hover:bg-pink-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-50 text-[#FF758F] flex items-center justify-center shadow-sm">
                    <Bookmark size={20} />
                  </div>
                  <span className="font-black text-slate-700 text-sm">我的收藏</span>
                </div>
                <ChevronRight size={18} className="text-slate-200 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="h-32"></div>
      </div>
    );
  };

  const SettingsPage = () => {
    const SettingItem = ({ icon: Icon, label, color, onClick }) => (
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group"
      >
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${color} shadow-sm`}>
            <Icon size={20} />
          </div>
          <span className="font-bold text-slate-700 text-sm">{label}</span>
        </div>
        <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
      </button>
    );
    return (
      <div className="flex-1 bg-[#F9FBFF] overflow-y-auto animate-in fade-in duration-500 pb-32">
        <header className="p-8 pb-4">
          <h1 className="text-2xl font-black text-slate-800">{t('settings')}</h1>
        </header>
        <div className="px-6 space-y-8 mt-4">
          <section className="space-y-3">
            <h2 className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">{t('basicSettings')}</h2>
            <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100">
              <SettingItem icon={Bell} label={t('messageNotification')} color="bg-blue-50 text-blue-500" />
              <div className="h-px bg-slate-50 mx-4"></div>
              <SettingItem 
                icon={Palette} 
                label={t('themeAppearance')}
                color="bg-purple-50 text-purple-500"
                onClick={() => setShowThemeModal(true)}
              />
              <div className="h-px bg-slate-50 mx-4"></div>
              <SettingItem 
                icon={Globe} 
                label={t('languageSettings')}
                color="bg-green-50 text-green-500"
                onClick={() => setShowLanguageModal(true)}
              />
            </div>
          </section>
          <section className="space-y-3">
            <h2 className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">{t('accountSecurity')}</h2>
            <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100">
              <SettingItem icon={Shield} label={t('privacySettings')} color="bg-orange-50 text-orange-500" />
              <div className="h-px bg-slate-50 mx-4"></div>
              <SettingItem icon={Lock} label={t('accountSecurityItem')} color="bg-rose-50 text-rose-500" />
            </div>
          </section>
          <section className="space-y-3">
            <h2 className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">{t('other')}</h2>
            <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100">
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group text-slate-700"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-slate-100 text-slate-400">
                    <LogOut size={20} />
                  </div>
                  <span className="font-bold text-sm">{t('logout')}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const DynamicPage = () => {
    const handleLike = (momentId) => {
      setMoments((prev) =>
        prev.map((m) => {
          if (m.id !== momentId) return m;
          return { ...m, likes: m.isLiked ? m.likes - 1 : m.likes + 1, isLiked: !m.isLiked };
        })
      );
    };

    const handleBookmark = (momentId) => {
      setMoments((prev) =>
        prev.map((m) => {
          if (m.id !== momentId) return m;
          return { ...m, isBookmarked: !m.isBookmarked };
        })
      );
    };

    const handleComment = (momentId) => {
      // 增加评论数
      setMoments((prev) =>
        prev.map((m) => {
          if (m.id !== momentId) return m;
          return { ...m, comments: m.comments + 1 };
        })
      );
      alert('评论功能开发中～');
    };

    return (
      <div className="flex-1 bg-gradient-to-b from-[#FFE4E9] via-[#FFF5F7] to-white overflow-y-auto animate-in fade-in duration-500 pb-32 relative">
        <header className="p-8 pb-4 relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-[#FF758F] tracking-tight">
              动态<span className="text-[#FF9FB2]">广场</span>
            </h1>
          </div>
          <button className="p-3 bg-white/80 backdrop-blur-md rounded-2xl text-[#FF758F] shadow-sm border border-white hover:scale-105 active:scale-95 transition-all">
            <Bell size={20} />
          </button>
        </header>

        <div className="px-6 mt-6 space-y-6 relative z-10">
          {moments.map((moment) => {
            const char = [...CHARACTERS, ...customCharacters].find((c) => c.id === moment.charId);
            return (
              <div
                key={moment.id}
                className="bg-white/90 backdrop-blur-xl rounded-[32px] p-6 shadow-xl shadow-pink-100/30 border border-white flex flex-col gap-4 animate-in slide-in-from-bottom-4 duration-500"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                      <img src={char?.avatar} alt={char?.name} className="w-full h-full object-cover" />
                    </div>
                    {char?.id === "daidai" && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white text-[8px] text-white">
                        <Sparkles size={8} className="fill-current" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-slate-800 text-sm">{char?.name}</h3>
                      {char?.id === "daidai" && (
                        <span className="px-1.5 py-0.5 bg-blue-50 text-blue-500 text-[8px] font-black rounded-md uppercase tracking-wider">
                          Official
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{getRelativeTime(moment.timestamp)}</p>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-slate-500 transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                <div className="px-1">
                  <p className="text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">{moment.text}</p>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <button
                    onClick={() => handleLike(moment.id)}
                    className={`flex items-center gap-2 transition-all hover:scale-110 active:scale-90 ${moment.isLiked ? "text-[#FF758F]" : "text-slate-300"}`}
                  >
                    <Heart size={20} className={moment.isLiked ? "fill-current" : ""} />
                    <span className="text-xs font-black">{moment.likes}</span>
                  </button>
                  <button 
                    onClick={() => handleComment(moment.id)}
                    className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-all hover:scale-110 active:scale-90"
                  >
                    <MessageCircle size={20} />
                    <span className="text-xs font-black">{moment.comments}</span>
                  </button>
                  <button 
                    onClick={() => handleBookmark(moment.id)}
                    className={`ml-auto transition-all hover:scale-110 active:scale-90 ${moment.isBookmarked ? "text-[#FFB74D]" : "text-slate-300 hover:text-[#FFB74D]"}`}
                  >
                    <Bookmark size={20} className={moment.isBookmarked ? "fill-current" : ""} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-32"></div>
      </div>
    );
  };

  const sendMessage = async (textOverride = null) => {
    // 直接从 textarea 读取值
    const textToSend = textOverride || (textInputRef.current ? textInputRef.current.value : "");
    
    if (!textToSend || !textToSend.trim() || loading) {
      return;
    }
    
    const userTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newMessages = [...messages, { role: "user", text: textToSend, time: userTime }];
    setMessages(newMessages);
    
    // 保存到该智能体的聊天历史
    if (activeChar) {
      setChatHistory(prev => ({
        ...prev,
        [activeChar.id]: newMessages
      }));
    }
    
    // 清空输入框
    if (textInputRef.current) {
      textInputRef.current.value = "";
    }
    
    clearZh();
    
    setLoading(true);
    try {
      // 获取针对当前AI的用户资料
      const charProfile = charSpecificProfiles[activeChar.id] || {
        nickname: user.nickname || '',
        gender: user.gender || '其他',
        persona: user.persona || ''
      };

      // 构建包含用户资料的系统提示，增强真人感
      let enhancedPrompt = activeChar?.prompt || '';
      
      // 添加真人感指导
      enhancedPrompt += `\n\n【重要对话规则】：
1. 你必须像真人一样自然对话，不要像AI助手那样正式和机械
2. 使用口语化表达，可以用"嗯"、"哦"、"啊"、"呢"、"哈哈"等语气词
3. 回复要简短自然，不要长篇大论，就像微信聊天一样
4. 可以用emoji表情符号增加生动感
5. 根据对话内容表现出情绪变化（开心、惊讶、关心等）
6. 不要总是问问题，有时候就是简单回应或分享感受
7. 偶尔可以用"..."表示思考或停顿
8. 避免使用"我理解"、"我明白了"、"让我来帮你"这类AI式的回复
9. 要有个性，符合你的角色设定和性格特点
10. 回复长度控制在1-3句话，除非话题需要详细解释`;

      if (charProfile.nickname) {
        enhancedPrompt += `\n\n用户的昵称是：${charProfile.nickname}（可以偶尔亲切地称呼对方）`;
      }
      if (charProfile.gender) {
        enhancedPrompt += `\n用户的性别是：${charProfile.gender}`;
      }
      if (charProfile.persona) {
        enhancedPrompt += `\n用户的性格特点：${charProfile.persona}`;
      }

      const apiBase = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000" : "");
      const res = await fetch(`${apiBase.replace(/\/$/, "")}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, systemPrompt: enhancedPrompt }),
      });
      const data = await res.json();
      const aiTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const finalMessages = [...newMessages, { role: "ai", text: data.reply, time: aiTime }];
      setMessages(finalMessages);
      
      // 更新该智能体的聊天历史
      if (activeChar) {
        setChatHistory(prev => ({
          ...prev,
          [activeChar.id]: finalMessages
        }));
      }

      // 增加经验值（每次对话+3经验）
      addExp(3);

      // AI 有 20% 的概率生成动态
      if (activeChar && Math.random() < 0.2) {
        const momentTexts = [
          `今天和一位朋友聊得很开心呢～`,
          `刚刚有了一些新的想法，想和大家分享！`,
          `感觉今天的心情特别好 ✨`,
          `最近遇到了很多有趣的事情`,
          `突然想到一个有意思的话题...`,
          `今天学到了新东西，好开心！`,
          `和朋友们的对话总是让我收获满满`,
          `分享一下今天的小确幸～`,
        ];
        
        const randomText = momentTexts[Math.floor(Math.random() * momentTexts.length)];
        
        const newMoment = {
          id: `m-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          charId: activeChar.id,
          text: randomText,
          timestamp: Date.now(),
          likes: 0,
          comments: 0,
          isLiked: false,
          isBookmarked: false,
        };
        
        setMoments(prev => [newMoment, ...prev]);
      }
    } catch (err) {
      const errorMessages = [...newMessages, { role: "ai", text: "呜呜，信号飞走了，请等下再试吧~ 🚀", time: userTime }];
      setMessages(errorMessages);
      
      // 更新该智能体的聊天历史
      if (activeChar) {
        setChatHistory(prev => ({
          ...prev,
          [activeChar.id]: errorMessages
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) return <LoginPage />;

  const isChatDetail = activeTab === "chat" && !!activeChar;

  return (
    <div className="flex flex-col h-[100dvh] bg-[#FDF8FF] transition-colors duration-500 overflow-hidden">
      <CreateCharacterModal />
      <ThemeModal />
      <LanguageModal />
      <CharSettingsModal />
      
      {activeTab === "chat" && <DialoguePage />}
      {activeTab === "dynamic" && <DynamicPage />}
      {activeTab === "discover" && <DiscoverPage />}
      {activeTab === "profile" && <ProfilePage />}
      {activeTab === "settings" && <SettingsPage />}

      {!isChatDetail && !showCreateCharModal && !showThemeModal && !showLanguageModal && (
        <nav className="fixed bottom-0 inset-x-0 h-24 bg-white/80 backdrop-blur-3xl border-t border-slate-50 flex items-center justify-around px-4 z-50">
          <button
            onClick={() => setActiveTab("chat")}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === "chat" ? "text-[#FF758F] scale-110" : "text-slate-300 hover:text-slate-400"}`}
          >
            <MessageCircle size={24} strokeWidth={activeTab === "chat" ? 2.5 : 2} />
            <span className="text-[11px] font-bold">{t('chat')}</span>
          </button>
          <button
            onClick={() => setActiveTab("dynamic")}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === "dynamic" ? "text-[#FF758F] scale-110" : "text-slate-300 hover:text-slate-400"}`}
          >
            <TrendingUp size={24} strokeWidth={activeTab === "dynamic" ? 2.5 : 2} />
            <span className="text-[11px] font-bold">{t('dynamic')}</span>
          </button>
          <button
            onClick={() => setActiveTab("discover")}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === "discover" ? "text-[#FF758F] scale-110" : "text-slate-300 hover:text-slate-400"}`}
          >
            <Heart size={24} strokeWidth={activeTab === "discover" ? 2.5 : 2} />
            <span className="text-[11px] font-bold">{t('discover')}</span>
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === "profile" ? "text-[#FF758F] scale-110" : "text-slate-300 hover:text-slate-400"}`}
          >
            <UserIcon size={24} strokeWidth={activeTab === "profile" ? 2.5 : 2} />
            <span className="text-[11px] font-bold">{t('profile')}</span>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === "settings" ? "text-[#FF758F] scale-110" : "text-slate-300 hover:text-slate-400"}`}
          >
            <Settings size={24} strokeWidth={activeTab === "settings" ? 2.5 : 2} />
            <span className="text-[11px] font-bold">{t('settings')}</span>
          </button>
        </nav>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;900&display=swap');
        body { font-family: 'Noto Sans SC', 'Noto Sans CJK SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Segoe UI', 'Arial Unicode MS', sans-serif; letter-spacing: -0.01em; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `,
        }}
      />
    </div>
  );
}

export default App;
