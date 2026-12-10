/** Authentic photos published by the clinic on its anniversary site (nadara-12-years.vercel.app). */
export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  altAr: string;
  altEn: string;
  tag: "clinic" | "anniversary";
}

export const GALLERY: GalleryPhoto[] = [
  { src: "/images/gallery/clinic-sign.webp", width: 899, height: 1599, tag: "clinic", altAr: "لافتة مركز نضارة المضيئة على جدار من الحجر داخل المركز في المنصورة", altEn: "The illuminated Nadara sign on a stone wall inside the clinic in Mansoura" },
  { src: "/images/gallery/anniversary-reception.webp", width: 478, height: 850, tag: "anniversary", altAr: "استقبال المركز مزين بالبالونات الذهبية والسوداء والبيضاء يوم الاحتفال", altEn: "The clinic reception decorated with gold, black and white balloons on celebration day" },
  { src: "/images/gallery/team-mural.webp", width: 478, height: 850, tag: "clinic", altAr: "جدارية مرسومة تضم وجوه فريق نضارة بأسلوب الكاريكاتير بجوار بالونات الاحتفال", altEn: "A painted caricature mural of the Nadara team beside celebration balloons" },
  { src: "/images/gallery/biomedica-balloons.webp", width: 899, height: 1599, tag: "anniversary", altAr: "تنسيق بالونات ذهبية وبيضاء يتوسطه شريط يحمل اسم Bio Medica", altEn: "Gold and white balloon arrangement with a Bio Medica ribbon" },
  { src: "/images/gallery/biomedica-gifts.webp", width: 899, height: 1599, tag: "anniversary", altAr: "طاولة عليها منتجات CEFIX ومنتجات Vidaily Care وحقائب هدايا زرقاء من Biomedica", altEn: "A table with CEFIX and Vidaily Care products and blue Biomedica gift bags" },
  { src: "/images/gallery/eramed-gift-bags.webp", width: 480, height: 848, tag: "anniversary", altAr: "مجموعة حقائب بيضاء تحمل شعار Era.Med Pharma مصفوفة على حامل داخل المركز", altEn: "White Era.Med Pharma gift bags lined up on a stand inside the clinic" },
  { src: "/images/gallery/gift-bags.webp", width: 899, height: 1599, tag: "anniversary", altAr: "عربة عليها حقائب هدايا وردية تحمل علامة B&B وحقائب خضراء ومنتجات للعناية", altEn: "A trolley with pink B&B gift bags, green bags and care products" },
  { src: "/images/gallery/cefix-sign.webp", width: 478, height: 850, tag: "anniversary", altAr: "علبة أمبولات CEFIX أمام لافتة نضارة المضيئة", altEn: "A box of CEFIX ampoules in front of the illuminated Nadara sign" },
];
