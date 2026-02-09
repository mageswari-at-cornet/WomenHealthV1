import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
}

interface ChatSidebarProps {
  isOpen: boolean;
}

export function ChatSidebar({ isOpen }: ChatSidebarProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      message: 'Hello! How can I help you with this patient\'s PCOS analysis today?',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      message: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        message: getBotResponse(inputMessage),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    if (lowerInput.includes('pcos') || lowerInput.includes('phenotype')) {
      return 'This patient has been classified as Type B (Hyperandrogenic Anovulatory) PCOS with 75% confidence. The key characteristics include hyperandrogenism and ovulatory dysfunction.';
    } else if (lowerInput.includes('treatment') || lowerInput.includes('plan')) {
      return 'Based on the Rotterdam criteria assessment, treatment should focus on managing hyperandrogenism symptoms and addressing ovulatory dysfunction. Consider hormonal therapy and lifestyle modifications.';
    } else if (lowerInput.includes('symptom')) {
      return 'The patient is presenting with Facial Hair, Pelvic Pain, Bloating, and Irregular Periods. These symptoms align with the Hyperandrogenic Anovulatory phenotype.';
    } else if (lowerInput.includes('lab') || lowerInput.includes('test')) {
      return 'Recent lab results show elevated AMH levels and normal testosterone. The hormonal profile supports the PCOS Type B classification.';
    } else {
      return 'I can help you with information about PCOS phenotypes, treatment recommendations, patient symptoms, and lab results. What would you like to know?';
    }
  };

  return (
    <div 
      className={cn(
        'fixed right-0 top-[73px] bottom-0 bg-black border-l border-blue-600/30 flex flex-col transition-all duration-300 z-40',
        isOpen ? 'w-96 opacity-100' : 'w-0 opacity-0 overflow-hidden'
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-blue-600/30 bg-black/80">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-white">Chat</h3>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              'flex gap-3',
              msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            <div
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                msg.type === 'user'
                  ? 'bg-blue-600'
                  : 'bg-blue-600/20 border border-blue-600'
              )}
            >
              {msg.type === 'user' ? (
                <User className="w-4 h-4 text-white" />
              ) : (
                <Bot className="w-4 h-4 text-blue-400" />
              )}
            </div>
            <div
              className={cn(
                'max-w-[80%] rounded-2xl px-4 py-3',
                msg.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-black/60 border border-white/10 text-gray-300'
              )}
            >
              <p className="text-sm">{msg.message}</p>
              <span className="text-[10px] opacity-60 mt-1 block">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-blue-600/30 bg-black/80">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about PCOS..."
            className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-600"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="p-3 rounded-xl bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
