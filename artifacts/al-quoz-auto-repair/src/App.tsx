import { useState, useEffect, useRef } from "react";

const PHONE = "+971549905059";
const WHATSAPP_URL = `https://wa.me/971549905059`;
const PHONE_URL = `tel:${PHONE}`;

const translations = {
  en: {
    dir: "ltr",
    navLogo: "Al Quoz Auto Repair",
    navPhone: PHONE,
    heroTitle: "Professional Auto Repair in Al Quoz",
    heroSubtitle: "Repair of cars and trucks of any complexity.",
    heroWhatsapp: "Contact on WhatsApp",
    heroCall: "Call Now",
    servicesTitle: "What We Repair",
    services: [
      { icon: "🔧", title: "Body Repair & Painting", desc: "Cars and trucks, all makes and models" },
      { icon: "⚙️", title: "Engine Replacement & Overhaul", desc: "Full engine diagnostics and rebuild" },
      { icon: "🔩", title: "Suspension & Transmission", desc: "Precision repair for smooth driving" },
      { icon: "💻", title: "Computer Diagnostics", desc: "Advanced electronic fault detection" },
      { icon: "🚙", title: "4x4 / SUV Services", desc: "Specialists in off-road & luxury SUVs" },
      { icon: "🚛", title: "Commercial Truck Service", desc: "Full service for light and heavy trucks" },
    ],
    teamTitle: "Our Experience",
    teamText: "Over 10 years working with American, European and Japanese vehicles. Certified specialists. Trust us with your car.",
    reviewsTitle: "Our Clients Trust Us",
    reviews: [
      {
        name: "Happy Customer",
        car: "Google Review",
        text: "I highly recommend Deekshith for his outstanding professionalism and dedication and i m very happy and thanks to auto repair garage ❤️❤️❤️",
        img: "/aston.png",
      },
      {
        name: "Verified Customer",
        car: "Google Review",
        text: "This is the BEST vehicle workshop in the area. From diagnosis to final delivery, everything was handled in a TOP professional manner. Honest pricing, skilled technicians, and great customer service. I will definitely come back.",
        img: "/mustang.png",
      },
      {
        name: "Satisfied Customer",
        car: "Google Review",
        text: "Good service specially deekshith very kind and he makes more discounts",
        img: "/shop3.png",
      },
    ],
    contactTitle: "How to Find Us",
    address: "Al Qouz Ind.third - Al Quoz - Dubai - UAE",
    callBtn: "Call Now",
    footerPhone: PHONE,
    footerWhatsapp: "WhatsApp",
    footerAddress: "Al Quoz Industrial Area 3, Dubai, UAE",
    footerRights: "© 2024 Al Quoz Auto Repair. All rights reserved.",
  },
  ar: {
    dir: "rtl",
    navLogo: "القوز لإصلاح المركبات",
    navPhone: PHONE,
    heroTitle: "ورشة إصلاح سيارات محترفة في القوز",
    heroSubtitle: "إصلاح السيارات والشاحنات بجميع تعقيداتها.",
    heroWhatsapp: "تواصل عبر واتساب",
    heroCall: "اتصل الآن",
    servicesTitle: "ماذا نصلح",
    services: [
      { icon: "🔧", title: "إصلاح الهيكل والطلاء", desc: "سيارات وشاحنات، جميع الماركات والطرازات" },
      { icon: "⚙️", title: "استبدال وتجديد المحرك", desc: "تشخيص كامل وإعادة تجميع المحرك" },
      { icon: "🔩", title: "إصلاح التعليق وناقل الحركة", desc: "إصلاح دقيق لقيادة سلسة" },
      { icon: "💻", title: "التشخيص الإلكتروني", desc: "كشف الأعطال الإلكترونية المتقدمة" },
      { icon: "🚙", title: "خدمات الدفع الرباعي", desc: "متخصصون في سيارات الدفع الرباعي الفاخرة" },
      { icon: "🚛", title: "خدمة الشاحنات التجارية", desc: "خدمة كاملة للشاحنات الخفيفة والثقيلة" },
    ],
    teamTitle: "خبرتنا",
    teamText: "أكثر من 10 سنوات في العمل مع السيارات الأمريكية والأوروبية واليابانية. متخصصون معتمدون. ثق بنا في إصلاح سيارتك.",
    reviewsTitle: "يثق بنا العملاء",
    reviews: [
      {
        name: "عميل سعيد",
        car: "تقييم جوجل",
        text: "I highly recommend Deekshith for his outstanding professionalism and dedication and i m very happy and thanks to auto repair garage ❤️❤️❤️",
        img: "/aston.png",
      },
      {
        name: "عميل موثق",
        car: "تقييم جوجل",
        text: "This is the BEST vehicle workshop in the area. From diagnosis to final delivery, everything was handled in a TOP professional manner. Honest pricing, skilled technicians, and great customer service. I will definitely come back.",
        img: "/mustang.png",
      },
      {
        name: "عميل راضٍ",
        car: "تقييم جوجل",
        text: "Good service specially deekshith very kind and he makes more discounts",
        img: "/shop3.png",
      },
    ],
    contactTitle: "كيفية الوصول إلينا",
    address: "القوز الصناعية الثالثة - القوز - دبي - الإمارات العربية المتحدة",
    callBtn: "اتصل الآن",
    footerPhone: PHONE,
    footerWhatsapp: "واتساب",
    footerAddress: "منطقة القوز الصناعية 3، دبي، الإمارات",
    footerRights: "© 2024 القوز لإصلاح المركبات. جميع الحقوق محفوظة.",
  },
};

type Lang = "en" | "ar";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const t = translations[lang];

  return (
    <div className={`min-h-screen bg-[#0e1117] text-white ${lang === "ar" ? "rtl" : "ltr"}`} dir={t.dir}>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Cairo:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0e1117]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">
              AR
            </div>
            <span className={`font-bold text-base sm:text-lg text-white ${lang === "ar" ? "arabic" : ""}`}>
              {t.navLogo}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href={PHONE_URL} className="hidden sm:block text-orange-400 font-semibold text-sm hover:text-orange-300 transition-colors">
              {t.navPhone}
            </a>
            <div className="flex items-center bg-[#1a1f2e] rounded-full p-1 border border-white/10">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "en" ? "bg-orange-500 text-white" : "text-gray-400 hover:text-white"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("ar")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "ar" ? "bg-orange-500 text-white" : "text-gray-400 hover:text-white"}`}
              >
                عربي
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/facade.png"
            alt="Al Quoz Auto Repair"
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e1117]/40 via-[#0e1117]/50 to-[#0e1117]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className={`text-orange-300 text-xs font-semibold tracking-wide ${lang === "ar" ? "arabic" : ""}`}>
                {lang === "en" ? "Dubai, Al Quoz Industrial Area" : "دبي، منطقة القوز الصناعية"}
              </span>
            </div>
            <h1 className={`text-3xl sm:text-5xl font-bold text-white leading-tight mb-4 animate-fade-in-up ${lang === "ar" ? "arabic" : ""}`}>
              {t.heroTitle}
            </h1>
            <p className={`text-gray-300 text-lg sm:text-xl mb-8 animate-fade-in-up ${lang === "ar" ? "arabic" : ""}`} style={{ animationDelay: "0.15s" }}>
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-green-500/30 hover:scale-105 ${lang === "ar" ? "arabic" : ""}`}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                {t.heroWhatsapp}
              </a>
              <a
                href={PHONE_URL}
                className={`inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition-all hover:scale-105 ${lang === "ar" ? "arabic" : ""}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.69A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
                {t.heroCall}
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0e1117] to-transparent" />
      </section>

      {/* GALLERY STRIP */}
      <section className="bg-[#0e1117] py-10 overflow-hidden">
        <div className="flex gap-4 px-4 overflow-x-auto max-w-7xl mx-auto pb-2" style={{ scrollbarWidth: "thin", scrollbarColor: "#f97316 #1a1f2e" }}>
          {["/shop1.png", "/shop2.png", "/paint.png", "/shop3.png", "/car4.png", "/car5.png", "/aston.png", "/mustang.png"].map((src, i) => (
            <div key={i} className="flex-shrink-0 w-64 sm:w-72 h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all hover:scale-105 duration-300">
              <img src={src} alt="Workshop" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 bg-[#0e1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-3 ${lang === "ar" ? "arabic" : ""}`}>
                {t.servicesTitle}
              </h2>
              <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.map((s, i) => (
              <RevealSection key={i}>
                <div
                  className={`group bg-[#161b27] border border-white/10 hover:border-orange-500/50 rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 cursor-default ${lang === "ar" ? "text-right" : ""}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-2xl group-hover:bg-orange-500/25 transition-colors">
                    {s.icon}
                  </div>
                  <h3 className={`text-white font-semibold text-lg ${lang === "ar" ? "arabic" : ""}`}>{s.title}</h3>
                  <p className={`text-gray-400 text-sm leading-relaxed ${lang === "ar" ? "arabic" : ""}`}>{s.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM EXPERIENCE SECTION */}
      <section className="py-20 bg-[#111520]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <RevealSection>
            <div className="flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1">
                <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${lang === "ar" ? "arabic" : ""}`}>
                  {t.teamTitle}
                </h2>
                <div className="w-16 h-1 bg-orange-500 rounded-full mb-6" />
                <p className={`text-gray-300 text-lg leading-relaxed mb-8 ${lang === "ar" ? "arabic" : ""}`}>
                  {t.teamText}
                </p>
                <div className="grid grid-cols-3 gap-6 mb-6">
                  {[
                    { num: "10+", label: lang === "ar" ? "سنوات خبرة" : "Years Experience" },
                    { num: "5000+", label: lang === "ar" ? "سيارة تم إصلاحها" : "Cars Repaired" },
                    { num: "100%", label: lang === "ar" ? "ضمان الجودة" : "Quality Guarantee" },
                  ].map((stat, i) => (
                    <div key={i} className={`text-center ${lang === "ar" ? "arabic" : ""}`}>
                      <div className="text-2xl sm:text-3xl font-bold text-orange-400">{stat.num}</div>
                      <div className="text-gray-400 text-xs sm:text-sm mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className={`inline-flex items-center gap-3 bg-white/5 border border-white/15 rounded-2xl px-5 py-3 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
                  <svg viewBox="0 0 48 48" className="w-7 h-7 flex-shrink-0"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg>
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} viewBox="0 0 20 20" fill="#FBBC05" className="w-4 h-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                      <span className="text-white font-bold text-sm ml-1">5.0</span>
                    </div>
                    <div className={`text-gray-400 text-xs ${lang === "ar" ? "arabic" : ""}`}>
                      {lang === "ar" ? "تقييم على خرائط جوجل" : "Rating on Google Maps"}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden h-72 sm:h-80 border border-white/10">
                  <img src="/shop2.png" alt="Our workshop" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className={`absolute bottom-4 ${lang === "ar" ? "right-4 arabic" : "left-4"} flex items-center gap-2 bg-orange-500 text-white text-sm font-bold px-4 py-2 rounded-xl`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                    {lang === "ar" ? "متخصصون معتمدون" : "Certified Specialists"}
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-20 bg-[#0e1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-3 ${lang === "ar" ? "arabic" : ""}`}>
                {t.reviewsTitle}
              </h2>
              <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.reviews.map((r, i) => (
              <RevealSection key={i}>
                <div className={`bg-[#161b27] border border-white/10 hover:border-orange-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 ${lang === "ar" ? "text-right" : ""}`}>
                  <div className="h-44 overflow-hidden">
                    <img src={r.img} alt={r.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex mb-3 gap-0.5">
                      {[...Array(5)].map((_, si) => (
                        <svg key={si} viewBox="0 0 20 20" fill="#f97316" className="w-4 h-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                    </div>
                    <p className={`text-gray-300 text-sm leading-relaxed mb-4 ${lang === "ar" ? "arabic" : ""}`}>"{r.text}"</p>
                    <div>
                      <div className={`text-white font-semibold text-sm ${lang === "ar" ? "arabic" : ""}`}>{r.name}</div>
                      <div className={`text-orange-400 text-xs ${lang === "ar" ? "arabic" : ""}`}>{r.car}</div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 bg-[#111520]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-3 ${lang === "ar" ? "arabic" : ""}`}>
                {t.contactTitle}
              </h2>
              <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full" />
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <RevealSection>
              <div className={`bg-[#161b27] border border-white/10 rounded-2xl p-8 h-full flex flex-col justify-between ${lang === "ar" ? "text-right arabic" : ""}`}>
                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" className="w-5 h-5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm mb-1">{lang === "ar" ? "العنوان" : "Address"}</div>
                      <div className="text-white font-medium">{t.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.69A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm mb-1">{lang === "ar" ? "الهاتف" : "Phone"}</div>
                      <a href={PHONE_URL} className="text-2xl font-bold text-orange-400 hover:text-orange-300 transition-colors block">
                        {PHONE}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={PHONE_URL}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-5 py-3 rounded-xl transition-all hover:scale-105"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.69A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
                    {t.callBtn}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-5 py-3 rounded-xl transition-all hover:scale-105"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            </RevealSection>
            <RevealSection>
              <div className="rounded-2xl overflow-hidden border border-white/10 h-80 lg:h-full min-h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.4!2d55.237!3d25.164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69f4a1234567%3A0xabcdef!2sAl+Quoz+Industrial+Area+3%2C+Dubai!5e0!3m2!1sen!2sae!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "100%", width: "100%" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al Quoz Auto Repair location"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#080b12] border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className={lang === "ar" ? "text-right arabic" : ""}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xs">AR</div>
                <span className="font-bold text-white">{t.navLogo}</span>
              </div>
              <p className="text-gray-400 text-sm">{t.footerAddress}</p>
            </div>
            <div className={`flex flex-col items-center gap-3 ${lang === "ar" ? "arabic" : ""}`}>
              <a href={PHONE_URL} className="text-orange-400 font-bold text-lg hover:text-orange-300 transition-colors">
                {t.footerPhone}
              </a>
              <div className="flex gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-600/20 hover:bg-green-600/40 border border-green-600/40 text-green-400 font-semibold px-4 py-2 rounded-xl text-sm transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {t.footerWhatsapp}
                </a>
              </div>
            </div>
          </div>
          <div className={`mt-8 pt-6 border-t border-white/10 text-center text-gray-500 text-xs ${lang === "ar" ? "arabic" : ""}`}>
            {t.footerRights}
          </div>
        </div>
      </footer>
    </div>
  );
}
