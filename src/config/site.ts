export const siteConfig = {
  title: "Agent 面试题内容站",
  description:
    "围绕 Agent 开发、RAG、Tool Calling、Memory 与 Multi-Agent 的面试题拆解、答案范式和内容选题库。",
  author: "AgentGuide",
  ctaLabel: "关注公众号 / 个人号",
  ctaHref: "https://example.com/follow",
  ctaHint: "把站内流量沉淀到你的私域，后续可替换为真实二维码落地页。"
};

export const primaryNav = [
  { href: "/", label: "首页" },
  { href: "/questions/", label: "题库" },
  { href: "/topics/", label: "专题" },
  { href: "/articles/", label: "长文" },
  { href: "/about/", label: "关于" }
];

export const tagMeta = {
  react: {
    label: "ReAct",
    description: "把推理和行动交错执行的经典 Agent 模式。"
  },
  "tool-calling": {
    label: "Tool Calling",
    description: "模型如何稳定、安全地调工具，是面试高频。"
  },
  memory: {
    label: "Memory",
    description: "短期上下文、长期记忆和用户画像的设计方法。"
  },
  rag: {
    label: "RAG",
    description: "检索增强不是 Agent 的全部，但经常是默认底座。"
  },
  "multi-agent": {
    label: "Multi-Agent",
    description: "任务拆分、协作协议和监控，是多 Agent 的关键。"
  },
  "workflow-design": {
    label: "Workflow Design",
    description: "什么时候该用确定性编排，什么时候再引入自主性。"
  },
  evaluation: {
    label: "Evaluation",
    description: "没有评估体系，Agent 系统很难长期稳定迭代。"
  },
  planning: {
    label: "Planning",
    description: "规划能力决定复杂任务是否能稳定拆成可执行步骤。"
  }
} as const;

export const difficultyMeta = {
  junior: { label: "初阶" },
  mid: { label: "中阶" },
  senior: { label: "高阶" }
} as const;
