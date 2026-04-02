import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetSupportMessages, useSendSupportMessage, getGetSupportMessagesQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";
import { Send, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Support() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data: messages } = useGetSupportMessages(
    { params: { sessionId } },
    { query: { enabled: !!sessionId, refetchInterval: 3000 } }
  );

  const sendMessage = useSendSupportMessage();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    const content = text.trim();
    if (!content) return;
    sendMessage.mutate(
      { data: { sessionId, content, sender: "user" } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetSupportMessagesQueryKey({ params: { sessionId } }) });
          setText("");
        },
      }
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32">
        <div className="container mx-auto px-4 md:px-6 py-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Поддержка</h1>
              <p className="text-sm text-muted-foreground">Ответим в течение часа</p>
            </div>
          </div>

          <div className="border border-border rounded-2xl overflow-hidden">
            <div className="h-[450px] overflow-y-auto p-4 space-y-3 bg-muted/20">
              {!messages || messages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <MessageCircle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">Напишите нам — ответим в течение часа</p>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn("flex", msg.sender === "user" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm",
                        msg.sender === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-card border border-border rounded-bl-sm"
                      )}
                    >
                      {msg.sender === "admin" && (
                        <p className="text-xs font-semibold text-primary mb-1">Поддержка Nors</p>
                      )}
                      <p>{msg.content}</p>
                      <p className={cn("text-[10px] mt-1", msg.sender === "user" ? "text-primary-foreground/60" : "text-muted-foreground")}>
                        {new Date(msg.createdAt).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-border p-3 bg-background flex gap-2">
              <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Написать сообщение..."
                className="rounded-full border-border/50"
                data-testid="input-support-message"
              />
              <Button
                size="icon"
                className="rounded-full shrink-0"
                onClick={handleSend}
                disabled={sendMessage.isPending || !text.trim()}
                data-testid="btn-send-message"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
