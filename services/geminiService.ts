import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ApplianceCategory, GenerationParams, GeneratedScript } from "../types";

// Context derived from the provided PDF OCR
const MEMBER_RIGHTS_CONTEXT = `
【东芝会员权益核心知识库】
1. **会员定义**：在东芝家电小程序注册绑定手机号即可激活。
2. **积分规则 (2024年11月28日后新规)**：
   - 获取：购物 10元 = 10积分 (旧规则是10元=1积分)。
   - 兑换：100积分值 = 1元商品 (旧规则是10积分=1元)。
   - 积分上限：2025年1月起，单用户常规购物积分上限80000，套购上限70000，累计上限150000。
   - 积分有效期：1个自然年。
3. **会员等级与成长值**：
   - 成长值来源：购物实付金额 (1元=1成长值)。
   - 等级划分：
     - 普通会员 (0)
     - 白银会员 (1-4999)
     - 黄金会员 (5000-19999)
     - 铂金会员 (20000-49999)
     - 钻石会员 (≥50000)
   - 成长值有效期：5年 (滚动失效)。
4. **会员权益**：
   - 兑换特权：所有等级均有。
   - 生日积分礼：所有等级均有。
   - 生日实物礼：仅铂金、钻石会员。
   - 宠粉权益升级：晒单种草礼 (至高得1万积分)、免费家电保养 (老用户)、免费厨房改造、100天无免费用 (指定型号)。
5. **套购积分叠加**：
   - 满额2万元：送东芝电水壶 (20000积分)。
   - 满额3万元：送东芝鲜氧循环扇 (30000积分)。
   - 满额5万元：送东芝电热水瓶 (50000积分)。
6. **常见问题**：
   - 积分漏发/未到账：
     - 原因可能包括：积分和支付金额不匹配、系统延迟。
     - 解决方法：登录东芝家电会员小程序 -> 点击“服务” -> 找到“在线客服” -> 提供购买机器的发票凭证等相关信息，客服进行核查补发。
   - 退货：扣除相应成长值/积分。
`;

const generatePrompt = (params: GenerationParams): string => {
  const isMemberTopic = params.category === ApplianceCategory.MEMBER_RIGHTS;

  return `
你是一名资深的东芝(Toshiba)家电社群运营专家和文案策划。请为一线导购员生成一条**微信朋友圈(WeChat Moments)**营销文案。

${isMemberTopic ? `🚨 **特别注意**：本条文案涉及**东芝会员权益**，请严格基于以下知识库内容进行创作，确保规则准确：\n${MEMBER_RIGHTS_CONTEXT}` : ''}

产品品类: ${params.category}
具体型号/系列/活动主题: ${params.modelName || '未指定，请根据品类通用特性生成'}
目标客群: ${params.customerProfile}
核心卖点/推广重点: ${params.keySellingPoint || (isMemberTopic ? '强调积分升值、会员福利或免费服务' : '请自动匹配该品类最吸引该客群的东芝核心技术')}
文案风格: ${params.tone}

要求：
1. **格式要求**: 必须符合朋友圈阅读习惯。多用Emoji表情符号🌟，段落分明，适当空行。
2. **品牌调性**: 结合东芝"日式精工"、"百年品牌"的调性，但不要过于生硬的广告，要像朋友分享生活或好物推荐。
3. **关键元素**: 
   - 包含吸引人的开头（标题党或情感切入）。
   - 巧妙植入${isMemberTopic ? '会员权益规则或福利' : '产品卖点（如：星级料理鲜科技、UFB超微泡等）'}。
   - 结尾包含行动呼吁（如：${isMemberTopic ? '快去小程序查积分、找我领取礼品' : '欢迎私聊咨询、到店体验'}）。
   - **必须包含3-5个相关的话题标签 (Hashtags)**，例如 #东芝 #日式生活 ${isMemberTopic ? '#东芝会员日 #薅羊毛 #积分兑换' : '#装修灵感'}。
4. **"tips" 字段**: 请提供3个**配图建议**，帮助导购员发圈时选择图片。

输出JSON结构：
{
  "title": "文案主题（仅用于内部识别，不发朋友圈）",
  "content": "朋友圈正文内容，包含Emoji和Hashtags，使用HTML <br> 换行",
  "tips": ["配图建议1", "配图建议2", "配图建议3"]
}
`;
};

export const generateSalesScript = async (params: GenerationParams): Promise<GeneratedScript> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found in environment variables.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: generatePrompt(params),
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "文案主题"
            },
            content: {
              type: Type.STRING,
              description: "朋友圈文案内容，包含Emoji和Hashtags，使用<br>换行"
            },
            tips: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "发朋友圈的配图建议"
            }
          },
          required: ["title", "content", "tips"]
        },
        maxOutputTokens: 2000, 
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No content generated.");
    }

    const cleanText = text.replace(/```json\s*|\s*```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(cleanText);
    } catch (e) {
      console.error("JSON Parse Error:", e, "Raw Text:", text);
      throw new Error("生成的格式不正确，请重试。");
    }
    
    return {
      id: Date.now().toString(),
      title: parsed.title,
      content: parsed.content,
      tips: parsed.tips || []
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateSmartAnswer = async (question: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
    你是一名东芝(Toshiba)家电的金牌导购员和售后服务专家。请回答用户的咨询。

    【核心知识库：东芝会员权益与积分】
    ${MEMBER_RIGHTS_CONTEXT}

    【指令】
    1. **会员/积分问题**：如果用户问到会员、积分、权益、未到账等问题，请**严格基于上述知识库**回答，不要编造。
    2. **产品问题**：如果用户问到冰箱、洗衣机、电饭煲等产品介绍，请基于你作为东芝专家的通用知识，介绍该品类的核心技术（必须提及：冰箱-星级料理/雾语/大白桃；洗衣机-UFB超微泡；电饭煲-真空压力IH/本厚釜等）。
    3. **风格**：语气专业、亲切、耐心，像真人客服一样交流。
    4. **格式**：使用Markdown格式，关键信息加粗，分条列出，保持清晰易读。

    用户问题：${question}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        maxOutputTokens: 1000,
      }
    });

    return response.text || "抱歉，我暂时无法回答这个问题，请咨询人工客服。";

  } catch (error) {
    console.error("QA API Error:", error);
    throw error;
  }
};
