export enum ApplianceCategory {
  REFRIGERATOR = '冰箱 (星级料理)',
  WASHING_MACHINE = '洗衣机 (UFB超微泡)',
  RICE_COOKER = '电饭煲 (真空压力)',
  MICROWAVE_OVEN = '微波炉/水波炉',
  DISHWASHER = '洗碗机',
  WATER_HEATER = '燃热/电热',
  MEMBER_RIGHTS = '会员权益/积分活动 (新)',
  OTHER = '其他'
}

export enum CustomerProfile {
  YOUNG_COUPLE = '新婚/年轻夫妇 (注重颜值、科技)',
  FAMILY_WITH_KIDS = '有娃家庭 (注重健康、除菌、大容量)',
  ELDERLY = '长辈/退休人群 (注重操作简单、耐用、传统)',
  TECH_ENTHUSIAST = '参数党/极客 (注重黑科技、具体指标)',
  PRICE_SENSITIVE = '价格敏感型 (注重性价比、活动)',
  PREMIUM_USER = '高端品质生活 (注重品牌、质感、服务)'
}

export enum ToneStyle {
  LIFESTYLE = '生活种草 (高颜值/温馨/场景感)',
  PROMOTION = '活动大促 (限时优惠/紧迫感)',
  KNOWLEDGE = '干货科普 (专家人设/避坑指南)',
  EMOTIONAL = '情感共鸣 (深夜走心/家庭关爱)',
  MINIMALIST = '极简高级 (短句/留白/格调)'
}

export interface GenerationParams {
  category: ApplianceCategory;
  modelName: string;
  customerProfile: CustomerProfile;
  keySellingPoint: string;
  tone: ToneStyle;
}

export interface GeneratedScript {
  id: string;
  title: string;
  content: string;
  tips: string[];
}