import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  heroTitle: {
    uz: "QUVURLI ARMATURA SOTISH",
    ru: "ПРОДАЖА ТРУБОПРОВОДНОЙ АРМАТУРЫ",
    en: "SALE OF PIPE FITTINGS"
  },
  heroSubtitle: {
    uz: "Chiqarilgan mahsulotlar bir necha bosqichli sifat tekshiruvidan o'tadi. Zavod narxlari va qurilish kompaniyalari uchun mahsulot yetkazib berishda maxsus chegirmalar",
    ru: "Выпускаемая продукция проходит несколько ступеней проверки качества. Заводские цены и специальные скидки при поставке продукции для строительных компаний",
    en: "Released products undergo several stages of quality control. Factory prices and special discounts for product delivery to construction companies"
  },
  aboutUs: {
    uz: "BIZ HAQIMIZDA",
    ru: "ПОДРОБНЕЕ О НАС",
    en: "MORE ABOUT US"
  },
  reliability: {
    uz: "HAR BIR BOG'LANISHDA ISHONCHLILIK",
    ru: "НАДЁЖНОСТЬ В КАЖДОМ СОЕДИНЕНИИ",
    en: "RELIABILITY IN EVERY CONNECTION"
  },
  companyDesc: {
    uz: "Bizning kompaniya sanoat, qurilish va kommunal xo'jalik uchun quvur armaturalarini yetkazib beruvchi yetakchi kompaniyadir. Biz 10 yildan ortiq vaqt davomida armatura bozorida ishlaymiz va mijozlarimizni sifatli mahsulotlar, zamonaviy texnik yechimlar va yuqori darajadagi xizmat ko'rsatish bilan ta'minlaymiz. Bizning assortimentimizda zasuvalka, klapanlar, ventillar, filtrlar, teskari va tartibga soluvchi klapanlar, shuningdek turli tarmoqlar uchun boshqa turdagi armaturalar mavjud.",
    ru: "Наша компания — ведущий поставщик трубопроводной арматуры для промышленности, строительства и коммунального хозяйства. Мы более 10 лет работаем на рынке арматуры, обеспечивая клиентов качественной продукцией, современными техническими решениями и высоким уровнем сервиса. В нашем ассортименте представлены задвижки, клапаны, вентили, фильтры, обратные и регулирующие клапаны, а также множество других видов арматуры для различных отраслей.",
    en: "Our company is a leading supplier of pipe fittings for industry, construction and utilities. We have been working in the fittings market for more than 10 years, providing customers with quality products, modern technical solutions and a high level of service. Our range includes gate valves, valves, filters, check and control valves, as well as many other types of fittings for various industries."
  },
  experienceDesc: {
    uz: "Tajriba yillari. Biz 2014 yildan beri quvur armaturalari yetkazib berish sohasida muhim tajribaga ega bo'ldik. Shu vaqt ichida Rossiya va MDH bo'ylab 2000 dan ortiq muvaffaqiyatli loyihalar amalga oshirildi.",
    ru: "Лет опыта работы. Мы накопили значительный опыт, работая в сфере поставок трубопроводной арматуры с 2014 года. За это время реализовано свыше 2 000 успешных проектов по всей России и СНГ.",
    en: "Years of experience. We have accumulated significant experience working in the field of pipe fittings supply since 2014. During this time, more than 2,000 successful projects have been implemented throughout Russia and the CIS."
  },
  guaranteeDesc: {
    uz: "Kafolat! Ko'pgina mahsulotlar uchun 5 yilgacha kengaytirilgan kafolatlar amal qiladi, bu bizning armaturalarimizning ishonchliligini va sifatga ishonchimizni tasdiqlaydi.",
    ru: "Гарантия! На многие виды продукции действуют расширенные гарантии сроком до 5 лет, что подтверждает надёжность арматуры и нашу уверенность в качестве.",
    en: "Guarantee! Many types of products have extended warranties of up to 5 years, which confirms the reliability of the fittings and our confidence in quality."
  },
  yearsPlus: {
    uz: "10+",
    ru: "10+",
    en: "10+"
  },
  hoursDelivery: {
    uz: "48 SOAT",
    ru: "48 ЧАСОВ",
    en: "48 HOURS"
  },
  deliveryDesc: {
    uz: "Yetkazib berish. Bizning logistika xizmatimiz operativ yuk tashishni ta'minlaydi",
    ru: "Доставка. Наша служба логистики обеспечивает оперативную отгрузку",
    en: "Delivery. Our logistics service ensures prompt shipment"
  },
  productsCount: {
    uz: "5 000",
    ru: "5 000",
    en: "5 000"
  },
  productsDesc: {
    uz: "Ombordagi armatura nomlari. Katta mahsulot assortimenti",
    ru: "Наименований арматуры на складе. Большой ассортимент изделий",
    en: "Names of fittings in stock. Large assortment of products"
  },
  manufacturersCount: {
    uz: "100+",
    ru: "100+",
    en: "100+"
  },
  manufacturersDesc: {
    uz: "Ishlab chiqaruvchilar. Bizning hamkorlarimizda faqat ishonchli ishlab chiqaruvchilar",
    ru: "Производителей. В наших партнёрах — только надёжные производители",
    en: "Manufacturers. Our partners include only reliable manufacturers"
  },
  valves: {
    uz: "ZASUVALKA",
    ru: "ЗАДВИЖКИ",
    en: "GATE VALVES"
  },
  valvesDesc: {
    uz: "Bizning kompaniya quvur armaturalari yetkazib berish bo'yicha kompleks xizmatlarni taqdim etadi",
    ru: "Наша компания предоставляет комплексные услуги по поставке трубопроводной арматуры",
    en: "Our company provides comprehensive services for the supply of pipe fittings"
  },
  valvesFeature1: {
    uz: "Eski armaturalarni modernizatsiya qilish va almashtirish",
    ru: "Модернизация и замена устаревшей арматуры",
    en: "Modernization and replacement of outdated fittings"
  },
  valvesFeature2: {
    uz: "Xizmat ko'rsatish va kafolat xizmati",
    ru: "Сервисное и гарантийное обслуживание",
    en: "Service and warranty maintenance"
  },
  moreDetails: {
    uz: "BATAFSIL",
    ru: "ПОДРОБНЕЕ",
    en: "MORE DETAILS"
  },
  cranes: {
    uz: "KRANLAR",
    ru: "КРАНЫ",
    en: "CRANES"
  },
  discount: {
    uz: "CHEGIRMA 10%",
    ru: "СКИДКА 10%",
    en: "DISCOUNT 10%"
  },
  discountDesc: {
    uz: "Faqat oy oxirigacha noyob taklif amal qiladi — kompanimizda birinchi quvur armaturasi buyurtmasida 10% chegirma oling! Biz yangi hamkorlarning ishonchini qadrlaymiz va nafaqat qulay shartlarni, balki barcha bosqichlarda professional xizmatni ham ta'minlashga tayyormiz. Bizdan armatura yoki to'plamlar xarid qilganingizda, siz sifat kafolatini, tez yetkazib berishni va uskunalarni tanlashda muhandisning bepul maslahatini olasiz",
    ru: "Только до конца месяца действует уникальное предложение — получите скидку 10% на первый заказ трубопроводной арматуры в нашей компании! Мы ценим доверие новых партнёров и готовы обеспечить не только выгодные условия, но и профессиональный сервис на всех этапах сотрудничества. Покупая у нас арматуру или комплектующие, вы получете гарантию качества, быструю доставку и бесплатную консультацию инженера по подбору оборудования",
    en: "Only until the end of the month is a unique offer valid - get a 10% discount on your first order of pipe fittings in our company! We value the trust of new partners and are ready to provide not only favorable conditions, but also professional service at all stages of cooperation. When you buy fittings or components from us, you get a quality guarantee, fast delivery and free consultation of an engineer on the selection of equipment"
  },
  discountNote1: {
    uz: "Chegirma 10% faqat kompaniyaning yangi mijozlari uchun taqdim etiladi",
    ru: "Скидка 10% предоставляется только для новых клиентов компании",
    en: "The 10% discount is provided only for new customers of the company"
  },
  discountNote2: {
    uz: "Aksiyada quvur armaturalarining barcha assortimenti ishtirok etadi",
    ru: "В акции участвует весь ассортимент трубопроводной арматуры",
    en: "The entire range of pipe fittings participates in the promotion"
  },
  discountNote3: {
    uz: "Buyurtmaning minimal summasi — 30 000 rubl",
    ru: "Минимальная сумма заказа — 30 000 рублей",
    en: "Minimum order amount - 30,000 rubles"
  },
  leaveRequest: {
    uz: "ARIZA QOLDIRING",
    ru: "ОСТАВИТЬ ЗАЯВКУ",
    en: "LEAVE A REQUEST"
  },
  requestSubtitle: {
    uz: "Kompaniya xizmatlarini onlayn buyurtma qiling va 20% chegirma oling",
    ru: "Закажите услуги компании on-line и получите скидку 20%",
    en: "Order the company's services online and get a 20% discount"
  },
  yourName: {
    uz: "Ismingiz",
    ru: "Ваше имя",
    en: "Your name"
  },
  phone: {
    uz: "Telefon *",
    ru: "Телефон *",
    en: "Phone *"
  },
  comment: {
    uz: "Izoh",
    ru: "Комментарий",
    en: "Comment"
  },
  agreeTerms: {
    uz: "Foydalanuvchi shartnomasiga roziman",
    ru: "Ознакомлен с пользовательским соглашением",
    en: "I agree to the terms of use"
  },
  send: {
    uz: "YUBORISH",
    ru: "ОТПРАВИТЬ",
    en: "SEND"
  },
  reviews: {
    uz: "SIZNING FIKRLARINGIZ",
    ru: "ВАШИ ОТЗЫВЫ",
    en: "YOUR REVIEWS"
  },
  faq: {
    uz: "KO'P BER ILINADIGAN SAVOLLAR",
    ru: "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ",
    en: "FREQUENTLY ASKED QUESTIONS"
  },
  faq1Q: {
    uz: "1. BUYURTMANI QANDAY RASMIYLASHTIRISH MUMKIN?",
    ru: "1. КАК ОФОРМИТЬ ЗАКАЗ?",
    en: "1. HOW TO PLACE AN ORDER?"
  },
  faq2Q: {
    uz: "2. QANCHALIK TEZ-TEZ KOMPLEKS TEKSHIRUVDAN O'TKAZISH KERAK?",
    ru: "2. КАК ЧАСТО СЛЕДУЕТ ПРОХОДИТЬ КОМПЛЕКСНОЕ ОБСЛЕДОВАНИЕ?",
    en: "2. HOW OFTEN SHOULD A COMPREHENSIVE EXAMINATION BE CARRIED OUT?"
  },
  faq3Q: {
    uz: "3. TEXNIK KONSULTATSIYA OLISH MUMKINMI?",
    ru: "3. МОЖНО �ИЛИ ПОЛУЧИТЬ ТЕХНИЧЕСКУЮ КОНСУЛЬТАЦИЮ?",
    en: "3. IS IT POSSIBLE TO GET TECHNICAL CONSULTATION?"
  },
  faq4Q: {
    uz: "4. YETKAZIB BERILADIGAN MAHSULOTGA KAFOLAT BORMI?",
    ru: "4. ЕСТЬ ЛИ ГАРАНТИЯ НА ПОСТАВЛЯЕМУЮ ПРОДУКЦИЮ?",
    en: "4. IS THERE A WARRANTY ON THE SUPPLIED PRODUCTS?"
  },
  weAreOnline: {
    uz: "Onlayn savol bering",
    ru: "Задать вопрос on-line",
    en: "Ask a question online"
  },
  quality: {
    uz: "ISHONCHLILIK VA SIFAT",
    ru: "НАДЁЖНОСТЬ И КАЧЕСТВО",
    en: "RELIABILITY AND QUALITY"
  },
  experience: {
    uz: "TAJRIBA VA PROFESSIONALLIK",
    ru: "ОПЫТ И ПРОФЕССИОНАЛИЗМ",
    en: "EXPERIENCE AND PROFESSIONALISM"
  },
  assortment: {
    uz: "KENG ASSORTIMENT",
    ru: "ШИРОКИЙ АССОРТИМЕНТ",
    en: "WIDE ASSORTMENT"
  },
  individual: {
    uz: "INDIVIDUAL YONDASHUV",
    ru: "ИНДИВИДУАЛЬНЫЙ ПОДХОД",
    en: "INDIVIDUAL APPROACH"
  },
  aboutCompany: {
    uz: "KOMPANIYA HAQIDA BATAFSIL",
    ru: "ПОДРОБНЕЕ О КОМПАНИИ",
    en: "MORE ABOUT THE COMPANY"
  },
  fiveYears: {
    uz: "5 YIL",
    ru: "5 ЛЕТ",
    en: "5 YEARS"
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
