import React, { useState } from 'react';
import { generateSmartAnswer } from '../services/geminiService';
import { Search, MessageCircleQuestion, Send, Loader2 } from 'lucide-react';

export const QASection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAnswer(null);
    setError(null);

    try {
      const result = await generateSmartAnswer(query);
      setAnswer(result);
    } catch (err) {
      setError('抱歉，服务暂时繁忙，请稍后再试。');
    } finally {
      setIsLoading(false);
    }
  };

  const commonQuestions = [
    "会员积分没到账怎么办？",
    "东芝冰箱有什么核心技术？",
    "如何成为钻石会员？",
    "UFB超微泡是什么？"
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Search Box */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <MessageCircleQuestion className="w-5 h-5 text-[#DA291C] mr-2" />
          智能业务问答
        </h2>
        
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            className="w-full p-4 pr-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition text-gray-700 bg-gray-50"
            placeholder="输入问题，如：积分规则、冰箱介绍..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 top-2 bottom-2 bg-[#DA291C] text-white p-2 rounded-lg hover:bg-red-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>

        {/* Quick Links */}
        {!answer && !isLoading && (
          <div className="mt-6">
            <p className="text-xs text-gray-400 mb-3">猜你想问：</p>
            <div className="flex flex-wrap gap-2">
              {commonQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(q);
                    // Slight delay to allow state update before trigger (optional, but cleaner to just fill input)
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs px-3 py-2 rounded-full transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Answer Section */}
      {isLoading && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-gray-500 min-h-[200px]">
          <Loader2 className="w-8 h-8 animate-spin text-[#DA291C] mb-3" />
          <p className="text-sm">正在查询知识库...</p>
        </div>
      )}

      {answer && (
        <div className="bg-white rounded-2xl shadow-xl border-t-4 border-[#DA291C] overflow-hidden">
          <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex items-center">
             <div className="w-8 h-8 rounded-full bg-[#DA291C] text-white flex items-center justify-center font-bold text-sm mr-3">
               AI
             </div>
             <p className="font-bold text-gray-800">回答助手</p>
          </div>
          <div 
            className="p-6 prose prose-red max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ 
              __html: answer.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
            }}
          />
        </div>
      )}
      
      {error && (
         <div className="text-center text-red-500 text-sm py-4">{error}</div>
      )}
    </div>
  );
};