import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useGetSupportMessages, useSendSupportMessage, getGetSupportMessagesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, HeadphonesIcon } from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

export default function Support() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: messages, isLoading } = useGetSupportMessages(
    { sessionId },
    { 
      query: { 
        enabled: !!sessionId,
        refetchInterval: 3000,
        queryKey: getGetSupportMessagesQueryKey({ sessionId })
      } 
    }
  );

  const sendMessageMutation = useSendSupportMessage({
    mutation: {
      onSuccess: () => {
        setMessage("");
        queryClient.invalidateQueries({ queryKey: getGetSupportMessagesQueryKey({ sessionId }) });
      }
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !sessionId) return;
    
    sendMessageMutation.mutate({
      data: {
        sessionId,
        content: message,
        sender: "user"
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-4xl flex flex-col">
        <div className="mb-6 flex items-center gap-3 border-b pb-4">
          <div className="bg-primary/10 p-3 rounded-full text-primary">
            <HeadphonesIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Служба поддержки</h1>
            <p className="text-muted-foreground text-sm">Мы онлайн и готовы помочь</p>
          </div>
        </div>

        <div className="flex-1 border rounded-xl bg-card shadow-sm flex flex-col overflow-hidden min-h-[500px]">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6"
          >
            {!isLoading && messages?.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground">
                <HeadphonesIcon className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium text-foreground mb-1">Задайте свой вопрос</p>
                <p>Напишите нам — ответим в течение часа</p>
              </div>
            ) : (
              messages?.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                    <div 
                      className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                        isUser 
                          ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                          : 'bg-muted rounded-tl-sm'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-1 mx-1">
                      {format(new Date(msg.createdAt), "HH:mm, d MMM", { locale: ru })}
                    </span>
                  </div>
                );
              })
            )}
            
            {sendMessageMutation.isPending && (
              <div className="flex items-end">
                <div className="bg-primary/60 text-primary-foreground rounded-2xl rounded-tr-sm px-5 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 border-t bg-muted/30">
            <form onSubmit={handleSend} className="flex gap-2 relative">
              <Input 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Введите сообщение..." 
                className="pr-12 bg-background h-12"
                disabled={sendMessageMutation.isPending}
                data-testid="input-support-message"
              />
              <Button 
                type="submit" 
                size="icon" 
                className="absolute right-1 top-1 h-10 w-10 rounded-md"
                disabled={!message.trim() || sendMessageMutation.isPending}
                data-testid="button-support-send"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
