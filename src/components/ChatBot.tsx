import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  User, 
  Send, 
  X, 
  MessageSquare,
  FileText,
  Search,
  Phone,
  MapPin
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  suggestions?: string[];
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! I'm Mitra, your AI assistant. I'm here to help you file complaints, track status, or answer questions about PeoplePower.in. How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
      suggestions: [
        "How to file a complaint?",
        "Track my complaint status",
        "What categories are available?",
        "Emergency contact numbers"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickResponses = {
    "how to file": "To file a complaint:\n1. Click on 'Raise Complaint' button\n2. Fill in your details and complaint description\n3. Upload photos/videos as evidence\n4. Select the appropriate category\n5. Submit and save your complaint ID for tracking!",
    "track complaint": "To track your complaint:\n1. Go to 'Track Complaint' page\n2. Enter your complaint ID (e.g., PPI12345678)\n3. Click 'Track Status' to see progress\n4. You'll see timeline updates and assigned officer details",
    "categories": "Available complaint categories:\n• Roads & Infrastructure\n• Electricity & Power\n• Water Supply & Sanitation\n• Healthcare Services\n• Women Safety\n• Police & Emergency\n• Education & Schools\n• Government Service Delay\n• Housing & Construction\n• Mental Health Support",
    "emergency": "Emergency Numbers:\n🚨 Police: 100\n🔥 Fire: 101\n🚑 Ambulance: 108\n👩 Women Helpline: 1091\n👶 Child Helpline: 1098\n📞 PeoplePower Helpline: 1800-123-4567",
    "contact": "Contact Information:\n📞 Helpline: 1800-123-4567 (24/7)\n📧 Email: help@peoplepower.in\n💬 WhatsApp: +91 98765-43210\n🏢 Office: New Delhi, India\n⏰ Response time: Within 24 hours"
  };

  const generateBotResponse = (userMessage: string): Message => {
    const message = userMessage.toLowerCase();
    let response = "I understand you're asking about that. Here are some helpful options:";
    let suggestions: string[] = [];

    // Simple keyword matching
    if (message.includes("file") || message.includes("complaint") || message.includes("submit")) {
      response = quickResponses["how to file"];
      suggestions = ["What documents do I need?", "Can I file anonymously?", "How long does it take?"];
    } else if (message.includes("track") || message.includes("status") || message.includes("progress")) {
      response = quickResponses["track complaint"];
      suggestions = ["Where is my complaint ID?", "How often is status updated?", "Contact assigned officer"];
    } else if (message.includes("category") || message.includes("type") || message.includes("department")) {
      response = quickResponses["categories"];
      suggestions = ["Which category for pothole?", "Multiple category complaint", "Wrong category selected"];
    } else if (message.includes("emergency") || message.includes("urgent") || message.includes("help")) {
      response = quickResponses["emergency"];
      suggestions = ["File urgent complaint", "Report emergency", "Women safety helpline"];
    } else if (message.includes("contact") || message.includes("phone") || message.includes("email")) {
      response = quickResponses["contact"];
      suggestions = ["Office hours", "WhatsApp support", "Email response time"];
    } else if (message.includes("hello") || message.includes("hi") || message.includes("namaste")) {
      response = "Hello! I'm happy to help you with PeoplePower.in. You can ask me about filing complaints, tracking status, categories, or contact information. What would you like to know?";
      suggestions = ["How to file a complaint?", "Track complaint status", "Emergency numbers", "Contact support"];
    }

    return {
      id: Date.now().toString(),
      text: response,
      isBot: true,
      timestamp: new Date(),
      suggestions
    };
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");

    // Generate and add bot response after a short delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-28 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full w-16 h-16 shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
        >
          <Bot className="h-8 w-8" />
        </Button>
        <div className="absolute -top-12 right-0 bg-foreground text-background px-3 py-1 rounded-lg text-sm whitespace-nowrap">
          Chat with Mitra AI
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-28 right-6 z-50">
      <Card className="w-80 h-96 shadow-xl">
        <CardHeader className="bg-primary text-primary-foreground p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-sm">Mitra AI Assistant</CardTitle>
                <div className="text-xs text-blue-100">Online • Instant replies</div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/10 h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-0 h-full flex flex-col">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] ${
                    message.isBot 
                      ? 'bg-muted text-foreground' 
                      : 'bg-primary text-primary-foreground'
                  } rounded-lg px-3 py-2`}>
                    <div className="flex items-center space-x-1 mb-1">
                      {message.isBot ? (
                        <Bot className="h-3 w-3" />
                      ) : (
                        <User className="h-3 w-3" />
                      )}
                      <span className="text-xs opacity-70">
                        {message.isBot ? 'Mitra' : 'You'}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    
                    {message.suggestions && (
                      <div className="mt-2 space-y-1">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-xs h-6 w-full justify-start"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <div className="border-t p-3">
            <div className="flex space-x-2">
              <Input
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="text-sm"
              />
              <Button size="sm" onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-1 mt-2">
              <Badge variant="outline" className="text-xs cursor-pointer" onClick={() => handleSuggestionClick("How to file a complaint?")}>
                <FileText className="h-3 w-3 mr-1" />
                File Complaint
              </Badge>
              <Badge variant="outline" className="text-xs cursor-pointer" onClick={() => handleSuggestionClick("Track my complaint")}>
                <Search className="h-3 w-3 mr-1" />
                Track Status
              </Badge>
              <Badge variant="outline" className="text-xs cursor-pointer" onClick={() => handleSuggestionClick("Emergency numbers")}>
                <Phone className="h-3 w-3 mr-1" />
                Emergency
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatBot;