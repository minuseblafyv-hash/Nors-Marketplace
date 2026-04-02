import { useState, useEffect, useRef } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  useListSupportSessions, useGetSupportMessages, useSendSupportMessage,
  getGetSupportMessagesQueryKey, getListSupportSessionsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Send, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

function ChatPane({ sessionId }: { sessionId: string }) {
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
      { data: { sessionId, content, sender: "admin" } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetSupportMessagesQueryKey({ params: { sessionId } }) });
          queryClient.invalidateQueries({ queryKey: getListSupportSessionsQueryKey() });
          setText("");
        },
      }
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {!messages || messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
            Нет сообщений
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={cn("flex", msg.sender === "admin" ? "justify-end" : "justify-start")}>
              <div className={cn(
                "max-w-[75%] px-3 py-2 rounded-xl text-sm",
                msg.sender === "admin"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-muted rounded-bl-sm"
              )}>
                <p>{msg.content}</p>
                <p className={cn("text-[10px] mt-1", msg.sender === "admin" ? "text-primary-foreground/60" : "text-muted-foreground")}>
                  {new Date(msg.createdAt).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-border p-3 flex gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ответить пользователю..."
          className="rounded-full"
          data-testid="input-admin-reply"
        />
        <Button size="icon" className="rounded-full shrink-0" onClick={handleSend} disabled={!text.trim()} data-testid="btn-admin-send">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function AdminSupportInner() {
  const { data: sessions } = useListSupportSessions({}, { query: { refetchInterval: 5000 } });
  const [activeSession, setActiveSession] = useState<string | null>(null);

  useEffect(() => {
    if (sessions && sessions.length > 0 && !activeSession) {
      setActiveSession(sessions[0].sessionId);
    }
  }, [sessions, activeSession]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminNav />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 border-r border-border flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border">
            <h1 className="text-lg font-bold">Поддержка</h1>
            <p className="text-xs text-muted-foreground mt-0.5">{sessions?.length ?? 0} диалогов</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {!sessions || sessions.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground text-sm mt-8">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                Нет активных диалогов
              </div>
            ) : (
              sessions.map((s) => (
                <button
                  key={s.sessionId}
                  onClick={() => setActiveSession(s.sessionId)}
                  className={cn(
                    "w-full text-left p-4 border-b border-border/50 transition-colors",
                    activeSession === s.sessionId ? "bg-primary/5 border-l-2 border-l-primary" : "hover:bg-muted/50"
                  )}
                  data-testid={`btn-session-${s.sessionId.slice(0, 8)}`}
                >
                  <p className="text-sm font-medium font-mono">{s.sessionId.slice(0, 12)}...</p>
                  {s.lastMessage && (
                    <p className="text-xs text-muted-foreground mt-1 truncate">{s.lastMessage}</p>
                  )}
                  {s.unreadCount > 0 && (
                    <Badge className="mt-1 bg-primary text-primary-foreground text-xs px-1.5 py-0 h-4">
                      {s.unreadCount}
                    </Badge>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          {activeSession ? (
            <ChatPane key={activeSession} sessionId={activeSession} />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              Выберите диалог
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminSupport() {
  return <AdminGuard><AdminSupportInner /></AdminGuard>;
}
