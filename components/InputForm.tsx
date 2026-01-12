import React from 'react';
import { ApplianceCategory, CustomerProfile, GenerationParams, ToneStyle } from '../types';
import { Sparkles, Share2 } from 'lucide-react';

interface InputFormProps {
  params: GenerationParams;
  setParams: React.Dispatch<React.SetStateAction<GenerationParams>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ params, setParams, onGenerate, isLoading }) => {
  
  const handleChange = (field: keyof GenerationParams, value: string) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  const isMemberRights = params.category === ApplianceCategory.MEMBER_RIGHTS;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <div className="space-y-5">
        
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">推广品类 / 主题</label>
          <select
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-gray-50"
            value={params.category}
            onChange={(e) => handleChange('category', e.target.value)}
          >
            {Object.values(ApplianceCategory).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Model Name Input - Dynamic Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {isMemberRights ? '活动主题' : '具体型号/系列'} 
            <span className="text-gray-400 text-xs font-normal ml-1">
              {isMemberRights ? '(如：积分兑换、新会员注册、生日礼)' : '(可选，如：大白桃、芝味、T11)'}
            </span>
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
            placeholder={isMemberRights ? "例如：新会员注册送好礼" : "例如：GR-RM433"}
            value={params.modelName}
            onChange={(e) => handleChange('modelName', e.target.value)}
          />
        </div>

        {/* Customer Profile */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">目标受众 (谁看这条朋友圈?)</label>
          <select
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-gray-50"
            value={params.customerProfile}
            onChange={(e) => handleChange('customerProfile', e.target.value)}
          >
            {Object.values(CustomerProfile).map((profile) => (
              <option key={profile} value={profile}>{profile}</option>
            ))}
          </select>
        </div>

        {/* Key Selling Point - Dynamic Placeholder */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {isMemberRights ? '推广重点' : '核心卖点/推广主题'}
            <span className="text-gray-400 text-xs font-normal ml-1">(想强调什么?)</span>
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
            placeholder={isMemberRights ? "例如：100天免费试用、积分翻倍、免费清洗" : "例如：618大促、高颜值厨房、宝宝衣服除菌"}
            value={params.keySellingPoint}
            onChange={(e) => handleChange('keySellingPoint', e.target.value)}
          />
        </div>

        {/* Tone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">文案风格</label>
          <select
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-gray-50"
            value={params.tone}
            onChange={(e) => handleChange('tone', e.target.value)}
          >
            {Object.values(ToneStyle).map((tone) => (
              <option key={tone} value={tone}>{tone}</option>
            ))}
          </select>
        </div>

        {/* Generate Button */}
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl flex items-center justify-center space-x-2 text-white font-bold text-lg shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            isLoading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-[#DA291C] hover:bg-red-700 shadow-red-200'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>AI创意构思中...</span>
            </>
          ) : (
            <>
              <Share2 className="w-5 h-5" />
              <span>{isMemberRights ? '生成权益推广文案' : '生成朋友圈文案'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};