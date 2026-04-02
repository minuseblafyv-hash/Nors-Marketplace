import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminLogin } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const adminLogin = useAdminLogin();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    adminLogin.mutate(
      { data: { password } },
      {
        onSuccess: (result) => {
          if (result.success) {
            localStorage.setItem("admin_token", result.token ?? "admin_session_valid");
            setLocation("/admin/dashboard");
          } else {
            toast({ title: "Неверный пароль", variant: "destructive" });
          }
        },
        onError: () => {
          toast({ title: "Неверный пароль", variant: "destructive" });
        },
      }
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-sm px-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">
            N<span className="text-primary">O</span>RS
          </h1>
          <p className="text-muted-foreground mt-1">Панель администратора</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="password">Пароль</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль..."
              className="mt-1"
              data-testid="input-admin-password"
              autoComplete="current-password"
            />
          </div>
          <Button
            type="submit"
            className="w-full rounded-full"
            disabled={adminLogin.isPending}
            data-testid="btn-admin-login"
          >
            {adminLogin.isPending ? "Входим..." : "Войти"}
          </Button>
        </form>
      </div>
    </div>
  );
}
