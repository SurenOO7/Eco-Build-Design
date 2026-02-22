import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Home, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg text-white">
                <Home className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-xl text-white">WoodFrame</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Строим современные, энергоэффективные дома из СИП-панелей. Качественные материалы, быстрое возведение и прозрачные цены.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-6">Навигация</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/projects" className="hover:text-primary transition-colors">Проекты домов</Link></li>
              <li><Link href="/#technology" className="hover:text-primary transition-colors">Технология СИП</Link></li>
              <li><Link href="/#process" className="hover:text-primary transition-colors">Процесс строительства</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-white mb-6">Свяжитесь с нами</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Строительный проезд, 123,<br />Московская область, Россия</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>(800) 511-73-25</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@woodframe.ru</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-bold text-white mb-6">Рассылка</h3>
            <p className="text-sm text-slate-400 mb-4">Подпишитесь на новости и новые проекты.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email адрес" 
                className="bg-slate-800 border-none rounded-md px-3 py-2 text-sm w-full focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary hover:bg-primary/90 text-white rounded-md px-4 py-2 text-sm font-medium transition-colors">
                ОК
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} WoodFrame. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
