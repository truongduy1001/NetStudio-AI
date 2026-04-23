import React, { useState } from 'react';
import { useAppStore } from '@/store';
import { Bot, Send, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '../hooks/useTranslation';

export const CopilotPanel = () => {
  const { aiMessages, addAiMessage, aiLoading, setAiLoading } = useAppStore();
  const [input, setInput] = useState('');
  const { t } = useTranslation();

  const handleSend = () => {
    if (!input.trim()) return;
    
    addAiMessage({ role: 'user', content: input });
    setInput('');
    setAiLoading(true);
    
    // Mock AI response
    setTimeout(() => {
      setAiLoading(false);
      addAiMessage({
        role: 'assistant',
        content: "I've analyzed your request. Based on typical enterprise patterns, I recommend placing a firewall between the core router and the cloud connection. I can automatically generate this topology update if you'd like."
      });
    }, 1500);
  };

  return (
    <div className="w-[300px] bg-white border-l border-gray-200 h-full flex flex-col z-10">
      <div className="p-4 border-b border-gray-200 flex items-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
        <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-gray-500">{t.copilot.copilotThread}</div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 bg-gray-50/50">
        <div className="flex flex-col gap-2">
          {aiMessages.map((msg) => (
            <div key={msg.id} className={cn(
              "px-3 py-2 text-[13px] rounded-[12px] max-w-[90%]",
              msg.role === 'user' 
                ? "bg-gray-200 text-gray-900 self-end rounded-br-sm" 
                : "bg-blue-600 text-white self-start rounded-bl-sm"
            )}>
              <p className="leading-relaxed">{msg.id === '1' ? t.copilot.initialMsg : msg.content}</p>
            </div>
          ))}
          {aiLoading && (
            <div className="bg-blue-600 text-white self-start px-3 py-2 text-[13px] rounded-[12px] rounded-bl-sm flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t.copilot.thinking}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-3 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={t.copilot.askAi}
            className="flex-1 border border-gray-200 rounded-md px-2.5 py-1.5 text-[12px] focus:outline-none focus:border-blue-600"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || aiLoading}
            className="bg-blue-600 text-white p-1.5 rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors flex-shrink-0 flex items-center justify-center"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};
