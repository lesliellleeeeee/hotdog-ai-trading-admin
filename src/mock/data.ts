import type {
  BugRow,
  BuyOrderRow,
  BugStatus,
  CollectionPoolRow,
  DashboardRange,
  DashboardMetric,
  GapRankRow,
  ListingRow,
  MarketHeatRow,
  PromptRow,
  RiskLevel,
  SeriesComparisonRow,
  StrategyMeta,
  StrategyRow,
  StrategyStatus,
  SupplyRankRow,
  TradeRow,
  TrendPoint,
  UserTag,
  VolatilityRow,
  AbnormalAlertRow,
} from '../types'

export const APP_NAME = 'HOTDOG AI交易大赛后台管理平台'

export const mockAuthAccounts = [{ username: 'admin', password: '123456', role: '超级管理员' as const }] as const

const collections = ['金丝猴', '扬州鳄', '大熊猫', '雪豹'] as const

export const dashboardCollections = collections

type DashboardSnapshot = {
  label: string
  stats: DashboardMetric[]
  tradeTrend: TrendPoint[]
  aiStrategyExecutionParticipation: typeof aiStrategyExecutionParticipationBase
  seriesComparison: SeriesComparisonRow[]
  marketHotRank: MarketHeatRow[]
  alerts: AbnormalAlertRow[]
  strategyPushSummary: typeof aiStrategyPushSummaryBase
}

const aiStrategyPushSummaryBase = {
  pushInterval: '30min',
  tradingTime: '周一至周五 10:00～18:00',
  marketStatus: '比赛中' as const,
  nextPushTime: '16:30',
  pushCount: 0,
  abnormalStrategyCount: 0,
  abnormalRatePct: 0,
}

const aiStrategyExecutionParticipationBase = {
  title: 'AI策略执行参与度',
  tooltip: '用户选择执行AI策略的占比',
  totalEffectivePushUsers: 0,
  executedUsers: 0,
  manualUsers: 0,
  timeoutUsers: 0,
  executionRatePct: 0,
  timeoutRule: '用户收到AI策略后，5分钟内未点击执行，系统自动判定该策略失效。',
  items: [
    { name: '用户执行AI策略', count: 0, percent: 0 },
    { name: '用户手动操作', count: 0, percent: 0 },
    { name: '用户超时未执行', count: 0, percent: 0 },
  ],
}

export const dashboardDataByRange: Record<DashboardRange, DashboardSnapshot> = {
  '24h': {
    label: '最近24h',
    stats: [
      { key: 'todayVolume', name: '成交额', value: '¥12,580,420', delta: '+8.6%', description: '四个监控系列在该时间范围内累计成交金额', tone: 'green', icon: 'coins' },
      { key: 'todayTrades', name: '成交笔数', value: '18,942 笔', delta: '+3.2%', description: '四个监控系列在该时间范围内累计成交笔数', tone: 'cyan', icon: 'activity' },
      { key: 'participantUsers', name: '当前参与人数', value: '3,240 人', delta: '+5.1%', description: '至少产生过 1 笔交易的去重真人用户数', tone: 'neutral', icon: 'user' },
      { key: 'aiAvatarBuyUsers', name: 'AI数字分身购买人数', value: '1,128 人', delta: '+12.0%', description: '已付费购买 AI 数字分身的去重真人用户数（不含机器人）', tone: 'cyan', icon: 'bot' },
      { key: 'aiAvatarBuyRate', name: 'AI数字分身购买占比', value: '34.8%', delta: '+2.4%', description: 'AI数字分身购买人数 / 当前参与人数', subText: '1,128 / 3,240 人', tone: 'orange', icon: 'trend' },
      { key: 'aiStrategyPushMonitor', name: 'AI策略推送监控', value: '2,108 条', delta: '异常 47 条', description: '该时间范围内 AI 策略推送总数与异常情况', subText: '异常率 2.23% · 下一轮 16:30 · 比赛中', tone: 'green', icon: 'bolt' },
    ],
    tradeTrend: [
      { time: '09:00', amountCny: 860_200, trades: 1042 },
      { time: '10:00', amountCny: 1_140_600, trades: 1688 },
      { time: '11:00', amountCny: 1_420_950, trades: 1904 },
      { time: '12:00', amountCny: 1_080_120, trades: 1622 },
      { time: '13:00', amountCny: 1_320_800, trades: 1810 },
      { time: '14:00', amountCny: 1_690_440, trades: 2148 },
      { time: '15:00', amountCny: 2_010_900, trades: 2560 },
      { time: '16:00', amountCny: 1_875_210, trades: 2410 },
    ],
    aiStrategyExecutionParticipation: {
      ...aiStrategyExecutionParticipationBase,
      totalEffectivePushUsers: 2108,
      executedUsers: 1316,
      manualUsers: 452,
      timeoutUsers: 340,
      executionRatePct: 62.4,
      items: [
        { name: '用户执行AI策略', count: 1316, percent: 62.4 },
        { name: '用户手动操作', count: 452, percent: 21.4 },
        { name: '用户超时未执行', count: 340, percent: 16.2 },
      ],
    },
    seriesComparison: [
      { seriesName: '金丝猴', traderCount: 860, tradeAmountCny: 3_420_000, manualUsers: 126, aiExecutedUsers: 312 },
      { seriesName: '扬州鳄', traderCount: 740, tradeAmountCny: 2_860_000, manualUsers: 108, aiExecutedUsers: 286 },
      { seriesName: '大熊猫', traderCount: 690, tradeAmountCny: 2_510_000, manualUsers: 94, aiExecutedUsers: 238 },
      { seriesName: '雪豹', traderCount: 520, tradeAmountCny: 1_740_000, manualUsers: 72, aiExecutedUsers: 188 },
    ],
    marketHotRank: [
      { rank: 1, collection: '金丝猴', volumeCny: 3_420_180, trades: 5128, changePct: 9.8, heat: 'S' },
      { rank: 2, collection: '扬州鳄', volumeCny: 2_860_440, trades: 4382, changePct: 4.6, heat: 'A' },
      { rank: 3, collection: '大熊猫', volumeCny: 2_140_900, trades: 3188, changePct: -1.9, heat: 'B' },
      { rank: 4, collection: '雪豹', volumeCny: 1_780_240, trades: 2244, changePct: 2.2, heat: 'B' },
    ],
    alerts: [
      { time: '2026-05-25 16:18:09', type: '价格异常', target: '金丝猴 / PID_DD_0101', risk: '高', status: '待处理' },
      { time: '2026-05-25 15:54:22', type: '重复推送', target: '扬州鳄 / Strategy_7F23', risk: '中', status: '处理中' },
      { time: '2026-05-25 15:27:10', type: 'Prompt解析异常', target: 'Prompt_v1.1.0 / 输出字段缺失', risk: '严重', status: '待处理' },
      { time: '2026-05-25 14:48:05', type: '不可执行动作', target: '大熊猫 / 推荐参数异常', risk: '高', status: '已忽略' },
      { time: '2026-05-25 14:12:44', type: '状态冲突', target: '雪豹 / 状态机冲突', risk: '中', status: '已修复' },
    ],
    strategyPushSummary: { ...aiStrategyPushSummaryBase, pushCount: 2108, abnormalStrategyCount: 47, abnormalRatePct: 2.23 },
  },
  '7d': {
    label: '最近7天',
    stats: [
      { key: 'todayVolume', name: '成交额', value: '¥86,420,330', delta: '+11.4%', description: '四个监控系列在该时间范围内累计成交金额', tone: 'green', icon: 'coins' },
      { key: 'todayTrades', name: '成交笔数', value: '132,480 笔', delta: '+6.9%', description: '四个监控系列在该时间范围内累计成交笔数', tone: 'cyan', icon: 'activity' },
      { key: 'participantUsers', name: '当前参与人数', value: '12,860 人', delta: '+9.2%', description: '至少产生过 1 笔交易的去重真人用户数', tone: 'neutral', icon: 'user' },
      { key: 'aiAvatarBuyUsers', name: 'AI数字分身购买人数', value: '4,920 人', delta: '+14.7%', description: '已付费购买 AI 数字分身的去重真人用户数（不含机器人）', tone: 'cyan', icon: 'bot' },
      { key: 'aiAvatarBuyRate', name: 'AI数字分身购买占比', value: '38.3%', delta: '+1.6%', description: 'AI数字分身购买人数 / 当前参与人数', subText: '4,920 / 12,860 人', tone: 'orange', icon: 'trend' },
      { key: 'aiStrategyPushMonitor', name: 'AI策略推送监控', value: '14,860 条', delta: '异常 412 条', description: '该时间范围内 AI 策略推送总数与异常情况', subText: '异常率 2.77% · 下一轮 16:30 · 比赛中', tone: 'green', icon: 'bolt' },
    ],
    tradeTrend: [
      { time: '2026-05-19', amountCny: 10_820_400, trades: 16_120 },
      { time: '2026-05-20', amountCny: 11_604_900, trades: 17_480 },
      { time: '2026-05-21', amountCny: 12_390_800, trades: 18_110 },
      { time: '2026-05-22', amountCny: 13_080_600, trades: 19_340 },
      { time: '2026-05-23', amountCny: 12_470_900, trades: 18_920 },
      { time: '2026-05-24', amountCny: 12_960_700, trades: 19_210 },
      { time: '2026-05-25', amountCny: 13_092_030, trades: 19_300 },
    ],
    aiStrategyExecutionParticipation: {
      ...aiStrategyExecutionParticipationBase,
      totalEffectivePushUsers: 14860,
      executedUsers: 9120,
      manualUsers: 3180,
      timeoutUsers: 2560,
      executionRatePct: 61.4,
      items: [
        { name: '用户执行AI策略', count: 9120, percent: 61.4 },
        { name: '用户手动操作', count: 3180, percent: 21.4 },
        { name: '用户超时未执行', count: 2560, percent: 17.2 },
      ],
    },
    seriesComparison: [
      { seriesName: '金丝猴', traderCount: 4_820, tradeAmountCny: 24_860_000, manualUsers: 1_120, aiExecutedUsers: 2_560 },
      { seriesName: '扬州鳄', traderCount: 4_240, tradeAmountCny: 22_104_000, manualUsers: 980, aiExecutedUsers: 2_280 },
      { seriesName: '大熊猫', traderCount: 3_880, tradeAmountCny: 20_092_000, manualUsers: 860, aiExecutedUsers: 1_980 },
      { seriesName: '雪豹', traderCount: 3_020, tradeAmountCny: 19_362_000, manualUsers: 760, aiExecutedUsers: 1_720 },
    ],
    marketHotRank: [
      { rank: 1, collection: '金丝猴', volumeCny: 24_860_120, trades: 39_240, changePct: 12.4, heat: 'S' },
      { rank: 2, collection: '扬州鳄', volumeCny: 22_104_880, trades: 35_680, changePct: 6.1, heat: 'A' },
      { rank: 3, collection: '大熊猫', volumeCny: 20_092_660, trades: 32_110, changePct: -2.3, heat: 'B' },
      { rank: 4, collection: '雪豹', volumeCny: 19_362_670, trades: 25_450, changePct: 3.4, heat: 'B' },
    ],
    alerts: [
      { time: '2026-05-25 16:18:09', type: '价格异常', target: '大熊猫 / PID_MM_0301', risk: '高', status: '待处理' },
      { time: '2026-05-24 15:41:10', type: '重复推送', target: '金丝猴 / Strategy_40B2', risk: '中', status: '处理中' },
      { time: '2026-05-23 11:02:44', type: 'Prompt解析异常', target: 'Prompt_v1.2.0 / JSON 解析失败', risk: '严重', status: '待处理' },
      { time: '2026-05-22 10:36:18', type: '不可执行动作', target: '雪豹 / 推荐参数异常', risk: '高', status: '已忽略' },
      { time: '2026-05-21 14:12:44', type: '状态冲突', target: '扬州鳄 / 状态机冲突', risk: '中', status: '已修复' },
    ],
    strategyPushSummary: { ...aiStrategyPushSummaryBase, pushCount: 14860, abnormalStrategyCount: 412, abnormalRatePct: 2.77 },
  },
  '15d': {
    label: '最近15天',
    stats: [
      { key: 'todayVolume', name: '成交额', value: '¥184,320,980', delta: '+9.7%', description: '四个监控系列在该时间范围内累计成交金额', tone: 'green', icon: 'coins' },
      { key: 'todayTrades', name: '成交笔数', value: '286,940 笔', delta: '+4.1%', description: '四个监控系列在该时间范围内累计成交笔数', tone: 'cyan', icon: 'activity' },
      { key: 'participantUsers', name: '当前参与人数', value: '22,480 人', delta: '+7.0%', description: '至少产生过 1 笔交易的去重真人用户数', tone: 'neutral', icon: 'user' },
      { key: 'aiAvatarBuyUsers', name: 'AI数字分身购买人数', value: '8,740 人', delta: '+10.8%', description: '已付费购买 AI 数字分身的去重真人用户数（不含机器人）', tone: 'cyan', icon: 'bot' },
      { key: 'aiAvatarBuyRate', name: 'AI数字分身购买占比', value: '38.9%', delta: '+0.9%', description: 'AI数字分身购买人数 / 当前参与人数', subText: '8,740 / 22,480 人', tone: 'orange', icon: 'trend' },
      { key: 'aiStrategyPushMonitor', name: 'AI策略推送监控', value: '31,240 条', delta: '异常 962 条', description: '该时间范围内 AI 策略推送总数与异常情况', subText: '异常率 3.08% · 下一轮 16:30 · 比赛中', tone: 'green', icon: 'bolt' },
    ],
    tradeTrend: [
      { time: '2026-05-11', amountCny: 11_890_600, trades: 18_220 },
      { time: '2026-05-13', amountCny: 12_640_900, trades: 19_130 },
      { time: '2026-05-15', amountCny: 13_210_300, trades: 20_240 },
      { time: '2026-05-17', amountCny: 12_740_880, trades: 19_420 },
      { time: '2026-05-19', amountCny: 13_820_440, trades: 21_600 },
      { time: '2026-05-21', amountCny: 14_210_120, trades: 22_180 },
      { time: '2026-05-23', amountCny: 13_960_700, trades: 21_910 },
      { time: '2026-05-25', amountCny: 14_846_020, trades: 22_240 },
    ],
    aiStrategyExecutionParticipation: {
      ...aiStrategyExecutionParticipationBase,
      totalEffectivePushUsers: 31240,
      executedUsers: 19140,
      manualUsers: 6900,
      timeoutUsers: 5200,
      executionRatePct: 61.3,
      items: [
        { name: '用户执行AI策略', count: 19140, percent: 61.3 },
        { name: '用户手动操作', count: 6900, percent: 22.1 },
        { name: '用户超时未执行', count: 5200, percent: 16.6 },
      ],
    },
    seriesComparison: [
      { seriesName: '金丝猴', traderCount: 8_640, tradeAmountCny: 51_840_000, manualUsers: 2_180, aiExecutedUsers: 4_760 },
      { seriesName: '扬州鳄', traderCount: 7_980, tradeAmountCny: 49_330_000, manualUsers: 2_020, aiExecutedUsers: 4_480 },
      { seriesName: '大熊猫', traderCount: 7_240, tradeAmountCny: 45_770_000, manualUsers: 1_740, aiExecutedUsers: 4_060 },
      { seriesName: '雪豹', traderCount: 5_940, tradeAmountCny: 37_379_000, manualUsers: 1_520, aiExecutedUsers: 3_180 },
    ],
    marketHotRank: [
      { rank: 1, collection: '金丝猴', volumeCny: 51_840_220, trades: 88_320, changePct: 10.1, heat: 'S' },
      { rank: 2, collection: '扬州鳄', volumeCny: 49_330_840, trades: 76_980, changePct: 5.8, heat: 'A' },
      { rank: 3, collection: '大熊猫', volumeCny: 45_770_660, trades: 68_440, changePct: -1.6, heat: 'B' },
      { rank: 4, collection: '雪豹', volumeCny: 37_379_260, trades: 53_200, changePct: 2.7, heat: 'B' },
    ],
    alerts: [
      { time: '2026-05-25 16:18:09', type: '价格异常', target: '扬州鳄 / PID_JCH_0202', risk: '高', status: '待处理' },
      { time: '2026-05-24 15:41:10', type: '重复推送', target: '雪豹 / Strategy_DD02', risk: '中', status: '处理中' },
      { time: '2026-05-20 11:02:44', type: 'Prompt解析异常', target: 'Prompt_v1.2.0 / 输出字段缺失', risk: '严重', status: '待处理' },
      { time: '2026-05-18 10:36:18', type: '不可执行动作', target: '大熊猫 / 推荐参数异常', risk: '高', status: '已忽略' },
      { time: '2026-05-13 14:12:44', type: '状态冲突', target: '金丝猴 / 状态机冲突', risk: '中', status: '已修复' },
    ],
    strategyPushSummary: { ...aiStrategyPushSummaryBase, pushCount: 31240, abnormalStrategyCount: 962, abnormalRatePct: 3.08 },
  },
  '30d': {
    label: '最近30天',
    stats: [
      { key: 'todayVolume', name: '成交额', value: '¥392,640,880', delta: '+6.2%', description: '四个监控系列在该时间范围内累计成交金额', tone: 'green', icon: 'coins' },
      { key: 'todayTrades', name: '成交笔数', value: '612,480 笔', delta: '+2.7%', description: '四个监控系列在该时间范围内累计成交笔数', tone: 'cyan', icon: 'activity' },
      { key: 'participantUsers', name: '当前参与人数', value: '44,620 人', delta: '+4.8%', description: '至少产生过 1 笔交易的去重真人用户数', tone: 'neutral', icon: 'user' },
      { key: 'aiAvatarBuyUsers', name: 'AI数字分身购买人数', value: '17,980 人', delta: '+8.5%', description: '已付费购买 AI 数字分身的去重真人用户数（不含机器人）', tone: 'cyan', icon: 'bot' },
      { key: 'aiAvatarBuyRate', name: 'AI数字分身购买占比', value: '40.3%', delta: '+0.6%', description: 'AI数字分身购买人数 / 当前参与人数', subText: '17,980 / 44,620 人', tone: 'orange', icon: 'trend' },
      { key: 'aiStrategyPushMonitor', name: 'AI策略推送监控', value: '64,880 条', delta: '异常 2,220 条', description: '该时间范围内 AI 策略推送总数与异常情况', subText: '异常率 3.42% · 下一轮 16:30 · 比赛中', tone: 'green', icon: 'bolt' },
    ],
    tradeTrend: [
      { time: '2026-04-26', amountCny: 12_880_400, trades: 19_420 },
      { time: '2026-04-30', amountCny: 12_430_900, trades: 18_980 },
      { time: '2026-05-04', amountCny: 13_210_880, trades: 20_140 },
      { time: '2026-05-08', amountCny: 13_840_220, trades: 21_260 },
      { time: '2026-05-12', amountCny: 14_120_660, trades: 22_080 },
      { time: '2026-05-16', amountCny: 13_760_940, trades: 21_440 },
      { time: '2026-05-20', amountCny: 14_290_110, trades: 22_660 },
      { time: '2026-05-25', amountCny: 14_910_770, trades: 23_040 },
    ],
    aiStrategyExecutionParticipation: {
      ...aiStrategyExecutionParticipationBase,
      totalEffectivePushUsers: 64880,
      executedUsers: 39540,
      manualUsers: 14620,
      timeoutUsers: 10720,
      executionRatePct: 60.9,
      items: [
        { name: '用户执行AI策略', count: 39540, percent: 60.9 },
        { name: '用户手动操作', count: 14620, percent: 22.5 },
        { name: '用户超时未执行', count: 10720, percent: 16.6 },
      ],
    },
    seriesComparison: [
      { seriesName: '金丝猴', traderCount: 17_420, tradeAmountCny: 114_620_000, manualUsers: 4_360, aiExecutedUsers: 9_820 },
      { seriesName: '扬州鳄', traderCount: 15_980, tradeAmountCny: 103_880_000, manualUsers: 4_020, aiExecutedUsers: 8_960 },
      { seriesName: '大熊猫', traderCount: 14_620, tradeAmountCny: 92_770_000, manualUsers: 3_540, aiExecutedUsers: 8_180 },
      { seriesName: '雪豹', traderCount: 11_240, tradeAmountCny: 81_369_000, manualUsers: 2_700, aiExecutedUsers: 6_860 },
    ],
    marketHotRank: [
      { rank: 1, collection: '金丝猴', volumeCny: 114_620_180, trades: 188_420, changePct: 8.4, heat: 'S' },
      { rank: 2, collection: '扬州鳄', volumeCny: 103_880_440, trades: 162_110, changePct: 4.9, heat: 'A' },
      { rank: 3, collection: '大熊猫', volumeCny: 92_770_900, trades: 144_880, changePct: -0.7, heat: 'B' },
      { rank: 4, collection: '雪豹', volumeCny: 81_369_360, trades: 117_070, changePct: 2.1, heat: 'B' },
    ],
    alerts: [
      { time: '2026-05-25 16:18:09', type: '价格异常', target: '金丝猴 / PID_DD_0102', risk: '高', status: '待处理' },
      { time: '2026-05-21 15:41:10', type: '重复推送', target: '扬州鳄 / Strategy_EE90', risk: '中', status: '处理中' },
      { time: '2026-05-15 11:02:44', type: 'Prompt解析异常', target: 'Prompt_v1.1.0 / JSON 解析失败', risk: '严重', status: '待处理' },
      { time: '2026-05-08 10:36:18', type: '不可执行动作', target: '雪豹 / 推荐参数异常', risk: '高', status: '已忽略' },
      { time: '2026-04-29 14:12:44', type: '状态冲突', target: '大熊猫 / 状态机冲突', risk: '中', status: '已修复' },
    ],
    strategyPushSummary: { ...aiStrategyPushSummaryBase, pushCount: 64880, abnormalStrategyCount: 2220, abnormalRatePct: 3.42 },
  },
  custom: {
    label: '自定义',
    stats: [
      { key: 'todayVolume', name: '成交额', value: '¥54,210,880', delta: '+7.1%', description: '四个监控系列在该时间范围内累计成交金额', tone: 'green', icon: 'coins' },
      { key: 'todayTrades', name: '成交笔数', value: '86,740 笔', delta: '+2.8%', description: '四个监控系列在该时间范围内累计成交笔数', tone: 'cyan', icon: 'activity' },
      { key: 'participantUsers', name: '当前参与人数', value: '8,420 人', delta: '+4.9%', description: '至少产生过 1 笔交易的去重真人用户数', tone: 'neutral', icon: 'user' },
      { key: 'aiAvatarBuyUsers', name: 'AI数字分身购买人数', value: '3,280 人', delta: '+9.6%', description: '已付费购买 AI 数字分身的去重真人用户数（不含机器人）', tone: 'cyan', icon: 'bot' },
      { key: 'aiAvatarBuyRate', name: 'AI数字分身购买占比', value: '39.0%', delta: '+1.1%', description: 'AI数字分身购买人数 / 当前参与人数', subText: '3,280 / 8,420 人', tone: 'orange', icon: 'trend' },
      { key: 'aiStrategyPushMonitor', name: 'AI策略推送监控', value: '9,860 条', delta: '异常 280 条', description: '该时间范围内 AI 策略推送总数与异常情况', subText: '异常率 2.84% · 下一轮 16:30 · 比赛中', tone: 'green', icon: 'bolt' },
    ],
    tradeTrend: [
      { time: '2026-05-01', amountCny: 10_240_120, trades: 16_180 },
      { time: '2026-05-04', amountCny: 10_840_660, trades: 16_980 },
      { time: '2026-05-07', amountCny: 11_260_900, trades: 17_420 },
      { time: '2026-05-10', amountCny: 10_690_440, trades: 16_840 },
      { time: '2026-05-13', amountCny: 11_480_330, trades: 18_120 },
      { time: '2026-05-15', amountCny: 9_698_430, trades: 17_200 },
    ],
    aiStrategyExecutionParticipation: {
      ...aiStrategyExecutionParticipationBase,
      totalEffectivePushUsers: 9860,
      executedUsers: 6240,
      manualUsers: 2140,
      timeoutUsers: 1480,
      executionRatePct: 63.3,
      items: [
        { name: '用户执行AI策略', count: 6240, percent: 63.3 },
        { name: '用户手动操作', count: 2140, percent: 21.7 },
        { name: '用户超时未执行', count: 1480, percent: 15.0 },
      ],
    },
    seriesComparison: [
      { seriesName: '金丝猴', traderCount: 2_620, tradeAmountCny: 14_104_000, manualUsers: 620, aiExecutedUsers: 1_340 },
      { seriesName: '扬州鳄', traderCount: 2_480, tradeAmountCny: 14_860_000, manualUsers: 580, aiExecutedUsers: 1_420 },
      { seriesName: '大熊猫', traderCount: 2_180, tradeAmountCny: 12_153_000, manualUsers: 520, aiExecutedUsers: 1_160 },
      { seriesName: '雪豹', traderCount: 2_040, tradeAmountCny: 13_092_000, manualUsers: 480, aiExecutedUsers: 1_080 },
    ],
    marketHotRank: [
      { rank: 1, collection: '扬州鳄', volumeCny: 14_860_120, trades: 21_240, changePct: 6.8, heat: 'S' },
      { rank: 2, collection: '金丝猴', volumeCny: 14_104_880, trades: 20_680, changePct: 4.1, heat: 'A' },
      { rank: 3, collection: '雪豹', volumeCny: 13_092_660, trades: 19_110, changePct: 2.2, heat: 'B' },
      { rank: 4, collection: '大熊猫', volumeCny: 12_153_220, trades: 17_880, changePct: -1.1, heat: 'B' },
    ],
    alerts: [
      { time: '2026-05-15 16:18:09', type: '价格异常', target: '扬州鳄 / PID_JCH_0201', risk: '高', status: '待处理' },
      { time: '2026-05-12 15:54:22', type: '重复推送', target: '金丝猴 / Strategy_7F23', risk: '中', status: '处理中' },
      { time: '2026-05-08 15:27:10', type: 'Prompt解析异常', target: 'Prompt_v2.0.0 / 输出字段缺失', risk: '严重', status: '待处理' },
      { time: '2026-05-04 14:48:05', type: '不可执行动作', target: '雪豹 / 推荐参数异常', risk: '高', status: '已忽略' },
      { time: '2026-05-01 14:12:44', type: '状态冲突', target: '大熊猫 / 状态机冲突', risk: '中', status: '已修复' },
    ],
    strategyPushSummary: { ...aiStrategyPushSummaryBase, pushCount: 9860, abnormalStrategyCount: 280, abnormalRatePct: 2.84 },
  },
}

export const collectionPool: CollectionPoolRow[] = [
  { collection: '金丝猴', productId: 'PID_DD_0101', currentStatus: '寄售中', lastPriceCny: 128.6, bestBidCny: 128.1, bestAskCny: 129.7, gapCny: 1.6, bidStatus: '强势', updatedAt: '2026-05-25 16:18:01', risk: '中' },
  { collection: '金丝猴', productId: 'PID_DD_0102', currentStatus: '未挂单', lastPriceCny: 132.4, bestBidCny: 131.6, bestAskCny: 134.2, gapCny: 2.6, bidStatus: '平稳', updatedAt: '2026-05-23 11:17:22', risk: '中' },
  { collection: '扬州鳄', productId: 'PID_JCH_0201', currentStatus: '未挂单', lastPriceCny: 96.2, bestBidCny: 95.7, bestAskCny: 97.8, gapCny: 2.1, bidStatus: '平稳', updatedAt: '2026-05-18 09:17:52', risk: '低' },
  { collection: '扬州鳄', productId: 'PID_JCH_0202', currentStatus: '已撤销', lastPriceCny: 101.4, bestBidCny: 100.3, bestAskCny: 103.9, gapCny: 3.6, bidStatus: '疲弱', updatedAt: '2026-05-10 19:16:40', risk: '中' },
  { collection: '大熊猫', productId: 'PID_MM_0301', currentStatus: '寄售中', lastPriceCny: 221.5, bestBidCny: 219.8, bestAskCny: 225.6, gapCny: 5.8, bidStatus: '疲弱', updatedAt: '2026-05-25 16:17:10', risk: '高' },
  { collection: '大熊猫', productId: 'PID_MM_0302', currentStatus: '已撤销', lastPriceCny: 214.8, bestBidCny: 212.1, bestAskCny: 218.9, gapCny: 6.8, bidStatus: '疲弱', updatedAt: '2026-05-24 08:15:58', risk: '高' },
  { collection: '雪豹', productId: 'PID_DL_0401', currentStatus: '已成交', lastPriceCny: 58.7, bestBidCny: 57.1, bestAskCny: 60.8, gapCny: 3.7, bidStatus: '平稳', updatedAt: '2026-05-20 14:16:01', risk: '中' },
  { collection: '雪豹', productId: 'PID_DL_0402', currentStatus: '寄售中', lastPriceCny: 62.1, bestBidCny: 60.9, bestAskCny: 64.6, gapCny: 3.7, bidStatus: '疲弱', updatedAt: '2026-05-02 10:15:11', risk: '中' },
]

export const gapRank: GapRankRow[] = [
  { collection: '大熊猫', bestBidCny: 212.1, bestAskCny: 218.9, gapCny: 6.8, gapPct: 3.21, riskHint: '卖盘堆积，价差扩大，建议降频并观察回撤风险', risk: '高' },
  { collection: '扬州鳄', bestBidCny: 100.3, bestAskCny: 103.9, gapCny: 3.6, gapPct: 3.59, riskHint: '缺口偏大，成交概率下降，避免追价', risk: '中' },
  { collection: '雪豹', bestBidCny: 60.9, bestAskCny: 64.6, gapCny: 3.7, gapPct: 6.07, riskHint: '盘口稀疏，滑点可能放大，建议缩量', risk: '中' },
  { collection: '金丝猴', bestBidCny: 131.6, bestAskCny: 134.2, gapCny: 2.6, gapPct: 1.98, riskHint: '盘口相对健康，可做市但需注意节奏', risk: '低' },
  { collection: '金丝猴', bestBidCny: 128.1, bestAskCny: 129.7, gapCny: 1.6, gapPct: 1.25, riskHint: '价差收敛，流动性较好', risk: '低' },
  { collection: '扬州鳄', bestBidCny: 95.7, bestAskCny: 97.8, gapCny: 2.1, gapPct: 2.19, riskHint: '轻度价差，保持观察', risk: '低' },
]

export const supplyRank: SupplyRankRow[] = [
  { collection: '大熊猫', askCount: 420, bestAskCny: 225.6, avgAskCny: 228.4, pressure: '高' },
  { collection: '雪豹', askCount: 240, bestAskCny: 64.6, avgAskCny: 63.2, pressure: '中' },
  { collection: '扬州鳄', askCount: 280, bestAskCny: 97.8, avgAskCny: 99.5, pressure: '中' },
  { collection: '金丝猴', askCount: 195, bestAskCny: 129.7, avgAskCny: 131.1, pressure: '低' },
  { collection: '大熊猫', askCount: 388, bestAskCny: 218.9, avgAskCny: 221.0, pressure: '高' },
  { collection: '雪豹', askCount: 210, bestAskCny: 60.8, avgAskCny: 61.4, pressure: '中' },
]

export const volatility: VolatilityRow[] = [
  { collection: '大熊猫', lastPriceCny: 221.5, change1hPct: -2.2, change24hPct: -5.1, trades: 3188, level: '中', risk: '中' },
  { collection: '雪豹', lastPriceCny: 58.7, change1hPct: -3.4, change24hPct: -8.9, trades: 1420, level: '中', risk: '中' },
  { collection: '扬州鳄', lastPriceCny: 101.4, change1hPct: 2.1, change24hPct: 6.4, trades: 1680, level: '中', risk: '中' },
  { collection: '金丝猴', lastPriceCny: 132.4, change1hPct: 0.6, change24hPct: 2.0, trades: 2210, level: '低', risk: '低' },
  { collection: '金丝猴', lastPriceCny: 128.6, change1hPct: 0.9, change24hPct: 4.6, trades: 4022, level: '低', risk: '低' },
  { collection: '大熊猫', lastPriceCny: 214.8, change1hPct: 5.2, change24hPct: 12.1, trades: 1208, level: '高', risk: '高' },
]

export const buyOrders: BuyOrderRow[] = [
  { orderId: 'BID_902341', collection: '扬州鳄', productId: 'PID_JCH_0201', buyerUserId: 'U_120044', buyerIsBot: false, priceCny: 95.7, quantity: 1, status: '已成交', filledSeller: 'U_309912', createdAt: '2026-05-25 15:40:18', filledAt: '2026-05-25 15:42:09', aiTriggered: true, strategyId: 'Strategy_7F23' },
  { orderId: 'BID_902355', collection: '雪豹', productId: 'PID_DL_0401', buyerUserId: 'BOT_1002', buyerIsBot: true, priceCny: 57.1, quantity: 1, status: '待成交', createdAt: '2026-05-25 15:55:44', aiTriggered: true, strategyId: 'Strategy_12A8' },
  { orderId: 'BID_902366', collection: '金丝猴', productId: 'PID_DD_0101', buyerUserId: 'U_882001', buyerIsBot: false, priceCny: 128.1, quantity: 1, status: '已撤销', createdAt: '2026-05-12 14:22:12', aiTriggered: false },
  { orderId: 'BID_902380', collection: '大熊猫', productId: 'PID_MM_0302', buyerUserId: 'BOT_1001', buyerIsBot: true, priceCny: 212.1, quantity: 1, status: '已成交', filledSeller: 'U_990110', createdAt: '2026-05-22 13:10:01', filledAt: '2026-05-22 13:12:08', aiTriggered: true, strategyId: 'Strategy_8C11' },
  { orderId: 'BID_902401', collection: '金丝猴', productId: 'PID_DD_0102', buyerUserId: 'U_442190', buyerIsBot: false, priceCny: 131.6, quantity: 1, status: '待成交', createdAt: '2026-05-25 16:02:39', aiTriggered: false },
  { orderId: 'BID_902420', collection: '金丝猴', productId: 'PID_DD_0102', buyerUserId: 'BOT_1004', buyerIsBot: true, priceCny: 131.6, quantity: 1, status: '待成交', createdAt: '2026-05-24 20:58:07', aiTriggered: true, strategyId: 'Strategy_DD02' },
  { orderId: 'BID_902433', collection: '大熊猫', productId: 'PID_MM_0301', buyerUserId: 'U_113003', buyerIsBot: false, priceCny: 219.8, quantity: 1, status: '已成交', filledSeller: 'BOT_1003', createdAt: '2026-05-19 15:12:30', filledAt: '2026-05-19 15:15:12', aiTriggered: true, strategyId: 'Strategy_2A19' },
]

export const listings: ListingRow[] = [
  { listingId: 'ASK_552210', collection: '大熊猫', productId: 'PID_MM_0301', sellerUserId: 'BOT_1003', sellerIsBot: true, priceCny: 225.6, status: '寄售中', createdAt: '2026-05-19 13:30:18', aiTriggered: true, strategyId: 'Strategy_2A19' },
  { listingId: 'ASK_552232', collection: '扬州鳄', productId: 'PID_JCH_0201', sellerUserId: 'U_301110', sellerIsBot: false, priceCny: 97.8, status: '已成交', buyerUserId: 'BOT_1001', createdAt: '2026-05-25 14:02:31', filledAt: '2026-05-25 14:04:02', aiTriggered: true, strategyId: 'Strategy_7F23' },
  { listingId: 'ASK_552250', collection: '金丝猴', productId: 'PID_DD_0102', sellerUserId: 'U_552901', sellerIsBot: false, priceCny: 134.2, status: '寄售中', createdAt: '2026-05-24 11:40:55', aiTriggered: false },
  { listingId: 'ASK_552266', collection: '雪豹', productId: 'PID_DL_0402', sellerUserId: 'BOT_1002', sellerIsBot: true, priceCny: 64.6, status: '已撤销', createdAt: '2026-05-03 12:20:12', aiTriggered: true, strategyId: 'Strategy_40B2' },
  { listingId: 'ASK_552277', collection: '金丝猴', productId: 'PID_DD_0101', sellerUserId: 'U_880220', sellerIsBot: false, priceCny: 129.7, status: '寄售中', createdAt: '2026-05-25 16:05:18', aiTriggered: false },
  { listingId: 'ASK_552290', collection: '雪豹', productId: 'PID_DL_0401', sellerUserId: 'BOT_1004', sellerIsBot: true, priceCny: 60.8, status: '寄售中', createdAt: '2026-05-22 15:00:08', aiTriggered: true, strategyId: 'Strategy_DD02' },
]

export const trades: TradeRow[] = [
  { tradeId: 'TRD_770091', time: '2026-05-25 15:42:09', collection: '扬州鳄', productId: 'PID_JCH_0201', buyerUserId: 'U_120044', buyerIsBot: false, sellerUserId: 'U_309912', sellerIsBot: false, priceCny: 95.8, amountCny: 95.8, buyerStrategyId: 'Strategy_7F23', aiMediated: true },
  { tradeId: 'TRD_770102', time: '2026-05-24 14:04:02', collection: '扬州鳄', productId: 'PID_JCH_0201', buyerUserId: 'BOT_1001', buyerIsBot: true, sellerUserId: 'U_301110', sellerIsBot: false, priceCny: 97.8, amountCny: 97.8, buyerStrategyId: 'Strategy_7F23', aiMediated: true },
  { tradeId: 'TRD_770144', time: '2026-05-22 13:12:08', collection: '大熊猫', productId: 'PID_MM_0302', buyerUserId: 'BOT_1001', buyerIsBot: true, sellerUserId: 'U_990110', sellerIsBot: false, priceCny: 212.1, amountCny: 212.1, buyerStrategyId: 'Strategy_8C11', aiMediated: true },
  { tradeId: 'TRD_770190', time: '2026-05-25 15:15:12', collection: '大熊猫', productId: 'PID_MM_0301', buyerUserId: 'U_113003', buyerIsBot: false, sellerUserId: 'BOT_1003', sellerIsBot: true, priceCny: 220.2, amountCny: 220.2, sellerStrategyId: 'Strategy_2A19', aiMediated: true },
  { tradeId: 'TRD_770211', time: '2026-05-12 12:58:41', collection: '金丝猴', productId: 'PID_DD_0101', buyerUserId: 'U_778801', buyerIsBot: false, sellerUserId: 'U_881002', sellerIsBot: false, priceCny: 128.6, amountCny: 128.6, aiMediated: false },
  { tradeId: 'TRD_770240', time: '2026-05-25 16:10:10', collection: '雪豹', productId: 'PID_DL_0401', buyerUserId: 'BOT_1004', buyerIsBot: true, sellerUserId: 'U_880220', sellerIsBot: false, priceCny: 60.8, amountCny: 60.8, buyerStrategyId: 'Strategy_DD02', aiMediated: true },
]

const strategyPushSeed: StrategyRow[] = [
  {
    strategyKey: 'STRAT_ACTIVE',
    strategyName: '活跃交易策略',
    userTags: ['活跃交易'],
    strategyId: 'PUSH_7F23',
    pushId: 'PUSH_7F23',
    pushedAt: '2026-05-25 15:39:58',
    strategyVersion: 'Strategy_v2.0.0',
    promptVersion: 'Prompt_v2.0.0',
    userId: 'U_778801',
    aiAvatarPurchased: true,
    robotId: 'BOT_1001',
    collection: '扬州鳄',
    productId: 'PID_JCH_0201',
    type: '推荐收藏',
    action: '推荐收藏',
    recommendedPriceCny: 95.7,
    recommendedQty: 1,
    reason: '盘口健康且热度 A，建议轻量加仓增强撮合概率。',
    status: '已成交',
    aiOutputJson: { action: 'BUY', confidence: 0.82, signals: { gap: 2.1, heat: 'A', botRatio: 0.64, volatility24h: 0.064 }, recommendation: { price: 95.7, qty: 1 } },
  },
  {
    strategyKey: 'STRAT_RISK',
    strategyName: '风险厌恶策略',
    userTags: ['风险厌恶'],
    strategyId: 'PUSH_12A8',
    pushId: 'PUSH_12A8',
    pushedAt: '2026-05-25 15:55:42',
    strategyVersion: 'Strategy_v1.2.0',
    promptVersion: 'Prompt_v1.2.0',
    userId: 'U_881002',
    aiAvatarPurchased: false,
    robotId: 'BOT_1002',
    collection: '雪豹',
    productId: 'PID_DL_0401',
    type: '暂不操作',
    action: '暂不操作',
    recommendedPriceCny: 57.1,
    recommendedQty: 1,
    reason: '短时成交放缓且价差偏大，建议观望并降低推送频率。',
    status: '已推送',
    aiOutputJson: { action: 'HOLD', confidence: 0.71, risk_flags: ['LIQUIDITY_THIN'], recommendation: { price: 57.1, qty: 1 } },
  },
  {
    strategyKey: 'STRAT_ACTIVE',
    strategyName: '活跃交易策略',
    userTags: ['高净值'],
    strategyId: 'PUSH_2A19',
    pushId: 'PUSH_2A19',
    pushedAt: '2026-05-25 15:12:20',
    strategyVersion: 'Strategy_v1.1.0',
    promptVersion: 'Prompt_v1.1.0',
    userId: 'U_990114',
    aiAvatarPurchased: true,
    robotId: 'BOT_1003',
    collection: '大熊猫',
    productId: 'PID_MM_0301',
    type: '调整寄售价',
    action: '调整寄售价',
    recommendedPriceCny: 225.6,
    recommendedQty: 1,
    reason: '卖盘压力高，建议下调寄售价以提升成交概率，避免长期库存占用。',
    status: '已执行',
    aiOutputJson: { action: 'ADJUST_ASK', confidence: 0.66, recommendation: { listing_price: 225.6, qty: 1 }, notes: ['supply_pressure=HIGH', 'drawdown_risk=MEDIUM'] },
  },
  {
    strategyKey: 'STRAT_NEWBIE',
    strategyName: '新手护航策略',
    userTags: ['新手'],
    strategyId: 'PUSH_40B2',
    pushId: 'PUSH_40B2',
    pushedAt: '2026-05-25 12:18:12',
    strategyVersion: 'Strategy_v1.0.0',
    promptVersion: 'Prompt_v1.0.0',
    userId: 'U_880220',
    aiAvatarPurchased: false,
    robotId: 'BOT_1002',
    collection: '金丝猴',
    productId: 'PID_DD_0101',
    type: '推荐寄售',
    action: '推荐寄售',
    recommendedPriceCny: 129.7,
    recommendedQty: 1,
    reason: '趋势稳定且买盘良好，建议部分寄售锁定收益并释放仓位。',
    status: '已失效',
    aiOutputJson: { action: 'LIST', confidence: 0.59, recommendation: { price: 129.7, qty: 1 }, constraints: { min_qty: 1, max_slippage: 0.015 } },
  },
  {
    strategyKey: 'STRAT_RISK',
    strategyName: '风险厌恶策略',
    userTags: ['风险厌恶'],
    strategyId: 'PUSH_DD02',
    pushId: 'PUSH_DD02',
    pushedAt: '2026-05-25 15:58:01',
    strategyVersion: 'Strategy_v2.0.0',
    promptVersion: 'Prompt_v2.0.0',
    userId: 'U_712004',
    aiAvatarPurchased: true,
    robotId: 'BOT_1004',
    collection: '雪豹',
    productId: 'PID_DL_0401',
    type: '风险提醒',
    action: '风险提醒',
    recommendedPriceCny: 60.9,
    recommendedQty: 1,
    reason: '盘口稀疏且价差上升，存在滑点放大风险，建议小仓位试探。',
    status: '已成交',
    aiOutputJson: { action: 'BUY', confidence: 0.62, risk_flags: ['SLIPPAGE_RISK'], recommendation: { price: 60.9, qty: 1 } },
  },
  {
    strategyKey: 'STRAT_ACTIVE',
    strategyName: '活跃交易策略',
    userTags: ['活跃交易'],
    strategyId: 'PUSH_8C11',
    pushId: 'PUSH_8C11',
    pushedAt: '2026-05-25 13:09:41',
    strategyVersion: 'Strategy_v1.2.0',
    promptVersion: 'Prompt_v1.2.0',
    userId: 'U_778801',
    aiAvatarPurchased: false,
    robotId: 'BOT_1001',
    collection: '大熊猫',
    productId: 'PID_MM_0302',
    type: '推荐收藏',
    action: '推荐收藏',
    recommendedPriceCny: 212.1,
    recommendedQty: 1,
    reason: '波动上升但热度保持，建议跟随成交动量进行轻量追价。',
    status: '已成交',
    aiOutputJson: { action: 'BUY', confidence: 0.74, signals: { momentum: 'UP', gap: 6.8, heat: 'B' }, recommendation: { price: 212.1, qty: 1 } },
  },
  {
    strategyKey: 'STRAT_RISK',
    strategyName: '风险厌恶策略',
    userTags: ['风险厌恶'],
    strategyId: 'PUSH_EE90',
    pushId: 'PUSH_EE90',
    pushedAt: '2026-05-25 16:12:11',
    strategyVersion: 'Strategy_v2.0.0',
    promptVersion: 'Prompt_v2.0.0',
    userId: 'U_990114',
    aiAvatarPurchased: false,
    robotId: 'BOT_1003',
    collection: '扬州鳄',
    productId: 'PID_JCH_0202',
    type: '风险提醒',
    action: '风险提醒',
    recommendedPriceCny: 100.3,
    recommendedQty: 1,
    reason: '流动性偏弱且缺口上升，建议降低频率并缩小仓位。',
    status: '已推送',
    aiOutputJson: { action: 'RISK_ALERT', confidence: 0.7, risk_flags: ['LOW_LIQUIDITY'] },
  },
]

function pad2(n: number) {
  return String(n).padStart(2, '0')
}

function makeTime(i: number) {
  const base = new Date(2026, 4, 25, 0, 0, 0)
  base.setDate(base.getDate() - (i % 28))
  const yyyy = base.getFullYear()
  const MM = pad2(base.getMonth() + 1)
  const dd = pad2(base.getDate())
  const HH = pad2(9 + Math.floor(i / 12) % 10)
  const mm = pad2((i * 7) % 60)
  const ss = pad2((i * 13) % 60)
  return `${yyyy}-${MM}-${dd} ${HH}:${mm}:${ss}`
}

function makePushId(n: number) {
  return `PUSH_${n.toString(16).toUpperCase().padStart(4, '0')}`
}

export const strategies: StrategyRow[] = (() => {
  const target = 140
  const result: StrategyRow[] = [...strategyPushSeed]
  const strategyPacks = [
    { key: 'STRAT_CORE', name: 'HOTDOG AI交易策略', tags: ['观察用户'] as UserTag[] },
    { key: 'STRAT_NEWBIE', name: '新手护航策略', tags: ['新手'] as UserTag[] },
    { key: 'STRAT_ACTIVE', name: '活跃交易策略', tags: ['活跃交易'] as UserTag[] },
    { key: 'STRAT_RISK', name: '风险厌恶策略', tags: ['风险厌恶'] as UserTag[] },
  ] as const
  const collections = ['金丝猴', '扬州鳄', '大熊猫', '雪豹'] as const
  const productIds: Record<(typeof collections)[number], string[]> = {
    金丝猴: ['PID_DD_0101', 'PID_DD_0102'],
    扬州鳄: ['PID_JCH_0201', 'PID_JCH_0202'],
    大熊猫: ['PID_MM_0301', 'PID_MM_0302'],
    雪豹: ['PID_DL_0401', 'PID_DL_0402'],
  }
  const promptVersions = ['Prompt_v2.0.0', 'Prompt_v1.2.0', 'Prompt_v1.1.0', 'Prompt_v1.0.0'] as const
  const strategyVersions = ['Strategy_v2.0.0', 'Strategy_v1.2.0', 'Strategy_v1.1.0', 'Strategy_v1.0.0'] as const
  const users = ['U_778801', 'U_881002', 'U_990114', 'U_880220', 'U_712004', 'U_120044'] as const
  const robots = ['BOT_1001', 'BOT_1002', 'BOT_1003', 'BOT_1004'] as const
  const actions = ['推荐收藏', '推荐寄售', '暂不操作', '风险提醒', '调整寄售价'] as const
  const statuses: StrategyStatus[] = ['已成交', '已执行', '已推送', '未执行', '执行失败', '已生成', '已失效']
  const basePriceByCollection: Record<(typeof collections)[number], number> = { 金丝猴: 130, 扬州鳄: 98, 大熊猫: 220, 雪豹: 61 }

  for (let i = 0; result.length < target; i += 1) {
    const pushId = makePushId(0xa000 + i)
    if (result.some((r) => (r.pushId ?? r.strategyId) === pushId)) continue
    const pack = strategyPacks[i % strategyPacks.length]
    const collection = collections[i % collections.length]
    const productId = productIds[collection][i % productIds[collection].length]
    const action = actions[(i * 3) % actions.length]
    const status = statuses[(i * 5) % statuses.length]
    const userId = users[(i * 11) % users.length]
    const robotId = robots[(i * 7) % robots.length]
    const promptVersion = promptVersions[i % promptVersions.length]
    const strategyVersion = strategyVersions[i % strategyVersions.length]
    const base = basePriceByCollection[collection]
    const price = Math.round((base + ((i % 9) - 4) * 0.6) * 10) / 10

    const aiAction =
      action === '推荐收藏' ? 'BUY' : action === '推荐寄售' ? 'LIST' : action === '调整寄售价' ? 'ADJUST_ASK' : action === '风险提醒' ? 'RISK_ALERT' : 'HOLD'
    const aiOutputJson: any =
      aiAction === 'ADJUST_ASK'
        ? { action: aiAction, confidence: 0.55 + ((i % 30) / 100), recommendation: { listing_price: price, qty: 1 } }
        : aiAction === 'LIST'
          ? { action: aiAction, confidence: 0.55 + ((i % 30) / 100), recommendation: { price, qty: 1 } }
          : aiAction === 'BUY'
            ? { action: aiAction, confidence: 0.55 + ((i % 30) / 100), recommendation: { price, qty: 1 } }
            : aiAction === 'RISK_ALERT'
              ? { action: aiAction, confidence: 0.55 + ((i % 30) / 100), risk_flags: ['LOW_LIQUIDITY'] }
              : { action: aiAction, confidence: 0.55 + ((i % 30) / 100), recommendation: { price, qty: 1 } }

    result.push({
      strategyKey: pack.key,
      strategyName: pack.name,
      userTags: pack.tags,
      strategyId: pushId,
      pushId,
      pushedAt: makeTime(i),
      strategyVersion,
      promptVersion,
      userId,
      aiAvatarPurchased: i % 3 === 0,
      robotId,
      collection,
      productId,
      type: action,
      action,
      recommendedPriceCny: price,
      recommendedQty: 1,
      reason: 'Mock：根据用户标签与当前市场状态输出动作建议。',
      status,
      aiOutputJson,
    })
  }
  return result
})()

export const aiTradingStrategy: StrategyMeta = {
  key: 'STRAT_CORE',
  name: 'HOTDOG AI交易策略',
  targetUserTags: ['新手', '活跃交易', '高净值', '风险厌恶'],
  description: '面向不同用户标签，输出差异化推荐动作与风险控制策略。',
  currentVersion: 'Strategy_v2.0.0',
  status: '生效中' as const,
  boundPromptVersion: 'Prompt_v2.0.0',
  updatedAt: '2026-05-25 16:08:12',
  updatedBy: 'admin',
  summary: '统一策略主体，按用户画像/持仓/盘口/风险输出不同动作推荐，并内置滑点与字段校验。',
  pushStatus: '比赛中 · 下一轮 16:30 · 每 30min 推送',
  content:
    'HOTDOG AI交易策略（唯一策略主体）\\n\\n- 输入：用户画像/持仓、盘口、成交趋势、风险标记\\n- 输出：推荐动作（收藏/寄售/观望/风控/调价）与价格/数量/原因\\n- 约束：max_slippage、min_qty、字段校验、去重与频控\\n',
}

export const aiStrategies: StrategyMeta[] = [
  aiTradingStrategy,
  {
    ...aiTradingStrategy,
    key: 'STRAT_NEWBIE',
    name: '新手护航策略',
    targetUserTags: ['新手'],
    description: '更保守的下单与频控，优先降低风险与误触发。',
    summary: '面向新手用户：低频、小仓位、严格风险提示。',
    pushStatus: '比赛中 · 下一轮 16:30 · 每 60min 推送',
  },
  {
    ...aiTradingStrategy,
    key: 'STRAT_ACTIVE',
    name: '活跃交易策略',
    targetUserTags: ['活跃交易', '高频交易'],
    description: '更关注成交动量与盘口变化，适当提升推送频率与成交概率。',
    summary: '面向活跃用户：动量+热度优先，增强撮合与成交。',
    pushStatus: '比赛中 · 下一轮 16:30 · 每 20min 推送',
  },
  {
    ...aiTradingStrategy,
    key: 'STRAT_RISK',
    name: '风险厌恶策略',
    targetUserTags: ['风险厌恶'],
    description: '优先输出风险提醒与观望策略，尽量避免追价与滑点放大。',
    summary: '面向风险厌恶用户：更严格滑点阈值与风险提示。',
    pushStatus: '比赛中 · 下一轮 16:30 · 每 40min 推送',
  },
]

export const prompts: PromptRow[] = [
  {
    version: 'Prompt_v2.0.0',
    name: '交易大赛主策略（做市+风控）',
    scenario: '风控策略',
    createdAt: '2026-05-10 10:20:00',
    effectiveAt: '2026-05-18 09:00:00',
    status: '生效中',
    owner: 'admin',
    strategyCount: 824,
    abnormalCount: 12,
    updatedAt: '2026-05-24 21:40:18',
    inputSpec: ['collection', 'item_id', 'orderbook', 'recent_trades', 'inventory', 'risk_flags'],
    outputSpec: ['action', 'price', 'qty', 'confidence', 'reason', 'risk_flags', 'constraints'],
    keyRules: ['禁止输出 qty=0 的 BUY/LIST', 'risk_flags 包含 SLIPPAGE_RISK 时必须降低 qty', '输出 JSON 必须包含 action/price/qty/confidence'],
    body:
      '你是 HOTDOG AI交易大赛的策略引擎，目标是在控制风险的前提下提升成交量与收益。\n\n输入：{collection, item_id, orderbook, recent_trades, inventory, risk_flags}\n\n输出（严格 JSON）：\n{\n  "action": "BUY|LIST|ADJUST_ASK|HOLD|RISK_ALERT",\n  "price": number,\n  "qty": number,\n  "confidence": number,\n  "reason": string,\n  "risk_flags": string[],\n  "constraints": { "max_slippage": number, "min_qty": number }\n}\n\n关键规则：\n- price 必须位于合理区间（best_bid ~ best_ask）或附带解释\n- qty 必须为正整数\n- confidence 取值范围 0~1\n- 当市场波动等级为高时，优先输出 RISK_ALERT 或降低 qty\n',
  },
  {
    version: 'Prompt_v1.2.0',
    name: '动量追踪策略（轻量）',
    scenario: '收藏推荐策略',
    createdAt: '2026-05-02 14:00:00',
    effectiveAt: '2026-05-08 10:00:00',
    status: '已停用',
    owner: 'algo',
    strategyCount: 640,
    abnormalCount: 18,
    updatedAt: '2026-05-16 19:12:51',
    inputSpec: ['collection', 'item_id', 'trend', 'heat', 'gap', 'bot_ratio'],
    outputSpec: ['action', 'price', 'qty', 'confidence', 'signals', 'reason'],
    keyRules: ['动量为 UP 且 heat>=B 时可 BUY', 'gap>5% 时降低 qty', '输出不得包含多余字段'],
    body:
      '你是动量策略模块。优先识别短时动量与成交簇。\n\n输出严格 JSON：\n{\n  "action": "BUY|HOLD",\n  "price": number,\n  "qty": number,\n  "confidence": number,\n  "signals": { "momentum": "UP|DOWN|FLAT", "gap": number, "heat": "S|A|B|C" },\n  "reason": string\n}\n',
  },
  {
    version: 'Prompt_v1.1.0',
    name: '寄售调价助手（风控优先）',
    scenario: '寄售推荐策略',
    createdAt: '2026-04-28 11:10:00',
    effectiveAt: '2026-05-04 09:00:00',
    status: '已停用',
    owner: 'operator',
    strategyCount: 392,
    abnormalCount: 9,
    updatedAt: '2026-05-12 16:02:33',
    inputSpec: ['inventory', 'best_bid', 'best_ask', 'supply_pressure'],
    outputSpec: ['action', 'listing_price', 'qty', 'confidence', 'notes'],
    keyRules: ['supply_pressure=HIGH 时 listing_price 贴近 best_bid', '不得输出 listing_price < 0', 'qty 必须 <= 持仓'],
    body:
      '你是寄售调价助手。目标是更快成交并减少库存风险。\n\n输出严格 JSON：\n{\n  "action": "LIST|ADJUST_ASK",\n  "listing_price": number,\n  "qty": number,\n  "confidence": number,\n  "notes": string[]\n}\n',
  },
  {
    version: 'Prompt_v1.0.0',
    name: '基础寄售策略（保守）',
    scenario: '寄售推荐策略',
    createdAt: '2026-04-20 09:00:00',
    effectiveAt: '2026-04-22 09:00:00',
    status: '草稿',
    owner: 'algo',
    strategyCount: 120,
    abnormalCount: 6,
    updatedAt: '2026-04-25 12:09:19',
    inputSpec: ['best_bid', 'best_ask', 'inventory_qty'],
    outputSpec: ['action', 'price', 'qty', 'confidence', 'reason'],
    keyRules: ['默认少量寄售，避免砸盘', 'price 不得超过 best_ask*1.1', 'qty 最小为 1'],
    body: '你是基础寄售策略。偏保守，适合低波动标的。\n\n输出 JSON：{action, price, qty, confidence, reason}\n',
  },
]

const bugSeed: BugRow[] = [
  { bugId: 'BUG_880012', time: '2026-05-25 15:27:10', strategyId: 'PUSH_12A8', pushId: 'PUSH_12A8', strategyVersion: 'Strategy_v1.2.0', promptVersion: 'Prompt_v1.2.0', userId: 'U_881002', robotId: 'BOT_1002', collection: '雪豹', productId: 'PID_DL_0401', action: '暂不操作', type: 'Prompt解析异常', risk: '严重', description: 'AI 输出缺少 confidence 字段，解析器降级后导致状态不一致。', status: '待处理', handler: 'operator', aiOutputJson: { action: 'HOLD', price: 57.1, qty: 0, signals: { momentum: 'FLAT' } } },
  { bugId: 'BUG_880021', time: '2026-05-25 16:18:09', strategyId: 'PUSH_7F23', pushId: 'PUSH_7F23', strategyVersion: 'Strategy_v2.0.0', promptVersion: 'Prompt_v2.0.0', userId: 'U_778801', robotId: 'BOT_1001', collection: '扬州鳄', productId: 'PID_JCH_0201', action: '推荐收藏', type: '价格异常', risk: '高', description: '推荐价接近 best_ask，但执行价发生小幅追价，需确认滑点阈值生效。', status: '处理中', handler: 'admin', aiOutputJson: { action: 'BUY', price: 95.7, qty: 6, confidence: 0.82, constraints: { max_slippage: 0.015 } }, relatedTradeId: 'TRD_770091' },
  { bugId: 'BUG_880030', time: '2026-05-25 15:54:22', strategyId: 'PUSH_2A19', pushId: 'PUSH_2A19', strategyVersion: 'Strategy_v1.1.0', promptVersion: 'Prompt_v1.1.0', userId: 'U_990114', robotId: 'BOT_1003', collection: '大熊猫', productId: 'PID_MM_0301', action: '调整寄售价', type: '重复推送', risk: '中', description: '同一寄售调价在 2 分钟内重复推送 3 次，疑似去重键缺失。', status: '待处理', handler: 'operator', aiOutputJson: { action: 'ADJUST_ASK', listing_price: 225.6, qty: 2, confidence: 0.66 } },
  { bugId: 'BUG_880044', time: '2026-05-25 14:48:05', strategyId: 'PUSH_40B2', pushId: 'PUSH_40B2', strategyVersion: 'Strategy_v1.0.0', promptVersion: 'Prompt_v1.0.0', userId: 'U_880220', robotId: 'BOT_1002', collection: '金丝猴', productId: 'PID_DD_0101', action: '推荐寄售', type: '不可执行动作', risk: '高', description: '推荐寄售数量超过持仓数量，执行层拒绝。', status: '已修复', handler: 'algo', aiOutputJson: { action: 'LIST', price: 129.7, qty: 80, confidence: 0.59 } },
  { bugId: 'BUG_880051', time: '2026-05-25 14:12:44', strategyId: 'PUSH_2A19', pushId: 'PUSH_2A19', strategyVersion: 'Strategy_v1.1.0', promptVersion: 'Prompt_v1.1.0', userId: 'U_990114', robotId: 'BOT_1003', collection: '大熊猫', productId: 'PID_MM_0301', action: '调整寄售价', type: '状态冲突', risk: '中', description: '寄售单已撤销仍被执行，需核查状态机顺序与重试逻辑。', status: '已忽略', handler: 'admin', aiOutputJson: { action: 'ADJUST_ASK', listing_price: 225.6, qty: 2, confidence: 0.66 } },
  { bugId: 'BUG_880063', time: '2026-05-25 13:18:40', strategyId: 'PUSH_DD02', pushId: 'PUSH_DD02', strategyVersion: 'Strategy_v2.0.0', promptVersion: 'Prompt_v2.0.0', userId: 'U_712004', robotId: 'BOT_1004', collection: '雪豹', productId: 'PID_DL_0401', action: '风险提醒', type: '高风险推送', risk: '高', description: '盘口稀疏，仍推送 BUY，风险提醒字段缺失建议补全。', status: '处理中', handler: 'operator', aiOutputJson: { action: 'BUY', price: 60.9, qty: 1, risk_flags: ['SLIPPAGE_RISK'] } },
  { bugId: 'BUG_880071', time: '2026-05-25 12:56:10', strategyId: 'PUSH_8C11', pushId: 'PUSH_8C11', strategyVersion: 'Strategy_v1.2.0', promptVersion: 'Prompt_v1.2.0', userId: 'U_778801', robotId: 'BOT_1001', collection: '大熊猫', productId: 'PID_MM_0302', action: '推荐收藏', type: '逻辑冲突', risk: '中', description: '动量为 DOWN 时仍输出 BUY，需校验 signals 计算逻辑。', status: '待处理', handler: 'algo', aiOutputJson: { action: 'BUY', price: 212.1, qty: 2, confidence: 0.74, signals: { momentum: 'DOWN' } } },
  { bugId: 'BUG_880099', time: '2026-05-25 11:26:22', strategyId: 'PUSH_EE90', pushId: 'PUSH_EE90', strategyVersion: 'Strategy_v2.0.0', promptVersion: 'Prompt_v2.0.0', userId: 'U_990114', robotId: 'BOT_1003', collection: '扬州鳄', productId: 'PID_JCH_0202', action: '风险提醒', type: '策略无结果', risk: '低', description: '风险提醒输出缺少 recommendation 字段，导致前端展示不完整。', status: '待处理', handler: 'operator', aiOutputJson: { action: 'RISK_ALERT', confidence: 0.7 } },
]

export const bugs: BugRow[] = (() => {
  const target = 120
  const result: BugRow[] = [...bugSeed]
  const types = ['Prompt解析异常', '价格异常', '重复推送', '不可执行动作', '状态冲突', '高风险推送', '逻辑冲突', '策略无结果'] as const
  const risks: RiskLevel[] = ['低', '中', '高', '严重']
  const statuses: BugStatus[] = ['待处理', '处理中', '已修复', '已忽略']
  for (let i = 0; result.length < target; i += 1) {
    const src = strategies[(i * 7) % strategies.length]
    const pushId = src.pushId ?? src.strategyId
    const bugId = `BUG_${(900000 + i).toString()}`
    if (result.some((b) => b.bugId === bugId)) continue
    const type = types[(i * 5) % types.length]
    const risk = risks[(i * 11) % risks.length]
    const status = statuses[(i * 13) % statuses.length]
    result.push({
      bugId,
      time: src.pushedAt,
      strategyId: pushId,
      pushId,
      strategyVersion: src.strategyVersion,
      promptVersion: src.promptVersion,
      userId: src.userId,
      robotId: src.robotId,
      collection: src.collection,
      productId: src.productId,
      action: src.action,
      type,
      risk,
      description: `Mock：${type}（用于测试异常列表性能与筛选）`,
      status,
      handler: 'operator',
      aiOutputJson: src.aiOutputJson,
    } as BugRow)
  }
  return result
})()
