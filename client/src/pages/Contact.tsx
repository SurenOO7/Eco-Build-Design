import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />

      <section className="bg-slate-900 text-white py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Свяжитесь с нами</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Наша команда готова ответить на все ваши вопросы о СИП-технологии и строительстве домов.
          </p>
        </div>
      </section>

      <main className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-8">Контактная информация</h2>
            
            <div className="space-y-8">
              <ContactItem 
                icon={<MapPin className="h-6 w-6 text-primary" />}
                title="Офис и производство"
                content={
                  <>
                    <p>Строительный проезд, 123</p>
                    <p>Московская область, Россия</p>
                  </>
                }
              />
              
              <ContactItem 
                icon={<Phone className="h-6 w-6 text-primary" />}
                title="Телефон"
                content={
                  <>
                    <p className="text-lg font-bold">8 (800) 511-73-25</p>
                    <p className="text-slate-500 text-sm">Бесплатно по России</p>
                  </>
                }
              />
              
              <ContactItem 
                icon={<Mail className="h-6 w-6 text-primary" />}
                title="Электронная почта"
                content={
                  <a href="mailto:info@ecoeurodom.ru" className="text-primary hover:underline">
                    info@ecoeurodom.ru
                  </a>
                }
              />
              
              <ContactItem 
                icon={<Clock className="h-6 w-6 text-primary" />}
                title="Режим работы"
                content={
                  <>
                    <p>Пн - Пт: 9:00 - 18:00</p>
                    <p>Сб - Вс: По записи</p>
                  </>
                }
              />
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 h-64 bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-center relative overflow-hidden">
               {/* Decorative map bg */}
               <div className="absolute inset-0 opacity-10" style={{
                 backgroundImage: "radial-gradient(#2E7D32 1px, transparent 1px)",
                 backgroundSize: "20px 20px"
               }}></div>
               <div className="text-slate-400 flex flex-col items-center">
                 <MapPin className="h-10 w-10 mb-2 text-slate-300" />
                 <span>Интерактивная карта</span>
               </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <InquiryForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ContactItem({ icon, title, content }: { icon: React.ReactNode, title: string, content: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
        <div className="text-muted-foreground">{content}</div>
      </div>
    </div>
  );
}
