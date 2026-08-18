const CALCULATORS = [
  {
    "slug": "basic-calculator",
    "title": "الآلة الحاسبة الأساسية",
    "desc": "عمليات الجمع والطرح والضرب والقسمة بين رقمين.",
    "category": "math",
    "icon": "➕"
  },
  {
    "slug": "scientific-calculator",
    "title": "الآلة الحاسبة العلمية",
    "desc": "اكتب أي عملية حسابية باستخدام: + - * / ^ () والدوال sin cos tan sqrt log ln",
    "category": "math",
    "icon": "🧮"
  },
  {
    "slug": "percentage-calculator",
    "title": "حاسبة النسبة المئوية",
    "desc": "احسب النسبة المئوية من عدد، أو نسبة عدد إلى آخر، أو نسبة التغيّر.",
    "category": "math",
    "icon": "％"
  },
  {
    "slug": "quadratic-calculator",
    "title": "حاسبة المعادلة التربيعية",
    "desc": "حل معادلة من الدرجة الثانية بالصيغة ax² + bx + c = 0",
    "category": "math",
    "icon": "𝑥²"
  },
  {
    "slug": "average-calculator",
    "title": "حاسبة المتوسط الحسابي",
    "desc": "أدخل مجموعة أرقام مفصولة بفواصل لحساب المتوسط والمجموع وأكبر وأصغر قيمة.",
    "category": "math",
    "icon": "📊"
  },
  {
    "slug": "power-root-calculator",
    "title": "حاسبة القوى والجذور",
    "desc": "احسب رفع عدد لأس معين، أو استخراج جذره من أي درجة.",
    "category": "math",
    "icon": "√"
  },
  {
    "slug": "fraction-calculator",
    "title": "حاسبة الكسور",
    "desc": "اجمع أو اطرح أو اضرب أو اقسم كسرين واحصل على الناتج مبسّطاً.",
    "category": "math",
    "icon": "½"
  },
  {
    "slug": "number-base-converter",
    "title": "محول الأنظمة العددية",
    "desc": "حوّل رقماً بين النظام العشري والثنائي والثماني والسادس عشر.",
    "category": "math",
    "icon": "0101"
  },
  {
    "slug": "loan-calculator",
    "title": "حاسبة القروض",
    "desc": "احسب القسط الشهري وإجمالي الفوائد لأي قرض بالتقسيط الثابت.",
    "category": "finance",
    "icon": "🏦"
  },
  {
    "slug": "simple-interest-calculator",
    "title": "حاسبة الفائدة البسيطة",
    "desc": "احسب قيمة الفائدة البسيطة والمبلغ الإجمالي بعد مدة معينة.",
    "category": "finance",
    "icon": "💰"
  },
  {
    "slug": "compound-interest-calculator",
    "title": "حاسبة الفائدة المركبة",
    "desc": "احسب نمو استثمارك مع الفائدة المركبة حسب عدد مرات الاحتساب.",
    "category": "finance",
    "icon": "📈"
  },
  {
    "slug": "discount-calculator",
    "title": "حاسبة الخصم",
    "desc": "احسب السعر بعد الخصم وقيمة التوفير.",
    "category": "finance",
    "icon": "🏷️"
  },
  {
    "slug": "tax-calculator",
    "title": "حاسبة ضريبة القيمة المضافة",
    "desc": "أضف أو استخرج الضريبة من مبلغ معين.",
    "category": "finance",
    "icon": "🧾"
  },
  {
    "slug": "zakat-calculator",
    "title": "حاسبة الزكاة",
    "desc": "احسب زكاة المال بنسبة 2.5% لمن بلغ ماله النصاب وحال عليه الحول.",
    "category": "finance",
    "icon": "🕌"
  },
  {
    "slug": "hourly-wage-calculator",
    "title": "حاسبة الراتب بالساعة",
    "desc": "حوّل أجرك بالساعة إلى دخل يومي وأسبوعي وشهري وسنوي.",
    "category": "finance",
    "icon": "⏱️"
  },
  {
    "slug": "retirement-calculator",
    "title": "حاسبة ادخار التقاعد",
    "desc": "قدّر قيمة مدخراتك عند التقاعد بناءً على الادخار الشهري والعائد المتوقع.",
    "category": "finance",
    "icon": "🏖️"
  },
  {
    "slug": "tip-calculator",
    "title": "حاسبة الإكرامية (البقشيش)",
    "desc": "احسب قيمة الإكرامية والإجمالي، مع تقسيمها على عدد الأشخاص.",
    "category": "finance",
    "icon": "🍽️"
  },
  {
    "slug": "budget-calculator",
    "title": "حاسبة الميزانية الشهرية",
    "desc": "قسّم دخلك الشهري حسب قاعدة 50/30/20 (احتياجات / رغبات / ادخار).",
    "category": "finance",
    "icon": "📋"
  },
  {
    "slug": "bmi-calculator",
    "title": "حاسبة مؤشر كتلة الجسم",
    "desc": "احسب مؤشر كتلة الجسم (BMI) وتصنيفه من الوزن والطول.",
    "category": "health",
    "icon": "⚖️"
  },
  {
    "slug": "calorie-calculator",
    "title": "حاسبة السعرات الحرارية",
    "desc": "احسب معدل الأيض الأساسي واحتياجك اليومي من السعرات حسب نشاطك.",
    "category": "health",
    "icon": "🔥"
  },
  {
    "slug": "ideal-weight-calculator",
    "title": "حاسبة الوزن المثالي",
    "desc": "تقدير الوزن المثالي بناءً على الطول والجنس (معادلة Devine).",
    "category": "health",
    "icon": "🎯"
  },
  {
    "slug": "pregnancy-calculator",
    "title": "حاسبة موعد الولادة",
    "desc": "احسب موعد الولادة المتوقع وعدد أسابيع الحمل من تاريخ آخر دورة شهرية.",
    "category": "health",
    "icon": "🤰"
  },
  {
    "slug": "body-fat-calculator",
    "title": "حاسبة نسبة الدهون بالجسم",
    "desc": "تقدير نسبة الدهون باستخدام طريقة البحرية الأمريكية (قياسات محيط الجسم).",
    "category": "health",
    "icon": "📏"
  },
  {
    "slug": "water-intake-calculator",
    "title": "حاسبة كمية الماء اليومية",
    "desc": "قدّر احتياجك اليومي من الماء حسب وزنك ومستوى نشاطك.",
    "category": "health",
    "icon": "💧"
  },
  {
    "slug": "age-calculator",
    "title": "حاسبة العمر",
    "desc": "احسب عمرك بالسنوات والأشهر والأيام بدقة من تاريخ ميلادك.",
    "category": "date",
    "icon": "🎂"
  },
  {
    "slug": "date-difference-calculator",
    "title": "حاسبة الفرق بين تاريخين",
    "desc": "احسب عدد الأيام والأسابيع والأشهر بين تاريخين.",
    "category": "date",
    "icon": "📆"
  },
  {
    "slug": "date-add-subtract-calculator",
    "title": "حاسبة إضافة أو طرح أيام من تاريخ",
    "desc": "أضف أو اطرح عدداً من الأيام إلى تاريخ معيّن واحصل على التاريخ الناتج.",
    "category": "date",
    "icon": "🗓️"
  },
  {
    "slug": "countdown-calculator",
    "title": "حاسبة العد التنازلي",
    "desc": "احسب الوقت المتبقي حتى تاريخ ووقت معيّن في المستقبل.",
    "category": "date",
    "icon": "⏳"
  },
  {
    "slug": "unit-converter",
    "title": "محول الوحدات",
    "desc": "حوّل بين وحدات الطول أو الوزن أو درجة الحرارة بسهولة.",
    "category": "convert",
    "icon": "🔁"
  },
  {
    "slug": "speed-distance-time-calculator",
    "title": "حاسبة السرعة والمسافة والزمن",
    "desc": "احسب أياً من السرعة أو المسافة أو الزمن إذا عرفت القيمتين الأخريين.",
    "category": "convert",
    "icon": "🚗"
  }
];
