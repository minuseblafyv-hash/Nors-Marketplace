import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">NORS</h3>
          <p className="text-sm text-muted-foreground">
            Премиальные игровые девайсы и эксклюзивная одежда.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Каталог</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/devices" className="text-muted-foreground hover:text-foreground">Все девайсы</Link></li>
            <li><Link href="/fashion" className="text-muted-foreground hover:text-foreground">Одежда</Link></li>
            <li><Link href="/devices?category=mice" className="text-muted-foreground hover:text-foreground">Игровые мыши</Link></li>
            <li><Link href="/devices?category=keyboards" className="text-muted-foreground hover:text-foreground">Клавиатуры</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Помощь</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/support" className="text-muted-foreground hover:text-foreground">Поддержка</Link></li>
            <li><Link href="/support" className="text-muted-foreground hover:text-foreground">Доставка и оплата</Link></li>
            <li><Link href="/support" className="text-muted-foreground hover:text-foreground">Возврат</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Контакты</h4>
          <ul className="space-y-2 text-sm">
            <li className="text-muted-foreground">hello@nors.ru</li>
            <li className="text-muted-foreground">Ежедневно 10:00 - 22:00</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
