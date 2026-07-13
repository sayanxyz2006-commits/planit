/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, EventPlan } from '../types';
import { MessageSquare, X, Send, Sparkles, Loader2, Minimize2 } from 'lucide-react';

interface AIChatbotProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  currentPlan: EventPlan | null;
  isOpen: boolean;
  onToggleOpen: () => void;
}

const TEMPLATE_PROMPTS = [
  "I have ₹5,00,000 for a wedding.",
  "Suggest a birthday party under ₹50,000.",
  "How can I reduce my event cost?",
  "Recommend photographers in Kolkata.",
  "Create a Bengali wedding schedule."
];

export const AIChatbot: React.FC<AIChatbotProps> = ({
  messages,
  onSendMessage,
  isLoading,
  currentPlan,
  isOpen,
  onToggleOpen
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleSelectTemplate = (prompt: string) => {
    if (isLoading) return;
    onSendMessage(prompt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ai-chatbot-root">
      
      {/* FLOATING ACTION BUTTON */}
      {!isOpen && (
        <button
          onClick={onToggleOpen}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 text-white shadow-xl shadow-rose-300/30 hover:scale-105 active:scale-95 transition-all cursor-pointer group flex items-center justify-center"
          id="btn-chatbot-fab"
        >
          <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform" />
          <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400/50 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500" />
          </span>
        </button>
      )}

      {/* CHAT WINDOW */}
      {isOpen && (
        <div 
          className="w-[360px] sm:w-[400px] h-[520px] rounded-3xl border border-rose-100 bg-white/95 backdrop-blur-xl shadow-2xl flex flex-col justify-between overflow-hidden animate-fade-in"
          id="chatbot-window"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-rose-50/80 border-b border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-rose-500" />
              </div>
              <div>
                <h4 className="text-sm font-display font-bold text-slate-800 leading-none">Sweet AI Celebration Advisor</h4>
                <span className="text-[10px] text-rose-500 font-sans font-bold flex items-center gap-1 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  AI Celebration Planner
                </span>
              </div>
            </div>
            
            <button 
              onClick={onToggleOpen}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4" id="chatbot-messages-list">
            
            {/* Introductory assistant greeting */}
            <div className="flex items-start gap-2.5 max-w-[85%]">
              <div className="w-6 h-6 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[10px] shrink-0 font-display text-rose-500 font-bold">
                ✨
              </div>
              <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-2xl rounded-tl-none">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  Welcome! I am your Celebration Magic advisor. Ask me anything about budgeting, color aesthetics, vendor setups, or scheduling!
                </p>
              </div>
            </div>

            {/* Loop actual messages */}
            {messages.map((msg, index) => {
              const isUser = msg.sender === 'user';
              return (
                <div 
                  key={index} 
                  className={`flex items-start gap-2.5 max-w-[85%] ${isUser ? 'ml-auto justify-end' : ''}`}
                >
                  {!isUser && (
                    <div className="w-6 h-6 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[10px] shrink-0 font-display text-rose-500 font-bold">
                      ✨
                    </div>
                  )}
                  <div 
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      isUser 
                        ? 'bg-gradient-to-r from-rose-400 to-amber-400 text-white rounded-tr-none font-semibold shadow-sm' 
                        : 'bg-rose-50/40 border border-rose-100 text-slate-700 font-medium rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className={`block font-sans text-[8px] mt-1 text-right font-bold ${isUser ? 'text-white/80' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* AI is thinking/typing loader */}
            {isLoading && (
              <div className="flex items-start gap-2.5 max-w-[85%]" id="chatbot-loading-indicator">
                <div className="w-6 h-6 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[10px] shrink-0 font-display text-rose-500 animate-spin">
                  ✨
                </div>
                <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick template triggers */}
          {messages.length === 0 && !isLoading && (
            <div className="px-4 pb-2 space-y-1.5 bg-rose-50/20" id="chatbot-templates-section">
              <p className="font-sans text-[9px] text-slate-500 uppercase tracking-wider pl-1 font-bold">Suggested inquiries:</p>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pb-2">
                {TEMPLATE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSelectTemplate(prompt)}
                    className="text-[10px] bg-white hover:bg-rose-50 text-slate-600 border border-rose-100 px-2.5 py-1 rounded-full text-left truncate max-w-full cursor-pointer transition-colors font-medium shadow-sm"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input text form */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-rose-100 flex gap-2" id="chatbot-input-form">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about event setup..."
              className="flex-1 bg-rose-50/40 border border-rose-100 text-xs text-slate-700 rounded-xl py-2 px-3 focus:outline-none focus:border-rose-300 font-semibold"
              id="input-chatbot-text"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="w-8 h-8 rounded-lg bg-gradient-to-r from-rose-400 to-amber-400 disabled:opacity-50 text-white flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
