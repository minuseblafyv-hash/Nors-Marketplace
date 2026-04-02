import { useState, useEffect, useRef } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useListSupportSessions, useGetSupportMessages, useSendSupportMessage, getListSupportSessionsQueryKey, getGetSupportMessagesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, User } from "lucide-react";
import { format } from "date-fns";

export default function AdminSupport() {
  const queryClient = useQueryClient();
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: sessions } = useListSupportSessions({
    query: { refetchInterval: 5000, queryKey: getListSupportSessionsQueryKey() }
  });

  const { data: messages } = useGetSupportMessages(
    { sessionId: selectedSession! },
    { 
      query: { 
        enabled: !!selectedSession,
        refetchInterval: 3000,
        queryKey: getGetSupportMessagesQueryKey({ sessionId: selectedSession! })
      } 
    }
  );

  const sendMutation = useSendSupportMessage({
    mutation: {
      onSuccess: () => {
        setReply("");
        queryClient.invalidateQueries({ queryKey: getGetSupportMessagesQueryKey({ sessionId: selectedSession! }) });
        queryClient.invalidateQueries({ queryKey: getListSupportSessionsQueryKey() });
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
    if (!reply.trim() || !selectedSession) return;
    sendMutation.mutate({ data: { sessionId: selectedSession, content: reply, sender: "admin" } });
  };

  return (
    <AdminGuard>
      <div className="flex h-screen bg-background">
        <AdminNav />
        <main className="flex-1 flex overflow-hidden">
          
          <div className="w-80 border-r bg-muted/10 flex flex-col">
            <div className="p-4 border-b font-bold">Чаты поддержки</div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {sessions?.map(s => (
                <button
                  key={s.sessionId}
                  onClick={() => setSelectedSession(s.sessionId)}
                  className={`w-full text-left p-3 rounded-lg transition-colors flex items-start gap-3 ${
                    selectedSession === s.sessionId ? 'bg-primary/10 border border-primary/20' : 'hover:bg-muted'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-xs text-muted-foreground truncate">{s.sessionId.substring(0,8)}...</span>
                      {s.hasUnread && <span className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <p className="text-sm truncate font-medium">{s.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-card">
            {selectedSession ? (
              <>
                <div className="p-4 border-b font-mono text-sm text-muted-foreground">
                  Session: {selectedSession}
                </div>
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                  {messages?.map(msg => {
                    const isAdmin = msg.sender === "admin";
                    return (
                      <div key={msg.id} className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}>
                        <span className="text-[10px] text-muted-foreground mb-1 mx-1 uppercase tracking-wider">{isAdmin ? 'Admin' : 'User'}</span>
                        <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${isAdmin ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-muted rounded-tl-sm'}`}>
                          <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                        </div>
                        <span className="text-[10px] text-muted-foreground mt-1 mx-1">{format(new Date(msg.createdAt), "HH:mm")}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="p-4 border-t bg-background">
                  <form onSubmit={handleSend} className="flex gap-2">
                    <Input 
                      value={reply} 
                      onChange={e => setReply(e.target.value)} 
                      placeholder="Ответить пользователю..." 
                      className="flex-1 bg-muted/50"
                    />
                    <Button type="submit" disabled={!reply.trim() || sendMutation.isPending}><Send className="w-4 h-4" /></Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Выберите чат слева
              </div>
            )}
          </div>

        </main>
      </div>
    </AdminGuard>
  );
}
