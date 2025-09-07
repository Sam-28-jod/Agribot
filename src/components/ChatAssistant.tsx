import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Send, 
  Mic, 
  Camera,
  Languages,
  Bot,
  User,
  Loader2
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI farming assistant. I can help you with crop recommendations, pest identification, weather updates, and market prices. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  
  const languages = ["English", "हिन्दी", "ਪੰਜਾਬੀ", "தமிழ்", "తెలుగు", "मराठी"];
  
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages([...messages, newMessage]);
    setInputMessage("");
    setIsTyping(true);
    
    setIsTyping(true);

    // Call backend AI assistant
    (async () => {
      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: inputMessage })
        });
        const json = await res.json();
        const reply = (json && (json.reply || (Array.isArray(json) ? (json[0] && json[0].generated_text) : null))) || 'Sorry, I could not process that.';
        const botResponse = {
          id: messages.length + 2,
          text: typeof reply === 'string' ? reply : JSON.stringify(reply),
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      } catch (err) {
        const botResponse = {
          id: messages.length + 2,
          text: 'Error contacting assistant. Please try again later.',
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      } finally {
        setIsTyping(false);
      }
    })();};
  
  return (
    <section className="py-20 bg-gradient-sky">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">AI Assistant</Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Chat with Your Farm Expert
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Ask questions in your language, get instant answers about farming
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl overflow-hidden">
            {/* Language Selector */}
            <div className="bg-gradient-primary p-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Languages className="w-5 h-5 text-white" />
                  <span className="text-white font-medium">Language:</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {languages.map(lang => (
                    <Badge
                      key={lang}
                      className={`cursor-pointer transition-all ${
                        selectedLanguage === lang 
                          ? 'bg-white text-primary' 
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                      onClick={() => setSelectedLanguage(lang)}
                    >
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Chat Messages */}
            <ScrollArea className="h-[500px] p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.sender === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={
                        message.sender === 'user' 
                          ? 'bg-primary text-white' 
                          : 'bg-gradient-hero text-white'
                      }>
                        {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className={`max-w-[70%] ${
                      message.sender === 'user' ? 'text-right' : ''
                    }`}>
                      <div className={`rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-muted'
                      }`}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-hero text-white">
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg p-3">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            {/* Input Area */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Camera className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Mic className="w-4 h-4" />
                </Button>
                <Input
                  placeholder="Type your question..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} variant="default">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="mt-3">
                <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                <div className="flex gap-2 flex-wrap">
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                    onClick={() => setInputMessage("What crop should I plant?")}
                  >
                    What crop should I plant?
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                    onClick={() => setInputMessage("Check soil health")}
                  >
                    Check soil health
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                    onClick={() => setInputMessage("Weather forecast")}
                  >
                    Weather forecast
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}