import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Heart, Lightbulb, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface BearMessage {
  text: string;
  icon: React.ReactNode;
  duration?: number;
}

const BEAR_MESSAGES: BearMessage[] = [
  { text: "Remember to take breaks while chatting!", icon: <Heart className="w-3 h-3" />, duration: 4000 },
  { text: "I'm here to help make your day brighter!", icon: <Sparkles className="w-3 h-3" />, duration: 4000 },
  { text: "Try asking me about anything - I love to chat!", icon: <Lightbulb className="w-3 h-3" />, duration: 5000 },
  { text: "Don't forget to stay hydrated! 💧", icon: <Heart className="w-3 h-3" />, duration: 4000 },
  { text: "You're doing great! Keep up the curiosity!", icon: <Sparkles className="w-3 h-3" />, duration: 4500 },
  { text: "Need help with anything? Just ask!", icon: <MessageCircle className="w-3 h-3" />, duration: 4000 },
  { text: "I love learning new things with you!", icon: <Lightbulb className="w-3 h-3" />, duration: 4500 },
];

const AI_RESPONSES = [
  "That's a fascinating question! Based on what I know, here's my perspective:",
  "Great question! Let me think about that for you:",
  "I'd be happy to help with that! Here's what I can share:",
  "Interesting topic! From my understanding:",
  "That's something many people wonder about! Here's my take:",
];

const DETAILED_RESPONSES = [
  "It really depends on various factors and context. Generally speaking, this topic has multiple perspectives worth considering.",
  "There are several approaches to this, each with their own benefits and considerations.",
  "This is a complex topic that experts often discuss. The key factors to consider include timing, resources, and individual circumstances.",
  "Based on common knowledge and best practices, I'd suggest considering both the short-term and long-term implications.",
  "This varies depending on your specific situation, but here are some general principles that often apply.",
];

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm Bear Assistant! 🐻 I'm here to help answer your questions and chat with you. What would you like to know?",
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [bearMessage, setBearMessage] = useState<BearMessage | null>(null);
  const [bearAnimation, setBearAnimation] = useState<'idle' | 'waving' | 'looking'>('idle');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Show random bear messages every 20-40 seconds
    const messageInterval = setInterval(() => {
      const randomMessage = BEAR_MESSAGES[Math.floor(Math.random() * BEAR_MESSAGES.length)];
      setBearMessage(randomMessage);
      
      // Hide bear message after specified duration
      setTimeout(() => {
        setBearMessage(null);
      }, randomMessage.duration || 4000);
    }, Math.random() * 20000 + 20000); // 20-40 seconds

    // Random bear animations every 8-15 seconds
    const animationInterval = setInterval(() => {
      const animations: ('waving' | 'looking')[] = ['waving', 'looking'];
      const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
      setBearAnimation(randomAnimation);
      
      // Return to idle after animation
      setTimeout(() => {
        setBearAnimation('idle');
      }, 2000);
    }, Math.random() * 7000 + 8000); // 8-15 seconds

    return () => {
      clearInterval(messageInterval);
      clearInterval(animationInterval);
    };
  }, []);

  const generateResponse = (userMessage: string): string => {
    const intro = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
    const content = DETAILED_RESPONSES[Math.floor(Math.random() * DETAILED_RESPONSES.length)];
    
    // Add some context-aware responses
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello there! 🐻 It's wonderful to meet you! I'm excited to chat and help with whatever you'd like to discuss. What's on your mind today?";
    }
    if (lowerMessage.includes('how are you')) {
      return "I'm doing wonderfully, thank you for asking! 🐻 As an AI bear assistant, I'm always ready to help and chat. How are you doing today?";
    }
    if (lowerMessage.includes('bear') || lowerMessage.includes('cute')) {
      return "Aww, thank you! 🐻 I do try my best to be a helpful and friendly bear assistant. I love chatting with curious people like you!";
    }
    
    return ${intro} ${content};
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl animate-bounce">🐻</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bear Assistant
              </h1>
              <p className="text-gray-600 text-sm">Your friendly AI companion</p>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div 
          ref={chatContainerRef}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 h-[600px] flex flex-col overflow-hidden"
        >
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={flex ${message.isUser ? 'justify-end' : 'justify-start'}}
              >
                <div className={flex items-start gap-3 max-w-[80%] ${message.isUser ? 'flex-row-reverse' : ''}}>
                  {/* Avatar */}
                  <div className={w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold ${
                    message.isUser 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                      : 'bg-gradient-to-r from-amber-400 to-orange-500'
                  }}>
                    {message.isUser ? '👤' : '🐻'}
                  </div>
                  
                  {/* Message Bubble */}
                  <div className={rounded-2xl px-4 py-3 ${
                    message.isUser
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }}>
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <span className={text-xs mt-1 block ${
                      message.isUser ? 'text-white/70' : 'text-gray-500'
                    }}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start gap-3 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center">
                    🐻
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-100 p-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything... 🐻"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-full hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Animated Bear Mascot */}
      <div className="fixed bottom-8 left-8 z-20">
        <div className="relative">
          {/* Bear Speech Bubble */}
          {bearMessage && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 animate-bounce-in">
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-3 shadow-lg max-w-xs relative">
                <div className="flex items-center gap-2 text-amber-800">
                  {bearMessage.icon}
                  <span className="text-sm font-medium">{bearMessage.text}</span>
                </div>
                {/* Speech bubble tail */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-amber-200"></div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 translate-y-[-2px] w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-white"></div>
              </div>
            </div>
          )}
          
          {/* Full Body Bear */}
          <div className={cursor-pointer transition-transform duration-300 hover:scale-105 ${
            bearAnimation === 'idle' ? 'animate-float' : 
            bearAnimation === 'waving' ? 'animate-wave' : 
            'animate-look-around'
          }}>
            <div className="relative">
              {/* Kawaii Bear Head - rounded rectangle shape */}
              <div className="relative mb-2">
                <div className="w-24 h-20 bg-amber-600 rounded-3xl relative mx-auto border-4 border-black">
                  {/* Ears - positioned on top corners */}
                  <div className="absolute -top-3 left-2 w-7 h-7 bg-amber-600 rounded-full border-4 border-black"></div>
                  <div className="absolute -top-3 right-2 w-7 h-7 bg-amber-600 rounded-full border-4 border-black"></div>
                  {/* Inner ears */}
                  <div className="absolute -top-1 left-3 w-4 h-4 bg-amber-300 rounded-full"></div>
                  <div className="absolute -top-1 right-3 w-4 h-4 bg-amber-300 rounded-full"></div>
                  
                  {/* Eyes - simple black ovals */}
                  <div className={absolute top-4 left-4 w-3 h-5 bg-black rounded-full transition-transform duration-300 ${
                    bearAnimation === 'looking' ? 'translate-x-1' : ''
                  }}></div>
                  <div className={absolute top-4 right-4 w-3 h-5 bg-black rounded-full transition-transform duration-300 ${
                    bearAnimation === 'looking' ? 'translate-x-1' : ''
                  }}></div>
                  
                  {/* Eye highlights - small white circles */}
                  <div className={absolute top-5 left-5 w-1 h-1 bg-white rounded-full transition-transform duration-300 ${
                    bearAnimation === 'looking' ? 'translate-x-1' : ''
                  }}></div>
                  <div className={absolute top-5 right-5 w-1 h-1 bg-white rounded-full transition-transform duration-300 ${
                    bearAnimation === 'looking' ? 'translate-x-1' : ''
                  }}></div>
                  
                  {/* Pink cheeks - positioned lower and more to the sides */}
                  <div className="absolute top-8 -left-1 w-5 h-4 bg-pink-400 rounded-full"></div>
                  <div className="absolute top-8 -right-1 w-5 h-4 bg-pink-400 rounded-full"></div>
                  
                  {/* Nose - small black oval */}
                  <div className="absolute top-9 left-1/2 transform -translate-x-1/2 w-2 h-1.5 bg-black rounded-full"></div>
                  
                  {/* Mouth - simple curved line */}
                  <div className="absolute top-11 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-black rounded-full"></div>
                </div>
              </div>
              
              {/* Kawaii Bear Body - smaller and rounder */}
              <div className="w-20 h-16 bg-amber-600 rounded-3xl relative mx-auto border-4 border-black">
                {/* Belly - lighter colored oval */}
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-10 bg-amber-200 rounded-2xl"></div>
                
                {/* Arms - small rounded rectangles */}
                <div className={absolute top-1 -left-2 w-4 h-8 bg-amber-600 rounded-2xl border-3 border-black transform origin-top transition-transform duration-500 ${
                  bearAnimation === 'waving' ? 'rotate-45 -translate-y-1' : ''
                }}></div>
                <div className="absolute top-1 -right-2 w-4 h-8 bg-amber-600 rounded-2xl border-3 border-black"></div>
                
                {/* Paws - small circles */}
                <div className={absolute top-7 -left-1 w-3 h-3 bg-amber-700 rounded-full border-2 border-black transition-transform duration-500 ${
                  bearAnimation === 'waving' ? 'rotate-45 -translate-y-2 translate-x-1' : ''
                }}></div>
                <div className="absolute top-7 -right-1 w-3 h-3 bg-amber-700 rounded-full border-2 border-black"></div>
              </div>
              
              {/* Bear Legs - short and stubby */}
              <div className="flex justify-center gap-3 -mt-1">
                <div className="w-4 h-6 bg-amber-600 rounded-2xl border-3 border-black"></div>
                <div className="w-4 h-6 bg-amber-600 rounded-2xl border-3 border-black"></div>
              </div>
              
              {/* Bear Feet - small ovals */}
              <div className="flex justify-center gap-3 -mt-1">
                <div className="w-5 h-3 bg-amber-700 rounded-full border-2 border-black"></div>
                <div className="w-5 h-3 bg-amber-700 rounded-full border-2 border-black"></div>
              </div>
             
              {/* Shadow */}
              <div className="w-16 h-2 bg-gray-300 rounded-full mx-auto mt-1 opacity-30"></div>
              
              {/* Waving Hand Animation */}
              {bearAnimation === 'waving' && (
                <div className="absolute top-16 right-2 text-lg animate-wave-hand">
                  👋
                </div>
              )}
              
              {/* Status Indicator */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-400 rounded-full animate-pulse border-2 border-white"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;