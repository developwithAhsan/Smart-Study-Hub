import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout";
import { useDocuments } from "@/hooks/use-documents";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Send, Bot, User, FileText, Loader2, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your AI study assistant. Upload a document or select one from your library to get started." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { data: documents } = useDocuments();
  const [location] = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Get doc ID from URL query params
  const searchParams = new URLSearchParams(window.location.search);
  const docId = searchParams.get("doc");
  const selectedDoc = documents?.find(d => d.id === Number(docId));

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsTyping(true);

    try {
      // In a real implementation, this would call the backend chat endpoint
      // We'll simulate a response for now since the specific chat endpoint 
      // depends on the exact backend implementation details for RAG
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const response = selectedDoc 
        ? `I'm analyzing "${selectedDoc.title}". Based on the content, here's what I found regarding "${userMsg}"...`
        : "Please select a document from the dropdown above so I can give you a specific answer.";

      setMessages(prev => [...prev, { role: "assistant", content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I encountered an error processing your request." }]);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Layout>
      <div className="h-[calc(100vh-theme(spacing.24))] flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              AI Assistant <Sparkles className="text-yellow-500 h-6 w-6" />
            </h1>
            <p className="text-muted-foreground">Ask questions, summarize, and study smarter</p>
          </div>
          
          <div className="w-[250px]">
            <Select 
              value={docId || ""} 
              onValueChange={(val) => window.history.pushState(null, "", `?doc=${val}`)}
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select a document context" />
              </SelectTrigger>
              <SelectContent>
                {documents?.map(doc => (
                  <SelectItem key={doc.id} value={String(doc.id)}>
                    <span className="flex items-center gap-2 truncate">
                      <FileText size={14} className="text-primary" />
                      {doc.title}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden bg-white/50 border-border shadow-sm">
          <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`
                  h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0
                  ${msg.role === "user" ? "bg-primary text-white" : "bg-emerald-100 text-emerald-600"}
                `}>
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`
                  max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
                  ${msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"}
                `}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-border">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <Input
                placeholder={selectedDoc ? `Ask about "${selectedDoc.title}"...` : "Type a message..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-50 border-slate-200 focus:bg-white transition-colors"
                disabled={isTyping}
              />
              <Button type="submit" disabled={!input.trim() || isTyping} className="shadow-md">
                <Send size={18} />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
