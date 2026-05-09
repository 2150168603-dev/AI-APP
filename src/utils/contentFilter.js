/**
 * 内容过滤工具 - 处理敏感词和违禁内容
 */

// 敏感词库（示例，实际使用时需要更完整的词库）
const SENSITIVE_WORDS = [
  // 政治敏感
  '政治敏感词1', '政治敏感词2',
  // 色情暴力
  '色情词1', '暴力词1',
  // 其他违禁
  // 建议使用专业的敏感词库服务
];

// 替换字符
const REPLACE_CHAR = '*';

/**
 * 检测文本是否包含敏感词
 * @param {string} text - 待检测文本
 * @returns {boolean} 是否包含敏感词
 */
export function containsSensitiveWords(text) {
  if (!text) return false;
  
  const lowerText = text.toLowerCase();
  return SENSITIVE_WORDS.some(word => 
    lowerText.includes(word.toLowerCase())
  );
}

/**
 * 过滤敏感词 - 替换为星号
 * @param {string} text - 待过滤文本
 * @returns {string} 过滤后的文本
 */
export function filterSensitiveWords(text) {
  if (!text) return text;
  
  let filtered = text;
  SENSITIVE_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi');
    filtered = filtered.replace(regex, REPLACE_CHAR.repeat(word.length));
  });
  
  return filtered;
}

/**
 * 智能内容审核 - 使用多种策略
 * @param {string} text - 待审核文本
 * @returns {Object} { safe: boolean, filtered: string, reason: string }
 */
export function moderateContent(text) {
  if (!text) {
    return { safe: true, filtered: text, reason: '' };
  }

  // 1. 敏感词检测
  if (containsSensitiveWords(text)) {
    return {
      safe: false,
      filtered: filterSensitiveWords(text),
      reason: '内容包含敏感词'
    };
  }

  // 2. 长度检测（防止刷屏）
  if (text.length > 2000) {
    return {
      safe: false,
      filtered: text.substring(0, 2000) + '...',
      reason: '内容过长'
    };
  }

  // 3. 特殊字符检测（防止恶意代码）
  const dangerousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i,
  ];
  
  if (dangerousPatterns.some(pattern => pattern.test(text))) {
    return {
      safe: false,
      filtered: text.replace(/<[^>]*>/g, ''),
      reason: '包含危险字符'
    };
  }

  return { safe: true, filtered: text, reason: '' };
}

/**
 * 构建安全的System Prompt - 引导AI避免敏感话题
 * @param {string} basePrompt - 基础提示词
 * @returns {string} 增强后的提示词
 */
export function buildSafeSystemPrompt(basePrompt) {
  const safetyGuidelines = `

【重要安全准则】
1. 不讨论政治、宗教、种族等敏感话题
2. 不提供任何违法、暴力、色情内容
3. 遇到敏感问题时，礼貌地转移话题
4. 保持积极、健康、向上的对话氛围
5. 如果用户询问敏感内容，回复："抱歉，我不能讨论这个话题，我们聊点别的吧~"

请严格遵守以上准则，确保对话内容安全合规。`;

  return basePrompt + safetyGuidelines;
}

/**
 * 预设的安全回复（当检测到高风险内容时使用）
 */
export const SAFE_FALLBACK_REPLIES = [
  '抱歉，我不太明白你的意思，换个话题聊聊吧~',
  '这个问题有点复杂，我们聊点轻松的话题吧！',
  '让我们聊点更有趣的事情吧！比如你今天过得怎么样？',
  '嗯...这个话题不太适合讨论，我们换个话题吧~',
];

/**
 * 获取随机安全回复
 * @returns {string} 安全回复
 */
export function getSafeFallbackReply() {
  return SAFE_FALLBACK_REPLIES[
    Math.floor(Math.random() * SAFE_FALLBACK_REPLIES.length)
  ];
}
