export type UserRole = '超级管理员' | '运营人员' | '算法人员'

export type AppRoute = 'dashboard' | 'market' | 'ai'

export type RiskLevel = '低' | '中' | '高' | '严重'

export type ActionType = '推荐收藏' | '推荐寄售' | '暂不操作' | '风险提醒' | '调整寄售价'

export type StrategyStatus = '已生成' | '已推送' | '已执行' | '未执行' | '执行失败' | '已成交' | '已失效'

export type BugStatus = '待处理' | '处理中' | '已修复' | '已忽略'

export type PromptStatus = '生效中' | '已停用' | '草稿' | '待审核'

export type PromptScenario = '收藏推荐策略' | '寄售推荐策略' | '风控策略' | '日报策略' | 'Bug识别策略'

export type UserTag = '新手' | '活跃交易' | '高净值' | '风险厌恶' | '高频交易' | '观察用户'

export type BuyOrderStatus = '待成交' | '已成交' | '已撤销'
export type ListingStatus = '寄售中' | '已成交' | '已撤销'

export interface AuthUser {
  username: string
  role: UserRole
}

export interface DashboardMetric {
  key: 'todayVolume' | 'todayTrades' | 'participantUsers' | 'aiAvatarBuyUsers' | 'aiAvatarBuyRate' | 'aiStrategyPushMonitor'
  name: string
  value: string
  delta: string
  description?: string
  subText?: string
  tone: 'green' | 'cyan' | 'orange' | 'red' | 'neutral'
  icon: 'trend' | 'bolt' | 'bot' | 'alert' | 'coins' | 'activity' | 'user'
}

export type DashboardRange = '24h' | '7d' | '15d' | '30d' | 'custom'

export interface SeriesComparisonRow {
  seriesName: string
  traderCount: number
  tradeAmountCny: number
  manualUsers: number
  aiExecutedUsers: number
}

export interface TrendPoint {
  time: string
  amountCny: number
  trades: number
}

export interface MarketHeatRow {
  rank: number
  collection: string
  volumeCny: number
  trades: number
  changePct: number
  heat: 'S' | 'A' | 'B' | 'C'
}

export interface AbnormalAlertRow {
  time: string
  type: string
  target: string
  risk: RiskLevel
  status: BugStatus
}

export interface CollectionPoolRow {
  collection: string
  productId: string
  currentStatus: '未挂单' | '寄售中' | '已成交' | '已撤销'
  lastPriceCny: number
  bestBidCny: number
  bestAskCny: number
  gapCny: number
  bidStatus: '强势' | '平稳' | '疲弱'
  updatedAt: string
  risk: RiskLevel
}

export interface GapRankRow {
  collection: string
  bestBidCny: number
  bestAskCny: number
  gapCny: number
  gapPct: number
  riskHint: string
  risk: RiskLevel
}

export interface SupplyRankRow {
  collection: string
  askCount: number
  bestAskCny: number
  avgAskCny: number
  pressure: '低' | '中' | '高'
}

export interface VolatilityRow {
  collection: string
  lastPriceCny: number
  change1hPct: number
  change24hPct: number
  trades: number
  level: '低' | '中' | '高'
  risk: RiskLevel
}

export interface BuyOrderRow {
  orderId: string
  collection: string
  productId: string
  buyerUserId: string
  buyerIsBot: boolean
  priceCny: number
  quantity: number
  status: BuyOrderStatus
  filledSeller?: string
  createdAt: string
  filledAt?: string
  aiTriggered: boolean
  strategyId?: string
}

export interface ListingRow {
  listingId: string
  collection: string
  productId: string
  sellerUserId: string
  sellerIsBot: boolean
  priceCny: number
  status: ListingStatus
  buyerUserId?: string
  createdAt: string
  filledAt?: string
  aiTriggered: boolean
  strategyId?: string
}

export interface TradeRow {
  tradeId: string
  time: string
  collection: string
  productId: string
  buyerUserId: string
  buyerIsBot: boolean
  sellerUserId: string
  sellerIsBot: boolean
  priceCny: number
  amountCny: number
  buyerStrategyId?: string
  sellerStrategyId?: string
  aiMediated: boolean
}

export interface StrategyRow {
  strategyKey: string
  strategyName: string
  userTags?: UserTag[]
  strategyId: string
  pushId?: string
  pushedAt: string
  robotId: string
  userId?: string
  aiAvatarPurchased?: boolean
  collection: string
  productId: string
  type: ActionType
  action?: ActionType
  recommendedPriceCny: number
  recommendedQty: number
  reason: string
  promptVersion: string
  strategyVersion?: string
  status: StrategyStatus
  aiOutputJson: Record<string, unknown>
}

export interface PromptRow {
  version: string
  name: string
  scenario: PromptScenario
  createdAt: string
  effectiveAt: string
  status: PromptStatus
  owner: string
  strategyCount: number
  abnormalCount: number
  body: string
  inputSpec: string[]
  outputSpec: string[]
  keyRules: string[]
  updatedAt: string
}

export interface BugRow {
  bugId: string
  time: string
  strategyId: string
  pushId?: string
  strategyVersion?: string
  promptVersion: string
  robotId: string
  userId?: string
  collection: string
  productId?: string
  action?: ActionType
  type: '价格异常' | '重复推送' | '不可执行动作' | '状态冲突' | '逻辑冲突' | 'Prompt解析异常' | '策略无结果' | '高风险推送'
  risk: RiskLevel
  description: string
  status: BugStatus
  handler: string
  aiOutputJson: Record<string, unknown>
  relatedTradeId?: string
}

export interface StrategyMeta {
  key: string
  name: string
  targetUserTags: UserTag[]
  description: string
  currentVersion: string
  status: '生效中' | '草稿' | '已停用'
  boundPromptVersion: string
  updatedAt: string
  updatedBy: string
  summary: string
  pushStatus: string
  content: string
}
