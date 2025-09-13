
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Bot, Send, User, Mic, Phone, MessageSquare, X } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

const AdvancedChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "🙏 Namaste! I'm Mitra, your AI assistant. I'll help you file complaints, understand your rights, and guide you through the process. What issue would you like to report today?",
      timestamp: new Date(),
      suggestions: ['Road Problem', 'Water Issue', 'Electricity', 'Garbage', 'Corruption', 'Know My Rights']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const botResponses = {
    'road problem': {
      content: "I understand you have a road-related issue. Let me help you file this complaint:\n\n🛣️ **Road complaints go to:** Public Works Department (PWD)\n⏰ **Expected resolution:** 72 hours\n📍 **What I need:**\n- Exact location (street name, landmarks)\n- Type of problem (pothole, broken road, etc.)\n- Photo if possible\n\nWould you like me to help you file this complaint now?",
      suggestions: ['Yes, file complaint', 'Need more info', 'Different issue']
    },
    'water issue': {
      content: "Water problems are high priority! Here's how I can help:\n\n💧 **Water complaints go to:** Water Works Department\n⏰ **Expected resolution:** 72 hours\n🚨 **Priority level:** High\n\n**Common water issues:**\n- No water supply\n- Contaminated water\n- Pipeline leakage\n- Billing issues\n\nTell me more about your specific water problem.",
      suggestions: ['No water supply', 'Dirty water', 'Pipe leakage', 'Billing issue']
    },
    'electricity': {
      content: "Electricity issues need quick attention! Here's what I can help with:\n\n⚡ **Complaints go to:** State Electricity Board\n⏰ **Expected resolution:** 48 hours\n📞 **Emergency:** For complete area blackout, call 1912\n\n**Common issues:**\n- Power outage\n- Voltage fluctuation\n- Meter problems\n- Illegal connections\n\nWhat's your specific electricity problem?",
      suggestions: ['Power outage', 'Voltage issue', 'Meter problem', 'Illegal connection']
    },
    'garbage': {
      content: "Waste management is crucial for health! Let me guide you:\n\n🗑️ **Complaints go to:** Municipal Corporation\n⏰ **Expected resolution:** 48 hours\n♻️ **Types of issues:**\n- Garbage not collected\n- Overflowing bins\n- Illegal dumping\n- Recycling issues\n\nDescribe your garbage-related problem.",
      suggestions: ['Not collected', 'Overflowing bins', 'Illegal dumping', 'Need new bin']
    },
    'corruption': {
      content: "🚨 **Corruption complaints are serious and confidential.**\n\n🛡️ **Complaints go to:** Anti-Corruption Bureau\n⏰ **Expected action:** 24 hours\n🔒 **Privacy:** Anonymous filing available\n\n**What constitutes corruption:**\n- Demanding bribes\n- Favoritism\n- Misuse of power\n- Negligence of duty\n\n**Your rights:**\n- File complaint anonymously\n- Protection from retaliation\n- Right to information\n\nWould you like to file an anonymous complaint?",
      suggestions: ['File anonymously', 'Know my rights', 'Need legal help', 'Different issue']
    },
    'know my rights': {
      content: "🏛️ **Your Fundamental Rights as a Citizen:**\n\n✅ **Right to Information (RTI):** Get any government information within 30 days\n✅ **Right to Service:** Timely delivery of public services\n✅ **Right to Complaint:** File complaints against any government department\n✅ **Right to Appeal:** Escalate if not satisfied\n\n**How PeoplePower.in helps:**\n- Auto-route complaints to correct dept\n- 72-hour resolution timeline\n- Public tracking of progress\n- Escalation if delayed\n\nWant to know about any specific right?",
      suggestions: ['RTI Process', 'Service Timelines', 'How to escalate', 'File complaint']
    }
  };

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const key = message.toLowerCase();
      let botResponse = botResponses[key as keyof typeof botResponses];

      if (!botResponse) {
        // Default response for unrecognized input
        botResponse = {
          content: "I understand you need help with: \"" + message + "\"\n\nLet me guide you to the right department:\n\n🏛️ **Common complaint categories:**\n- Roads & Infrastructure → PWD\n- Water & Sanitation → Water Works\n- Electricity → State Electricity Board\n- Healthcare → Health Department\n- Police matters → Police Department\n\nCan you tell me more about your specific issue?",
          suggestions: ['Road Problem', 'Water Issue', 'Electricity', 'Healthcare', 'Police matter']
        };
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse.content,
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputText);
    }
  };

  const callHelpline = () => {
    toast.info('Calling helpline: 1800-123-4567');
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-14 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-50"
        size="icon"
      >
        <Bot className="h-6 w-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-96 h-96 shadow-2xl border-2 border-primary/20 z-50">
          <CardHeader className="bg-primary text-primary-foreground p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center space-x-2">
                <Bot className="h-5 w-5" />
                <span>Mitra AI Assistant</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={callHelpline}
                  className="text-primary-foreground hover:bg-primary-foreground/10 h-8 w-8"
                >
                  <Phone className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-primary-foreground hover:bg-primary-foreground/10 h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0 flex flex-col h-80">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'} rounded-lg p-3`}>
                    <div className="flex items-start space-x-2">
                      {message.type === 'bot' && <Bot className="h-4 w-4 mt-0.5 text-primary" />}
                      {message.type === 'user' && <User className="h-4 w-4 mt-0.5" />}
                      <div>
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                        {message.suggestions && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="text-xs h-6 px-2"
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg p-3 flex items-center space-x-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button
                  onClick={() => handleSendMessage(inputText)}
                  disabled={!inputText.trim()}
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default AdvancedChatBot;
