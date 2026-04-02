import { Link } from "wouter";
import { Twitter, Youtube, Send } from "lucide-react";
import { SiVk } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight text-foreground">
                N<span className="text-primary">O</span>RS
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Премиальный маркетплейс для геймеров и энтузиастов. Лучшие девайсы без компромиссов.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <SiVk className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Send className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Каталог</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Мыши</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Клавиатуры</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Аудио</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Аксессуары</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">О нас</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Блог</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Маркетплейс</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Контакты</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Помощь</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Возврат товара</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Гарантия</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Nors. Все права защищены.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
