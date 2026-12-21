export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  category: string;
  readTime: number;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "mysql-ca-mysql2",
    title: "用 mysql2 连接 SQLPub 共享 MySQL，如何校验证书和主机名？",
    date: "2026-12-21",
    description:
      "遇到 SELF_SIGNED_CERT_IN_CHAIN 时，下载 SQLPub CA 证书，配置 Node.js 连接池，并排查域名不匹配的问题。",
    category: "教程",
    readTime: 3,
  },
  {
    slug: "sqlpub-mcp",
    title: "SQLPub MCP 上线，用自然语言查询 MySQL 和 PostgreSQL",
    date: "2026-12-18",
    description:
      "在 Codex、Cursor 或 Claude Code 里做一份订单周报，跟着 AI 查看表结构、核对 SQL、统计每日订单并分析执行计划。",
    category: "产品",
    readTime: 4,
  },
  {
    slug: "december-product-updates",
    title: "12 月产品更新：PostgreSQL 服务监控与 SLA 赔付记录",
    date: "2026-12-18",
    description:
      "了解如何查看服务故障与恢复时间、核对补偿时长，以及付费开通、MySQL 出站流量和登录邮箱管理的变化。",
    category: "产品",
    readTime: 3,
  },
  {
    slug: "mysql-table-permissions",
    title: "如何让 AI 只访问指定的 MySQL 表和视图？",
    date: "2026-12-17",
    description:
      "用一张订单日报视图配置 API Key 表级授权，再用两条查询验证 AI 能读到汇总数据、无法直接读取订单明细。",
    category: "教程",
    readTime: 3,
  },
  {
    slug: "postgresql-rest-api",
    title: "用 REST API 访问 PostgreSQL，几条 curl 命令做一个待办清单",
    date: "2026-10-16",
    description:
      "从创建测试表开始，练习 PostgreSQL 共享库的增删改查，了解分页参数和 RETURNING 的用法。",
    category: "教程",
    readTime: 4,
  },
  {
    slug: "postgresql-shared-instance",
    title: "PostgreSQL 共享实例上线：支持在线新购",
    date: "2026-09-30",
    description:
      "SQLPub 现已支持 PostgreSQL 共享实例新购，基础版按年开通，开库默认启用 pgvector，可选中国与新加坡节点。",
    category: "公告",
    readTime: 3,
  },
  {
    slug: "serverless-price-adjustment",
    title: "Serverless 按量计费价格调整说明",
    date: "2026-09-23",
    description:
      "计算单价调整为 0.1 元/CU/小时，免费流量调整为 10GB/月，流量标价调整为 0.7 元/GB；存储单价不变。",
    category: "公告",
    readTime: 4,
  },
  {
    slug: "system-status-page",
    title: "SQLPub 系统状态页上线：透明展示各服务可用性",
    date: "2026-07-11",
    description:
      "status.sqlpub.com 正式上线，公开控制台、API、数据库等核心组件状态，控制台顶部同步显示状态徽章。",
    category: "产品",
    readTime: 5,
  },
  {
    slug: "api-key-permissions",
    title: "API Key 权限控制上线：按需授予查询与执行权限",
    date: "2026-06-12",
    description:
      "为每个应用创建独立 API Key，精确控制只读查询或读写执行权限，降低密钥泄露风险。",
    category: "产品",
    readTime: 4,
  },
  {
    slug: "developer-overseas-node",
    title: "开发版支持新加坡海外节点",
    date: "2026-06-10",
    description:
      "开发版共享实例新增新加坡节点，帮助出海开发者降低跨境访问延迟。",
    category: "产品",
    readTime: 3,
  },
  {
    slug: "serverless-billing-dashboard",
    title: "Serverless 账单体系上线：日账单、小时明细与试用不计费",
    date: "2026-06-02",
    description:
      "控制台新增 Serverless 日账单与小时明细，试用期内不计费，每一笔费用可追踪可核对。",
    category: "产品",
    readTime: 5,
  },
  {
    slug: "serverless-payg-launch",
    title: "Serverless 按量付费正式发布",
    date: "2026-06-01",
    description:
      "Serverless 独享实例全面开放按量付费，新用户享 7 天免费试用，用多少付多少。",
    category: "产品",
    readTime: 5,
  },
  {
    slug: "ask-ai-copilot",
    title: "控制台全新 Ask AI 智能助手",
    date: "2026-04-25",
    description:
      "SQLPub 控制台上线全新 Copilot，随时解答产品问题、辅助 SQL 编写与故障排查。",
    category: "产品",
    readTime: 3,
  },
];
