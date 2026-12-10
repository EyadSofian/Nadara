/**
 * DRAFT legal text describing how this website actually behaves.
 * Requires review by local (Egyptian) counsel and clinic approval before public launch.
 */
export const LEGAL_UPDATED = "2026-12-10";

type Block = { h: string; p: string[] };

export const PRIVACY: Record<"ar" | "en", Block[]> = {
  ar: [
    { h: "من نحن", p: ["هذا الموقع خاص بنضارة كلينك في المنصورة (فرعا المشاية والمحطة). للتواصل بخصوص الخصوصية استخدمي أرقام الفروع الموضحة في الموقع."] },
    { h: "البيانات التي لا نجمعها", p: ["لا يتطلب الموقع إنشاء حساب.", "نموذج طلب الاستشارة لا يحفظ ولا يرسل أي بيانات إلى خوادمنا؛ يتم تجهيز رسالة على جهازك فقط تتضمن الخدمة والفرع والوقت المفضل.", "لا نطلب أي معلومات صحية أو صورًا عبر الموقع، ونرجو عدم إرسال تفاصيل صحية عبر الرسائل."] },
    { h: "التخزين على جهازك", p: ["نحفظ الفرع المفضل وخيار الموافقة على التحليلات في التخزين المحلي للمتصفح على جهازك فقط، ويمكنك حذفها من إعدادات المتصفح."] },
    { h: "التحليلات", p: ["لا يتم تفعيل أي أدوات تحليل إلا بعد اعتمادها من المركز وموافقتك الصريحة، وتقتصر على إحصاءات زيارات عامة دون بيانات شخصية أو صحية."] },
    { h: "خدمات خارجية", p: ["عند الضغط على واتساب أو الخرائط أو فيسبوك أو إنستجرام تنتقلين إلى خدمات طرف ثالث تخضع لسياساتها الخاصة.", "يستضاف الموقع لدى مزود استضافة قد يسجل بيانات تقنية مؤقتة (مثل عنوان IP) لأغراض الأمان والتشغيل."] },
    { h: "حقوقك", p: ["يمكنك طلب معرفة أو تصحيح أو حذف أي بيانات شاركتِها مباشرة مع الفرع عبر الهاتف أو واتساب، وذلك بالتواصل مع الفرع."] },
  ],
  en: [
    { h: "Who we are", p: ["This website belongs to Nadara Clinic in Mansoura (El Mashaya and El Mahatta branches). For privacy questions, please use the branch phone numbers listed on the site."] },
    { h: "Data we do not collect", p: ["The website does not require an account.", "The consultation request form does not store or send any data to our servers; it only prepares a message on your device containing the service, branch and preferred time.", "We do not request health information or photos through the website. Please do not send health details in messages."] },
    { h: "Storage on your device", p: ["Your preferred branch and analytics consent choice are saved only in your browser's local storage on your device. You can clear them in your browser settings."] },
    { h: "Analytics", p: ["No analytics tools run unless approved by the clinic and you explicitly consent. Analytics are limited to aggregate visit statistics, without personal or health data."] },
    { h: "Third-party services", p: ["Selecting WhatsApp, maps, Facebook or Instagram takes you to third-party services governed by their own policies.", "The website is hosted by a provider that may keep temporary technical logs (such as IP addresses) for security and operation."] },
    { h: "Your rights", p: ["You can ask to access, correct or delete any information you shared directly with a branch by phone or WhatsApp by contacting that branch."] },
  ],
};

export const TERMS: Record<"ar" | "en", Block[]> = {
  ar: [
    { h: "طبيعة المحتوى", p: ["المحتوى للتعريف بالخدمات وليس تشخيصًا أو توصية طبية. تختلف النتائج من شخص لآخر ويحدد الطبيب مدى ملاءمة الإجراء بعد الفحص."] },
    { h: "الأسعار والعروض", p: ["الأسعار المعروضة مرجعية ومنقولة من مواد إعلانية، وتحتاج تأكيد المركز قبل الحجز، وقد تتغير دون إشعار. لا تُطبق أي خصومات تلقائيًا."] },
    { h: "المواعيد", p: ["إرسال طلب استشارة لا يعني حجز موعد. يُعتبر الموعد مؤكدًا فقط بعد تأكيده من الفرع."] },
    { h: "الصور", p: ["بعض الصور توضيحية مولّدة بالذكاء الاصطناعي ولا تمثل مرضى أو مقر المركز، وصور الأجهزة مقتطعة من مواد إعلانية. صور الاحتفال والمركز حقيقية."] },
    { h: "الشركاء", p: ["ذكر الشركاء يوثق مشاركتهم في فعاليات احتفال سابقة ولا يعني تأييدًا طبيًا أو علاقة توريد."] },
    { h: "الملكية الفكرية", p: ["الشعار والمحتوى مملوكان لنضارة كلينك أو لأصحابها، ولا يجوز استخدامها دون إذن."] },
  ],
  en: [
    { h: "Nature of content", p: ["This information describes services and is not medical diagnosis or advice. Results vary; suitability is determined by a clinician after assessment."] },
    { h: "Prices and offers", p: ["Listed prices are for reference, transcribed from promotional material, and must be confirmed by the clinic before booking. They may change without notice. No discounts are applied automatically."] },
    { h: "Appointments", p: ["Sending a consultation request does not book an appointment. An appointment is confirmed only once the branch confirms it."] },
    { h: "Images", p: ["Some images are AI-generated illustrations and do not depict patients or the clinic's premises; device images are cropped from promotional material. Celebration and clinic photos are authentic."] },
    { h: "Partners", p: ["Naming partners documents their participation in past celebration events and does not imply medical endorsement or a supply relationship."] },
    { h: "Intellectual property", p: ["The logo and content belong to Nadara Clinic or their respective owners and may not be used without permission."] },
  ],
};
