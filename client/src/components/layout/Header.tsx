import { Link, useLocation } from "wouter";
import { Menu, Phone, X, Home } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { label: "Главная", href: "/" },
    { label: "Проекты", href: "/projects" },
    { label: "Технология", href: "/#technology" },
    { label: "Процесс", href: "/#process" },
    { label: "Контакты", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur shadow-sm border-b border-border/40">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary p-2 rounded-lg text-white group-hover:bg-primary/90 transition-colors">
            <Home className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none text-primary">WoodFrame</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Строительство СИП-домов</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location === item.href ? "text-primary font-semibold" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a href="tel:+3748005117325" className="hidden lg:flex items-center gap-2 text-primary font-bold hover:opacity-80 transition-opacity">
            <Phone className="h-4 w-4" />
            <span>+374 (800) 511-73-25</span>
          </a>
          <Button className="hidden sm:flex bg-accent hover:bg-accent/90 text-white font-semibold shadow-md shadow-accent/20">
            Получить расчет
          </Button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border animate-in slide-in-from-top-2">
          <nav className="container py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "text-base font-medium py-2 border-b border-border/40",
                  location === item.href ? "text-primary" : "text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button className="w-full mt-2 bg-accent hover:bg-accent/90">Получить расчет</Button>
          </nav>
        </div>
      )}
    </header>
  );
}
