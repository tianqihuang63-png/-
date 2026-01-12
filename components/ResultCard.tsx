import React from 'react';
import { GeneratedScript } from '../types';
import { Copy, Check, MessageCircle, Image as ImageIcon } from 'lucide-react';

interface ResultCardProps {
  data: GeneratedScript | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copied, setCopied] = React.useState(false);

  if (!data) return null;

  const handleCopy = () => {
    // Strip HTML tags for clipboard text
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = data.content.replace(/<br>/g, "\n");
    const textToCopy = tempDiv.textContent || tempDiv.innerText || "";
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-t-4 border-[#DA291C] overflow-hidden animate-fade-in-up">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center">
            <MessageCircle className="w-6 h-6 text-[#DA291C] mr-2" />
            {data.title}
          </h2>
          <button
            onClick={handleCopy}
            className={`flex items-center px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              copied 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
            {copied ? '已复制' : '复制文案'}
          </button>
        </div>

        {/* Script Content */}
        <div 
          className="prose prose-red max-w-none text-gray-800 bg-gray-50 p-5 rounded-xl border border-gray-100 leading-relaxed font-medium whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: data.content }}
        />

        {/* Sales Tips */}
        {data.tips.length > 0 && (
          <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
            <div className="flex items-center mb-3">
              <ImageIcon className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="font-bold text-gray-800">配图建议 (Image Ideas)</h3>
            </div>
            <ul className="space-y-2">
              {data.tips.map((tip, index) => (
                <li key={index} className="flex items-start text-sm text-gray-700">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-200 text-blue-600 flex items-center justify-center text-xs font-bold mr-2 mt-0.5">
                    {index + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};