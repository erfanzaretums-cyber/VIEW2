

export const DAY_NAMES = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

export const SUBJECT_OPTIONS = [
  "زیست شناسی",
  "فیزیک",
  "شیمی",
  "ریاضیات",
  "زمین شناسی",
  "ادبیات فارسی",
  "عربی",
  "دین و زندگی",
  "زبان انگلیسی",
  "مشاوره/جبرانی",
  "آزمون",
  "استراحت"
];

export const PART_TYPES = [
  "مطالعه + تست‌کوتاه",
  "تست‌زنی",
  "کلاس",
  "مرور",
  "آزمون جامع",
  "جبرانی"
];

export const SUBJECT_THEMES: Record<string, { bg: string; text: string; border: string }> = {
  "زیست": { bg: "bg-green-100", text: "text-green-900", border: "border-green-300" },
  "فیزیک": { bg: "bg-blue-100", text: "text-blue-900", border: "border-blue-300" },
  "شیمی": { bg: "bg-purple-100", text: "text-purple-900", border: "border-purple-300" },
  "ریاضی": { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
  "هندسه": { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
  "گسسته": { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
  "حسابان": { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
  "آمار": { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
  "زمین": { bg: "bg-emerald-100", text: "text-emerald-900", border: "border-emerald-300" },
  "ادبیات": { bg: "bg-amber-100", text: "text-amber-900", border: "border-amber-300" },
  "فارسی": { bg: "bg-amber-100", text: "text-amber-900", border: "border-amber-300" },
  "عربی": { bg: "bg-orange-100", text: "text-orange-900", border: "border-orange-300" },
  "دین": { bg: "bg-cyan-100", text: "text-cyan-900", border: "border-cyan-300" },
  "زبان": { bg: "bg-indigo-100", text: "text-indigo-900", border: "border-indigo-300" },
  "مشاوره": { bg: "bg-gray-200", text: "text-gray-900", border: "border-gray-400" },
  "جبرانی": { bg: "bg-gray-100", text: "text-gray-700", border: "border-gray-300 border-dashed" },
  "آزمون": { bg: "bg-red-100", text: "text-red-900", border: "border-red-300" },
  "default": { bg: "bg-white", text: "text-gray-900", border: "border-gray-200" }
};