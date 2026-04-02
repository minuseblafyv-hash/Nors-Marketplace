import { useEffect, ReactNode } from "react";
import { useLocation } from "wouter";

export function AdminGuard({ children }: { children: ReactNode }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      setLocation("/admin");
    }
  }, [setLocation]);

  return <>{children}</>;
}
