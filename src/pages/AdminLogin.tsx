import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminLogin } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useAdminLogin({
    mutation: {
      onSuccess: (data) => {
        if (data.success && data.token) {
          localStorage.setItem("admin_token", data.token);
          setLocation("/admin/dashboard");
        } else {
          toast({ title: "Ошибка", description: "Неверный пароль", variant: "destructive" });
        }
      },
      onError: () => {
        toast({ title: "Ошибка", description: "Произошла ошибка при входе", variant: "destructive" });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ data: { password } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="bg-primary/20 p-4 rounded-full">
            <Lock className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center text-white mb-2 uppercase tracking-widest">NORS ADMIN</h1>
        <p className="text-center text-zinc-400 mb-8 text-sm">Вход в панель управления</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-zinc-300">Пароль администратора</Label>
            <Input 
              id="password"
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-zinc-950 border-zinc-800 text-white focus-visible:ring-primary h-12"
              placeholder="••••••••"
              data-testid="input-admin-password"
            />
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 text-md font-bold"
            disabled={!password || loginMutation.isPending}
            data-testid="button-admin-login"
          >
            {loginMutation.isPending ? "Вход..." : "Войти"}
          </Button>
        </form>
        <div className="mt-6 text-center">
          <a href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">Вернуться на сайт</a>
        </div>
      </div>
    </div>
  );
}
