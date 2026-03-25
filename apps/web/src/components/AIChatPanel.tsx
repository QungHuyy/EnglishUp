import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, Sparkles, Loader2 } from 'lucide-react';
import { apiClient } from '../api/client';
import { ContentBlock } from '@englishup/shared-types';

interface AiMsg {
  role: string;
  content: string;
  timestamp?: Date;
}

interface AIChatPanelProps {
  lessonId: string;
  isOpen: boolean;
  onClose: () => void;
  activeBlock?: ContentBlock;
}

export const AIChatPanel: React.FC<AIChatPanelProps> = ({ lessonId, isOpen, onClose, activeBlock }) => {
  const [messages, setMessages] = useState<AiMsg[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionLoaded, setSessionLoaded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !sessionLoaded) {
      apiClient.get<any>(`/user/ai/${lessonId}`).then((res: any) => {
         if (res.data) {
           setMessages(res.data.messages || []);
           setSessionLoaded(true);
         }
      }).catch(console.error);
    }
  }, [isOpen, lessonId, sessionLoaded]);

  useEffect(() => {
     if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  // Build block context string for the AI
  const getBlockContext = (): string => {
    if (!activeBlock) return 'Student is browsing the lesson (no specific block selected).';
    
    const d = activeBlock.data as any;
    switch (activeBlock.type) {
      case 'RICH_TEXT':
      case 'READING_PASSAGE':
      case 'GRAMMAR_NOTE':
        return `[Theory Content]\n${d.text || d.content || ''}`;
      case 'QUIZ':
        return `[Quiz Question]\nQuestion: ${d.question || ''}\nOptions: ${(d.options || []).map((o: any) => o.text).join(', ')}`;
      case 'FILL_BLANK':
        return `[Fill in the Blank Exercise]\nSentence: ${d.sentence || d.text || ''}`;
      case 'SPEAKING_PRONUNCIATION':
        return `[Pronunciation Exercise]\nTarget text to read: "${d.text || ''}"`;
      case 'SPEAKING_ROLEPLAY':
        return `[Roleplay Conversation]\nScenario: ${d.title || ''}\nPrompt: ${d.scenarioPrompt || ''}`;
      case 'VIDEO_PLAYER':
        return `[Video Content]\nThe student is watching a lesson video.`;
      case 'AUDIO_CLIP':
        return `[Audio Content]\nThe student is listening to an audio clip.`;
      case 'FLASHCARD':
        return `[Flashcard Set]\nCards: ${(d.cards || []).map((c: any) => `${c.front} → ${c.back}`).join('; ')}`;
      default:
        return `[${activeBlock.type}]\n${JSON.stringify(d).slice(0, 500)}`;
    }
  };

  const sendMessage = async () => {
     if (!input.trim() || isLoading) return;
     const text = input.trim();
     setInput('');
     setIsLoading(true);
     setMessages(prev => [...prev, { role: 'user', content: text }]);

     try {
       const res = await apiClient.post<any>(`/user/ai/${lessonId}/message`, { 
         message: text, 
         context: getBlockContext() 
       });
       if (res.data) {
          setMessages(prev => [...prev, res.data]);
       }
     } catch(err) {
       console.error(err);
       setMessages(prev => [...prev, { role: 'model', content: 'Xin lỗi, có lỗi xảy ra. Hãy thử lại!' }]);
     } finally {
       setIsLoading(false);
     }
  };

  if (!isOpen) return null;

  // Show what block the AI is helping with
  const blockLabel = activeBlock ? {
    'RICH_TEXT': '📖 Lý thuyết',
    'QUIZ': '❓ Câu hỏi Quiz',
    'FILL_BLANK': '✏️ Điền từ',
    'SPEAKING_PRONUNCIATION': '🎤 Phát âm',
    'SPEAKING_ROLEPLAY': '💬 Hội thoại',
    'VIDEO_PLAYER': '🎬 Video',
    'AUDIO_CLIP': '🔊 Audio',
    'FLASHCARD': '📇 Flashcard',
    'READING_PASSAGE': '📖 Đọc hiểu',
    'GRAMMAR_NOTE': '📝 Ngữ pháp',
  }[activeBlock.type] || activeBlock.type : null;

  return (
    <div className="fixed right-0 top-0 bottom-0 w-full md:w-[400px] bg-panel border-l border-white/10 shadow-2xl z-50 flex flex-col">
       {/* Header */}
       <div className="flex items-center justify-between p-4 border-b border-white/5 bg-gray-900">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
               <Bot size={20} />
             </div>
             <div>
               <h3 className="font-bold text-white leading-tight">AI Tutor</h3>
               <p className="text-xs text-primary-light flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success"></span> Online via Gemini</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition">
            <X size={20} />
          </button>
       </div>

       {/* Block Context Indicator */}
       {blockLabel && (
          <div className="px-4 py-2 bg-primary/10 border-b border-primary/20 text-xs text-primary flex items-center gap-2">
             <span>Đang hỗ trợ:</span>
             <span className="font-bold">{blockLabel}</span>
          </div>
       )}

       {/* Messages */}
       <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {messages.map((m, i) => (
             <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-tl-none'}`}>
                   {m.content}
                </div>
             </div>
          ))}
          {isLoading && (
             <div className="flex justify-start">
               <div className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                 <Loader2 className="w-4 h-4 text-primary animate-spin" />
                 <span className="text-sm text-gray-400 leading-none">AI đang trả lời...</span>
               </div>
             </div>
          )}
       </div>

       {/* Input */}
       <div className="p-4 border-t border-white/5 bg-gray-900">
          <div className="relative flex items-center">
             <input 
               autoFocus
               type="text" 
               className="input-field w-full pr-12 bg-black/50 border-gray-700 py-3 rounded-full"
               placeholder="Hỏi về nội dung đang học..."
               value={input}
               onChange={e => setInput(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && sendMessage()}
             />
             <button onClick={sendMessage} disabled={!input.trim() || isLoading} className="absolute right-2 p-2 rounded-full bg-primary text-white hover:bg-primary-light disabled:opacity-50 transition">
               <Send size={16} />
             </button>
          </div>
          <div className="text-center mt-2 text-xs text-gray-500 flex items-center justify-center gap-1">
             <Sparkles size={12} className="text-accent" /> Powered by Google Gemini
          </div>
       </div>
    </div>
  );
};
