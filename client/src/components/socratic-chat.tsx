import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send } from "lucide-react";

interface Message {
  type: 'user' | 'tutor';
  content: string;
  timestamp: string;
}

interface SocraticChatProps {
  session: any;
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function SocraticChat({ session, onSendMessage, isLoading }: SocraticChatProps) {
  const [inputMessage, setInputMessage] = useState("");

  const handleSend = () => {
    if (!inputMessage.trim() || isLoading) return;
    
    onSendMessage(inputMessage);
    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const messages: Message[] = session?.messages || [];

  // Add initial message if no messages exist
  const displayMessages = messages.length === 0 ? [
    {
      type: 'tutor' as const,
      content: "Hello! I'm your Socratic tutor. I'll guide you through understanding this problem step by step. Let's start by discussing what the problem is asking for. Can you explain the Two Sum problem in your own words?",
      timestamp: new Date().toISOString()
    }
  ] : messages;

  return (
    <div className="flex flex-col h-96">
      <ScrollArea className="flex-1 p-4 bg-muted/30 rounded-lg mb-4">
        <div className="space-y-4">
          {displayMessages.map((message, index) => (
            <div
              key={index}
              className={`chat-message flex items-start space-x-3 ${
                message.type === 'user' ? 'justify-end' : ''
              }`}
              data-testid={`message-${message.type}-${index}`}
            >
              {message.type === 'tutor' && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
              
              <div
                className={`rounded-lg p-3 max-w-md ${
                  message.type === 'tutor'
                    ? 'bg-primary/10 text-foreground'
                    : 'bg-background border border-border text-foreground'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
              
              {message.type === 'user' && (
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="bg-primary/10 rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="flex space-x-2">
        <Input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your answer here..."
          disabled={isLoading}
          className="flex-1"
          data-testid="input-message"
        />
        <Button
          onClick={handleSend}
          disabled={!inputMessage.trim() || isLoading}
          data-testid="button-send-message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
