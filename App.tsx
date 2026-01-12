import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { QASection } from './components/QASection';
import { ApplianceCategory, CustomerProfile, GenerationParams, GeneratedScript, ToneStyle } from './types';
import { generateSalesScript } from './services/geminiService';
import { Share2, MessageSquareText, PenTool } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'copywriting' | 'qa'>('copywriting');

  const [params, setParams] = useState<GenerationParams>({
    category: ApplianceCategory.REFRIGERATOR,
    modelName: '',
    customerProfile: CustomerProfile.YOUNG_COUPLE,
    keySellingPoint: '',
    tone: ToneStyle.LIFESTYLE
  });

  const [result, setResult] = useState<GeneratedScript | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const generatedScript = await generateSalesScript(params);
      setResult(generatedScript);
    } catch (err: any) {
      setError(err.message || '生成失败，请稍后重试。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#DA291C] rounded-lg flex items-center justify-center shadow-lg">
               <span className="text-white font-bold text-xl tracking-tighter">TOS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">东芝导购全能助手</h1>
              <p className="text-xs text-gray-500 font-medium">Toshiba Sales AI Companion</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center text-[#DA291C] font-semibold text-sm bg-red-50 px-3 py-1 rounded-full">
            <Share2 className="w-4 h-4 mr-1.5" />
            <span>私域运营版</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6">
        {/* Tab Switcher */}
        <div className="flex p-1 bg-gray-200 rounded-xl mb-8">
          <button
            onClick={() => setActiveTab('copywriting')}
            className={`flex-1 flex items-center justify-center py-2.5 text-sm font-bold rounded-lg transition-all ${
              activeTab === 'copywriting'
                ? 'bg-white text-[#DA291C] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <PenTool className="w-4 h-4 mr-2" />
            文案生成
          </button>
          <button
            onClick={() => setActiveTab('qa')}
            className={`flex-1 flex items-center justify-center py-2.5 text-sm font-bold rounded-lg transition-all ${
              activeTab === 'qa'
                ? 'bg-white text-[#DA291C] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <MessageSquareText className="w-4 h-4 mr-2" />
            智能问答
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'copywriting' ? (
          <div className="grid grid-cols-1 gap-8 animate-fade-in-up">
            {/* Welcome Message */}
            {!result && !isLoading && (
              <div className="text-center mb-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">打造爆款朋友圈</h2>
                <p className="text-gray-600">
                  输入产品亮点，AI自动生成高互动、高颜值的种草文案与配图建议。
                </p>
              </div>
            )}

            {/* Input Section */}
            <section>
              <InputForm 
                params={params} 
                setParams={setParams} 
                onGenerate={handleGenerate}
                isLoading={isLoading}
              />
            </section>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center animate-pulse">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            {/* Result Section */}
            <section>
              <ResultCard data={result} />
            </section>
          </div>
        ) : (
          /* QA Section */
          <QASection />
        )}

        {/* Footer */}
        <div className="mt-8 text-center pb-8">
          <p className="text-xs text-gray-400 uppercase tracking-widest">
            Committed to People, Committed to the Future.
          </p>
          <p className="text-xs text-gray-300 mt-1">
            TOSHIBA
          </p>
        </div>
      </main>
    </div>
  );
}