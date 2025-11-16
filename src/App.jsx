import React, { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Palette, Search, Eye, BookOpen, Clock, Heart, Sparkles, MapPin, Volume2, VolumeX, RotateCcw, Plus, Minus, Zap, TrendingUp, Award, Target, Bell, Download } from 'lucide-react';

const translations = {
  en: {
    tasbih: "Tasbih Counter",
    names: "99 Names of Allah",
    duas: "Dua Categories",
    prayer: "Prayer Times",
    settings: "Settings",
    morning: "Morning",
    evening: "Evening",
    count: "Count",
    reset: "Reset",
    subhanallah: "SubhanAllah",
    alhamdulillah: "Alhamdulillah",
    allahuakbar: "Allahu Akbar",
    fajr: "Fajr",
    dhuhr: "Dhuhr",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
    tahajjud: "Tahajjud",
    search: "Search",
    description: "Description",
    benefits: "Benefits",
    recite: "Recite",
    times: "times",
    eyeCare: "Eye Care Mode",
    total: "Total",
    today: "Today",
    goal: "Goal",
    sound: "Sound",
    vibration: "Vibration",
    autoReset: "Auto Reset",
    history: "History",
    stats: "Statistics"
  },
  uz: {
    tasbih: "Tasbih Hisoblagich",
    names: "Allohning 99 Ismi",
    duas: "Duo Kategoriyalari",
    prayer: "Namoz Vaqtlari",
    settings: "Sozlamalar",
    morning: "Ertalab",
    evening: "Kechqurun",
    count: "Hisob",
    reset: "Qayta boshlash",
    subhanallah: "SubhanaLloh",
    alhamdulillah: "Alhamdulillah",
    allahuakbar: "Allohu Akbar",
    fajr: "Bomdod",
    dhuhr: "Peshin",
    asr: "Asr",
    maghrib: "Shom",
    isha: "Xufton",
    tahajjud: "Tahajjud",
    search: "Qidirish",
    description: "Tavsif",
    benefits: "Foydalari",
    recite: "O'qish",
    times: "marta",
    eyeCare: "Ko'zni Asrash",
    total: "Jami",
    today: "Bugun",
    goal: "Maqsad",
    sound: "Ovoz",
    vibration: "Tebranish",
    autoReset: "Avto Qayta",
    history: "Tarix",
    stats: "Statistika"
  },
  ru: {
    tasbih: "Счётчик Тасбих",
    names: "99 Имён Аллаха",
    duas: "Категории Дуа",
    prayer: "Время Намаза",
    settings: "Настройки",
    morning: "Утро",
    evening: "Вечер",
    count: "Счёт",
    reset: "Сброс",
    subhanallah: "СубханАллах",
    alhamdulillah: "Альхамдулиллах",
    allahuakbar: "Аллаху Акбар",
    fajr: "Фаджр",
    dhuhr: "Зухр",
    asr: "Аср",
    maghrib: "Магриб",
    isha: "Иша",
    tahajjud: "Тахаджуд",
    search: "Поиск",
    description: "Описание",
    benefits: "Преимущества",
    recite: "Читать",
    times: "раз",
    eyeCare: "Защита Глаз",
    total: "Всего",
    today: "Сегодня",
    goal: "Цель",
    sound: "Звук",
    vibration: "Вибрация",
    autoReset: "Авто Сброс",
    history: "История",
    stats: "Статистика"
  },
  ar: {
    tasbih: "عداد التسبيح",
    names: "أسماء الله الحسنى",
    duas: "فئات الأدعية",
    prayer: "أوقات الصلاة",
    settings: "الإعدادات",
    morning: "الصباح",
    evening: "المساء",
    count: "العدد",
    reset: "إعادة تعيين",
    subhanallah: "سبحان الله",
    alhamdulillah: "الحمد لله",
    allahuakbar: "الله أكبر",
    fajr: "الفجر",
    dhuhr: "الظهر",
    asr: "العصر",
    maghrib: "المغرب",
    isha: "العشاء",
    tahajjud: "التهجد",
    search: "بحث",
    description: "الوصف",
    benefits: "الفوائد",
    recite: "اقرأ",
    times: "مرات",
    eyeCare: "حماية العين",
    total: "المجموع",
    today: "اليوم",
    goal: "الهدف",
    sound: "الصوت",
    vibration: "الاهتزاز",
    autoReset: "إعادة تلقائية",
    history: "التاريخ",
    stats: "الإحصائيات"
  },
  tr: {
    tasbih: "Tesbih Sayacı",
    names: "Allah'ın 99 İsmi",
    duas: "Dua Kategorileri",
    prayer: "Namaz Vakitleri",
    settings: "Ayarlar",
    morning: "Sabah",
    evening: "Akşam",
    count: "Sayı",
    reset: "Sıfırla",
    subhanallah: "Subhanallah",
    alhamdulillah: "Elhamdülillah",
    allahuakbar: "Allahu Ekber",
    fajr: "Sabah",
    dhuhr: "Öğle",
    asr: "İkindi",
    maghrib: "Akşam",
    isha: "Yatsı",
    tahajjud: "Teheccüd",
    search: "Ara",
    description: "Açıklama",
    benefits: "Faydalar",
    recite: "Oku",
    times: "kez",
    eyeCare: "Göz Koruma",
    total: "Toplam",
    today: "Bugün",
    goal: "Hedef",
    sound: "Ses",
    vibration: "Titreşim",
    autoReset: "Otomatik Sıfırlama",
    history: "Geçmiş",
    stats: "İstatistikler"
  }
};

const names99 = [
  { name: "Ar-Rahman", arabic: "الرحمن", meaning: "The Most Merciful", benefit: "Recite 100 times after Fajr for blessings and mercy" },
  { name: "Ar-Rahim", arabic: "الرحيم", meaning: "The Most Compassionate", benefit: "Recite 100 times for children's well-being" },
  { name: "Al-Malik", arabic: "الملك", meaning: "The King", benefit: "Recite 100 times for respect and honor" },
  { name: "Al-Quddus", arabic: "القدوس", meaning: "The Most Holy", benefit: "Recite 100 times for spiritual purification" },
  { name: "As-Salam", arabic: "السلام", meaning: "The Source of Peace", benefit: "Recite 160 times for protection and peace" },
  { name: "Al-Mu'min", arabic: "المؤمن", meaning: "The Guardian of Faith", benefit: "Recite 136 times for safety and security" },
  { name: "Al-Muhaymin", arabic: "المهيمن", meaning: "The Protector", benefit: "Recite 145 times for divine protection" },
  { name: "Al-Aziz", arabic: "العزيز", meaning: "The Almighty", benefit: "Recite 94 times for strength and power" },
  { name: "Al-Jabbar", arabic: "الجبار", meaning: "The Compeller", benefit: "Recite 206 times to overcome difficulties" },
  { name: "Al-Mutakabbir", arabic: "المتكبر", meaning: "The Supreme", benefit: "Recite 662 times for authority and respect" },
  { name: "Al-Khaliq", arabic: "الخالق", meaning: "The Creator", benefit: "Recite 731 times for creativity and children" },
  { name: "Al-Bari", arabic: "البارئ", meaning: "The Evolver", benefit: "Recite 203 times for healing" },
  { name: "Al-Musawwir", arabic: "المصور", meaning: "The Fashioner", benefit: "Recite 336 times for beauty and blessings" },
  { name: "Al-Ghaffar", arabic: "الغفار", meaning: "The Oft-Forgiving", benefit: "Recite 1281 times for forgiveness" },
  { name: "Al-Qahhar", arabic: "القهار", meaning: "The Subduer", benefit: "Recite 306 times to overcome enemies" },
  { name: "Al-Wahhab", arabic: "الوهاب", meaning: "The Bestower", benefit: "Recite 14 times for sustenance and gifts" },
  { name: "Ar-Razzaq", arabic: "الرزاق", meaning: "The Provider", benefit: "Recite 308 times for provision and wealth" },
  { name: "Al-Fattah", arabic: "الفتاح", meaning: "The Opener", benefit: "Recite 489 times to open doors of opportunity" },
  { name: "Al-Alim", arabic: "العليم", meaning: "The All-Knowing", benefit: "Recite 150 times for knowledge" },
  { name: "Al-Qabid", arabic: "القابض", meaning: "The Constrictor", benefit: "Recite 132 times for self-control" },
  { name: "Al-Basit", arabic: "الباسط", meaning: "The Expander", benefit: "Recite 72 times for abundance" },
  { name: "Al-Khafid", arabic: "الخافض", meaning: "The Abaser", benefit: "Recite 1025 times for humility" },
  { name: "Ar-Rafi", arabic: "الرافع", meaning: "The Exalter", benefit: "Recite 351 times for elevation" },
  { name: "Al-Mu'izz", arabic: "المعز", meaning: "The Bestower of Honor", benefit: "Recite 117 times for honor" },
  { name: "Al-Mudhill", arabic: "المذل", meaning: "The Humiliator", benefit: "Recite 770 times against enemies" },
  { name: "As-Sami", arabic: "السميع", meaning: "The All-Hearing", benefit: "Recite 180 times for prayers to be heard" },
  { name: "Al-Basir", arabic: "البصير", meaning: "The All-Seeing", benefit: "Recite 302 times for insight" },
  { name: "Al-Hakam", arabic: "الحكم", meaning: "The Judge", benefit: "Recite 68 times for justice" },
  { name: "Al-Adl", arabic: "العدل", meaning: "The Just", benefit: "Recite 104 times for fairness" },
  { name: "Al-Latif", arabic: "اللطيف", meaning: "The Subtle", benefit: "Recite 129 times for ease in difficulties" },
  { name: "Al-Khabir", arabic: "الخبير", meaning: "The Aware", benefit: "Recite 812 times for awareness" },
  { name: "Al-Halim", arabic: "الحليم", meaning: "The Forbearing", benefit: "Recite 88 times for patience" },
  { name: "Al-Azim", arabic: "العظيم", meaning: "The Magnificent", benefit: "Recite 1020 times for respect" },
  { name: "Al-Ghafur", arabic: "الغفور", meaning: "The Forgiving", benefit: "Recite 1286 times for forgiveness" },
  { name: "Ash-Shakur", arabic: "الشكور", meaning: "The Appreciative", benefit: "Recite 526 times for gratitude" },
  { name: "Al-Ali", arabic: "العلي", meaning: "The Most High", benefit: "Recite 110 times for high status" },
  { name: "Al-Kabir", arabic: "الكبير", meaning: "The Great", benefit: "Recite 232 times for greatness" },
  { name: "Al-Hafiz", arabic: "الحفيظ", meaning: "The Preserver", benefit: "Recite 998 times for protection" },
  { name: "Al-Muqit", arabic: "المقيت", meaning: "The Sustainer", benefit: "Recite 550 times for sustenance" },
  { name: "Al-Hasib", arabic: "الحسيب", meaning: "The Reckoner", benefit: "Recite 80 times for accounting" },
  { name: "Al-Jalil", arabic: "الجليل", meaning: "The Majestic", benefit: "Recite 73 times for majesty" },
  { name: "Al-Karim", arabic: "الكريم", meaning: "The Generous", benefit: "Recite 270 times for generosity" },
  { name: "Ar-Raqib", arabic: "الرقيب", meaning: "The Watchful", benefit: "Recite 312 times for protection" },
  { name: "Al-Mujib", arabic: "المجيب", meaning: "The Responsive", benefit: "Recite 55 times for answered prayers" },
  { name: "Al-Wasi", arabic: "الواسع", meaning: "The All-Embracing", benefit: "Recite 137 times for abundance" },
  { name: "Al-Hakim", arabic: "الحكيم", meaning: "The Wise", benefit: "Recite 78 times for wisdom" },
  { name: "Al-Wadud", arabic: "الودود", meaning: "The Loving", benefit: "Recite 20 times for love and affection" },
  { name: "Al-Majid", arabic: "المجيد", meaning: "The Glorious", benefit: "Recite 57 times for glory" },
  { name: "Al-Ba'ith", arabic: "الباعث", meaning: "The Resurrector", benefit: "Recite 573 times for awakening" },
  { name: "Ash-Shahid", arabic: "الشهيد", meaning: "The Witness", benefit: "Recite 319 times for truthfulness" },
  { name: "Al-Haqq", arabic: "الحق", meaning: "The Truth", benefit: "Recite 108 times for truth" },
  { name: "Al-Wakil", arabic: "الوكيل", meaning: "The Trustee", benefit: "Recite 66 times for trust in Allah" },
  { name: "Al-Qawi", arabic: "القوى", meaning: "The Strong", benefit: "Recite 116 times for strength" },
  { name: "Al-Matin", arabic: "المتين", meaning: "The Firm", benefit: "Recite 500 times for steadfastness" },
  { name: "Al-Wali", arabic: "الولي", meaning: "The Protecting Friend", benefit: "Recite 46 times for friendship" },
  { name: "Al-Hamid", arabic: "الحميد", meaning: "The Praiseworthy", benefit: "Recite 62 times for praise" },
  { name: "Al-Muhsi", arabic: "المحصى", meaning: "The Reckoner", benefit: "Recite 148 times for accounting" },
  { name: "Al-Mubdi", arabic: "المبدئ", meaning: "The Originator", benefit: "Recite 56 times for new beginnings" },
  { name: "Al-Mu'id", arabic: "المعيد", meaning: "The Restorer", benefit: "Recite 124 times for restoration" },
  { name: "Al-Muhyi", arabic: "المحيى", meaning: "The Giver of Life", benefit: "Recite 68 times for life and vitality" },
  { name: "Al-Mumit", arabic: "المميت", meaning: "The Creator of Death", benefit: "Recite 490 times for protection" },
  { name: "Al-Hayy", arabic: "الحي", meaning: "The Ever-Living", benefit: "Recite 18 times for long life" },
  { name: "Al-Qayyum", arabic: "القيوم", meaning: "The Self-Subsisting", benefit: "Recite 156 times for independence" },
  { name: "Al-Wajid", arabic: "الواجد", meaning: "The Finder", benefit: "Recite 14 times for finding lost things" },
  { name: "Al-Majid", arabic: "الماجد", meaning: "The Noble", benefit: "Recite 48 times for nobility" },
  { name: "Al-Wahid", arabic: "الواحد", meaning: "The Unique", benefit: "Recite 19 times for unity" },
  { name: "As-Samad", arabic: "الصمد", meaning: "The Eternal", benefit: "Recite 134 times for needs" },
  { name: "Al-Qadir", arabic: "القادر", meaning: "The Capable", benefit: "Recite 305 times for capability" },
  { name: "Al-Muqtadir", arabic: "المقتدر", meaning: "The Powerful", benefit: "Recite 744 times for power" },
  { name: "Al-Muqaddim", arabic: "المقدم", meaning: "The Expediter", benefit: "Recite 184 times for advancement" },
  { name: "Al-Mu'akhkhir", arabic: "المؤخر", meaning: "The Delayer", benefit: "Recite 846 times for patience" },
  { name: "Al-Awwal", arabic: "الأول", meaning: "The First", benefit: "Recite 37 times for priority" },
  { name: "Al-Akhir", arabic: "الأخر", meaning: "The Last", benefit: "Recite 801 times for endurance" },
  { name: "Az-Zahir", arabic: "الظاهر", meaning: "The Manifest", benefit: "Recite 1106 times for clarity" },
  { name: "Al-Batin", arabic: "الباطن", meaning: "The Hidden", benefit: "Recite 62 times for secrets" },
  { name: "Al-Wali", arabic: "الوالي", meaning: "The Governor", benefit: "Recite 47 times for leadership" },
  { name: "Al-Muta'ali", arabic: "المتعالي", meaning: "The Exalted", benefit: "Recite 541 times for elevation" },
  { name: "Al-Barr", arabic: "البر", meaning: "The Source of Goodness", benefit: "Recite 202 times for goodness" },
  { name: "At-Tawwab", arabic: "التواب", meaning: "The Acceptor of Repentance", benefit: "Recite 409 times for repentance" },
  { name: "Al-Muntaqim", arabic: "المنتقم", meaning: "The Avenger", benefit: "Recite 640 times against oppression" },
  { name: "Al-Afuww", arabic: "العفو", meaning: "The Pardoner", benefit: "Recite 156 times for pardon" },
  { name: "Ar-Ra'uf", arabic: "الرؤوف", meaning: "The Kind", benefit: "Recite 287 times for kindness" },
  { name: "Malik-ul-Mulk", arabic: "مالك الملك", meaning: "Master of the Kingdom", benefit: "Recite 212 times for authority" },
  { name: "Dhul-Jalali-wal-Ikram", arabic: "ذو الجلال والإكرام", meaning: "Lord of Majesty and Generosity", benefit: "Recite 1001 times for honor" },
  { name: "Al-Muqsit", arabic: "المقسط", meaning: "The Equitable", benefit: "Recite 209 times for justice" },
  { name: "Al-Jami", arabic: "الجامع", meaning: "The Gatherer", benefit: "Recite 114 times for unity" },
  { name: "Al-Ghani", arabic: "الغنى", meaning: "The Self-Sufficient", benefit: "Recite 1060 times for wealth" },
  { name: "Al-Mughni", arabic: "المغنى", meaning: "The Enricher", benefit: "Recite 1140 times for richness" },
  { name: "Al-Mani", arabic: "المانع", meaning: "The Preventer", benefit: "Recite 161 times for protection from harm" },
  { name: "Ad-Darr", arabic: "الضار", meaning: "The Distresser", benefit: "Recite 801 times for protection" },
  { name: "An-Nafi", arabic: "النافع", meaning: "The Benefactor", benefit: "Recite 231 times for benefits" },
  { name: "An-Nur", arabic: "النور", meaning: "The Light", benefit: "Recite 256 times for enlightenment" },
  { name: "Al-Hadi", arabic: "الهادى", meaning: "The Guide", benefit: "Recite 20 times for guidance" },
  { name: "Al-Badi", arabic: "البديع", meaning: "The Incomparable", benefit: "Recite 86 times for creativity" },
  { name: "Al-Baqi", arabic: "الباقى", meaning: "The Everlasting", benefit: "Recite 113 times for lasting blessings" },
  { name: "Al-Warith", arabic: "الوارث", meaning: "The Inheritor", benefit: "Recite 707 times for inheritance" },
  { name: "Ar-Rashid", arabic: "الرشيد", meaning: "The Guide", benefit: "Recite 514 times for right guidance" },
  { name: "As-Sabur", arabic: "الصبور", meaning: "The Patient", benefit: "Recite 298 times for patience" }
];

const duaCategories = {
  en: [
    { id: 'study', name: 'Study & Knowledge', icon: '📚', color: 'from-blue-500 to-cyan-500' },
    { id: 'wealth', name: 'Wealth & Prosperity', icon: '💰', color: 'from-yellow-500 to-orange-500' },
    { id: 'health', name: 'Health & Healing', icon: '🏥', color: 'from-green-500 to-emerald-500' },
    { id: 'protection', name: 'Protection', icon: '🛡️', color: 'from-purple-500 to-pink-500' },
    { id: 'marriage', name: 'Marriage & Love', icon: '💑', color: 'from-red-500 to-rose-500' },
    { id: 'children', name: 'Children', icon: '👶', color: 'from-pink-500 to-purple-500' },
    { id: 'forgiveness', name: 'Forgiveness', icon: '🤲', color: 'from-indigo-500 to-blue-500' },
    { id: 'guidance', name: 'Guidance', icon: '🧭', color: 'from-teal-500 to-green-500' },
    { id: 'patience', name: 'Patience', icon: '⏳', color: 'from-gray-500 to-slate-500' },
    { id: 'success', name: 'Success', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'Travel', icon: '✈️', color: 'from-sky-500 to-blue-500' },
    { id: 'stress', name: 'Stress Relief', icon: '😌', color: 'from-violet-500 to-purple-500' },
    { id: 'gratitude', name: 'Gratitude', icon: '🙏', color: 'from-amber-500 to-yellow-500' },
    { id: 'strength', name: 'Strength', icon: '💪', color: 'from-red-500 to-orange-500' },
    { id: 'peace', name: 'Peace', icon: '☮️', color: 'from-emerald-500 to-teal-500' }
  ],
  uz: [
    { id: 'study', name: "Ta'lim va Bilim", icon: '📚', color: 'from-blue-500 to-cyan-500' },
    { id: 'wealth', name: 'Boylik va Farovonlik', icon: '💰', color: 'from-yellow-500 to-orange-500' },
    { id: 'health', name: "Sog'liq va Shifo", icon: '🏥', color: 'from-green-500 to-emerald-500' },
    { id: 'protection', name: 'Himoya', icon: '🛡️', color: 'from-purple-500 to-pink-500' },
    { id: 'marriage', name: 'Nikoh va Muhabbat', icon: '💑', color: 'from-red-500 to-rose-500' },
    { id: 'children', name: 'Bolalar', icon: '👶', color: 'from-pink-500 to-purple-500' },
    { id: 'forgiveness', name: 'Kechirim', icon: '🤲', color: 'from-indigo-500 to-blue-500' },
    { id: 'guidance', name: "Yo'llanma", icon: '🧭', color: 'from-teal-500 to-green-500' },
    { id: 'patience', name: 'Sabr', icon: '⏳', color: 'from-gray-500 to-slate-500' },
    { id: 'success', name: 'Muvaffaqiyat', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'Sayohat', icon: '✈️', color: 'from-sky-500 to-blue-500' },
    { id: 'stress', name: 'Stressdan Xalos', icon: '😌', color: 'from-violet-500 to-purple-500' },
    { id: 'gratitude', name: 'Shukr', icon: '🙏', color: 'from-amber-500 to-yellow-500' },
    { id: 'strength', name: 'Kuch', icon: '💪', color: 'from-red-500 to-orange-500' },
    { id: 'peace', name: 'Tinchlik', icon: '☮️', color: 'from-emerald-500 to-teal-500' }
  ],
  ru: [
    { id: 'study', name: 'Учёба и Знания', icon: '📚', color: 'from-blue-500 to-cyan-500' },
    { id: 'wealth', name: 'Богатство и Процветание', icon: '💰', color: 'from-yellow-500 to-orange-500' },
    { id: 'health', name: 'Здоровье и Исцеление', icon: '🏥', color: 'from-green-500 to-emerald-500' },
    { id: 'protection', name: 'Защита', icon: '🛡️', color: 'from-purple-500 to-pink-500' },
    { id: 'marriage', name: 'Брак и Любовь', icon: '💑', color: 'from-red-500 to-rose-500' },
    { id: 'children', name: 'Дети', icon: '👶', color: 'from-pink-500 to-purple-500' },
    { id: 'forgiveness', name: 'Прощение', icon: '🤲', color: 'from-indigo-500 to-blue-500' },
    { id: 'guidance', name: 'Руководство', icon: '🧭', color: 'from-teal-500 to-green-500' },
    { id: 'patience', name: 'Терпение', icon: '⏳', color: 'from-gray-500 to-slate-500' },
    { id: 'success', name: 'Успех', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'Путешествие', icon: '✈️', color: 'from-sky-500 to-blue-500' },
    { id: 'stress', name: 'Снятие Стресса', icon: '😌', color: 'from-violet-500 to-purple-500' },
    { id: 'gratitude', name: 'Благодарность', icon: '🙏', color: 'from-amber-500 to-yellow-500' },
    { id: 'strength', name: 'Сила', icon: '💪', color: 'from-red-500 to-orange-500' },
    { id: 'peace', name: 'Мир', icon: '☮️', color: 'from-emerald-500 to-teal-500' }
  ],
  ar: [
    { id: 'study', name: 'الدراسة والمعرفة', icon: '📚', color: 'from-blue-500 to-cyan-500' },
    { id: 'wealth', name: 'الثروة والازدهار', icon: '💰', color: 'from-yellow-500 to-orange-500' },
    { id: 'health', name: 'الصحة والشفاء', icon: '🏥', color: 'from-green-500 to-emerald-500' },
    { id: 'protection', name: 'الحماية', icon: '🛡️', color: 'from-purple-500 to-pink-500' },
    { id: 'marriage', name: 'الزواج والحب', icon: '💑', color: 'from-red-500 to-rose-500' },
    { id: 'children', name: 'الأطفال', icon: '👶', color: 'from-pink-500 to-purple-500' },
    { id: 'forgiveness', name: 'المغفرة', icon: '🤲', color: 'from-indigo-500 to-blue-500' },
    { id: 'guidance', name: 'الإرشاد', icon: '🧭', color: 'from-teal-500 to-green-500' },
    { id: 'patience', name: 'الصبر', icon: '⏳', color: 'from-gray-500 to-slate-500' },
    { id: 'success', name: 'النجاح', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'السفر', icon: '✈️', color: 'from-sky-500 to-blue-500' },
    { id: 'stress', name: 'تخفيف التوتر', icon: '😌', color: 'from-violet-500 to-purple-500' },
    { id: 'gratitude', name: 'الامتنان', icon: '🙏', color: 'from-amber-500 to-yellow-500' },
    { id: 'strength', name: 'القوة', icon: '💪', color: 'from-red-500 to-orange-500' },
    { id: 'peace', name: 'السلام', icon: '☮️', color: 'from-emerald-500 to-teal-500' }
  ],
  tr: [
    { id: 'study', name: 'Çalışma ve Bilgi', icon: '📚', color: 'from-blue-500 to-cyan-500' },
    { id: 'wealth', name: 'Zenginlik ve Refah', icon: '💰', color: 'from-yellow-500 to-orange-500' },
    { id: 'health', name: 'Sağlık ve İyileşme', icon: '🏥', color: 'from-green-500 to-emerald-500' },
    { id: 'protection', name: 'Koruma', icon: '🛡️', color: 'from-purple-500 to-pink-500' },
    { id: 'marriage', name: 'Evlilik ve Aşk', icon: '💑', color: 'from-red-500 to-rose-500' },
    { id: 'children', name: 'Çocuklar', icon: '👶', color: 'from-pink-500 to-purple-500' },
    { id: 'forgiveness', name: 'Bağışlanma', icon: '🤲', color: 'from-indigo-500 to-blue-500' },
    { id: 'guidance', name: 'Rehberlik', icon: '🧭', color: 'from-teal-500 to-green-500' },
    { id: 'patience', name: 'Sabır', icon: '⏳', color: 'from-gray-500 to-slate-500' },
    { id: 'success', name: 'Başarı', icon: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'Seyahat', icon: '✈️', color: 'from-sky-500 to-blue-500' },
    { id: 'stress', name: 'Stres Giderme', icon: '😌', color: 'from-violet-500 to-purple-500' },
    { id: 'gratitude', name: 'Şükür', icon: '🙏', color: 'from-amber-500 to-yellow-500' },
    { id: 'strength', name: 'Güç', icon: '💪', color: 'from-red-500 to-orange-500' },
    { id: 'peace', name: 'Barış', icon: '☮️', color: 'from-emerald-500 to-teal-500' }
  ]
};

const categoryContent = {
  study: {
    duas: ["Rabbi zidni ilma (O my Lord, increase me in knowledge)", "Allahumma la sahla illa ma ja'altahu sahlan (O Allah, nothing is easy except what You make easy)"],
    names: ["Al-Alim (The All-Knowing)", "Al-Hakim (The Wise)", "Al-Fattah (The Opener)"],
    ayats: ["Surah Taha 20:114", "Surah Al-Mujadila 58:11"],
    salawat: ["Durood Shareef 100 times before study"]
  },
  wealth: {
    duas: ["Allahumma inni as'aluka min fadlik (O Allah, I ask You from Your bounty)", "Rabbi inni lima anzalta ilayya min khairin faqir"],
    names: ["Ar-Razzaq (The Provider)", "Al-Wahhab (The Bestower)", "Al-Ghani (The Self-Sufficient)"],
    ayats: ["Surah At-Talaq 65:3", "Surah Hud 11:6"],
    salawat: ["Durood Taj for wealth 11 times after Fajr"]
  },
  health: {
    duas: ["Allahumma 'afini fi badani (O Allah, grant me health in my body)", "Bismillahi arqika min kulli shay'in yu'dhika"],
    names: ["Ash-Shafi (The Healer)", "Al-Muhyi (The Giver of Life)", "Al-Qawi (The Strong)"],
    ayats: ["Surah Al-Isra 17:82", "Surah Yunus 10:57"],
    salawat: ["Salawat Shifa 313 times for healing"]
  },
  protection: {
    duas: ["Ayat al-Kursi", "A'udhu bi kalimatillahi at-tammati min sharri ma khalaq", "Bismillahi alladhi la yadurru ma'asmihi shay'un"],
    names: ["Al-Hafiz (The Preserver)", "Al-Mu'min (The Guardian)", "Al-Muhaymin (The Protector)"],
    ayats: ["Surah Al-Baqarah 2:255", "Last two ayats of Surah Al-Baqarah", "Surah Al-Ikhlas, Al-Falaq, An-Nas"],
    salawat: ["Durood Nariyah for protection"]
  }
};

const dailyDuas = {
  morning: [
    { arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ", transliteration: "Asbahna wa asbahal mulku lillah", meaning: "We have entered morning and the kingdom belongs to Allah" },
    { arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا", transliteration: "Allahumma bika asbahna wa bika amsayna", meaning: "O Allah, by You we enter morning and by You we enter evening" },
    { arabic: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ", transliteration: "Asbahna 'ala fitratil Islam", meaning: "We have entered morning upon the natural religion of Islam" }
  ],
  evening: [
    { arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ", transliteration: "Amsayna wa amsal mulku lillah", meaning: "We have entered evening and the kingdom belongs to Allah" },
    { arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ نَحْيَا", transliteration: "Allahumma bika amsayna wa bika nahya", meaning: "O Allah, by You we enter evening and by You we live" }
  ]
};

const motivationalQuotes = [
  "And He found you lost and guided you. (Quran 93:7)",
  "Indeed, with hardship comes ease. (Quran 94:6)",
  "So verily, with hardship, there is relief. (Quran 94:5)",
  "Do not lose hope, nor be sad. (Quran 3:139)",
  "Allah does not burden a soul beyond that it can bear. (Quran 2:286)",
  "And whoever relies upon Allah - then He is sufficient for him. (Quran 65:3)"
];

export default function MuslimApp() {
  const [activeTab, setActiveTab] = useState('tasbih');
  const [theme, setTheme] = useState('dark');
  const [darkLevel, setDarkLevel] = useState(2);
  const [language, setLanguage] = useState('en');
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [tasbihType, setTasbihType] = useState('subhanallah');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedName, setSelectedName] = useState(null);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [location, setLocation] = useState({ city: 'Tashkent', country: 'UZ', lat: 41.2995, lon: 69.2401 });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [locationDetails, setLocationDetails] = useState(null);
  const [eyeCare, setEyeCare] = useState(false);
  const [dailyQuote, setDailyQuote] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [autoReset, setAutoReset] = useState(true);
  const [fontSize, setFontSize] = useState(16);
  const [notification, setNotification] = useState(true);

  const t = translations[language];

  useEffect(() => {
    setDailyQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    fetchPrayerTimes();
    getUserLocation();
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const getUserLocation = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          
          try {
            const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
            const data = await response.json();
            
            setLocation({
              city: data.city || data.locality || 'Unknown',
              country: data.countryCode || 'UZ',
              lat: lat,
              lon: lon
            });
            
            setLocationDetails({
              city: data.city || data.locality,
              region: data.principalSubdivision,
              country: data.countryName,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
            });
            
            fetchPrayerTimesWithCoords(lat, lon);
          } catch (error) {
            console.error('Error fetching location details:', error);
            fetchPrayerTimes();
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          fetchPrayerTimes();
        }
      );
    } else {
      fetchPrayerTimes();
    }
  };

  const fetchPrayerTimesWithCoords = async (lat, lon) => {
    try {
      const date = new Date();
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();
      
      const response = await fetch(
        `https://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${lat}&longitude=${lon}&method=2`
      );
      const data = await response.json();
      
      if (data.code === 200 && data.data) {
        const timings = data.data.timings;
        
        const midnightParts = timings.Midnight.split(':');
        const fajrParts = timings.Fajr.split(':');
        const midnight = new Date();
        midnight.setHours(parseInt(midnightParts[0]), parseInt(midnightParts[1]), 0);
        const fajr = new Date();
        fajr.setHours(parseInt(fajrParts[0]), parseInt(fajrParts[1]), 0);
        
        if (fajr < midnight) {
          fajr.setDate(fajr.getDate() + 1);
        }
        
        const tahajjudTime = new Date((midnight.getTime() + fajr.getTime()) / 2);
        
        setPrayerTimes({
          Fajr: timings.Fajr,
          Dhuhr: timings.Dhuhr,
          Asr: timings.Asr,
          Maghrib: timings.Maghrib,
          Isha: timings.Isha,
          Tahajjud: `${String(tahajjudTime.getHours()).padStart(2, '0')}:${String(tahajjudTime.getMinutes()).padStart(2, '0')}`
        });
      }
    } catch (error) {
      console.error('Error fetching prayer times:', error);
    }
  };

  const fetchPrayerTimes = async () => {
    try {
      const date = new Date();
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();
      
      const response = await fetch(
        `https://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${location.lat}&longitude=${location.lon}&method=2`
      );
      const data = await response.json();
      
      if (data.code === 200 && data.data) {
        const timings = data.data.timings;
        
        const midnightParts = timings.Midnight.split(':');
        const fajrParts = timings.Fajr.split(':');
        const midnight = new Date();
        midnight.setHours(parseInt(midnightParts[0]), parseInt(midnightParts[1]), 0);
        const fajr = new Date();
        fajr.setHours(parseInt(fajrParts[0]), parseInt(fajrParts[1]), 0);
        
        if (fajr < midnight) {
          fajr.setDate(fajr.getDate() + 1);
        }
        
        const tahajjudTime = new Date((midnight.getTime() + fajr.getTime()) / 2);
        
        setPrayerTimes({
          Fajr: timings.Fajr,
          Dhuhr: timings.Dhuhr,
          Asr: timings.Asr,
          Maghrib: timings.Maghrib,
          Isha: timings.Isha,
          Tahajjud: `${String(tahajjudTime.getHours()).padStart(2, '0')}:${String(tahajjudTime.getMinutes()).padStart(2, '0')}`
        });
      }
    } catch (error) {
      console.error('Error fetching prayer times:', error);
      setPrayerTimes({
        Fajr: '05:30',
        Dhuhr: '12:30',
        Asr: '15:45',
        Maghrib: '18:15',
        Isha: '19:45',
        Tahajjud: '03:30'
      });
    }
  };

  const incrementCount = () => {
    const newCount = count + 1;
    setCount(newCount);
    setTotalCount(totalCount + 1);
    setTodayCount(todayCount + 1);
    
    if (vibrationEnabled && 'vibrate' in navigator) {
      navigator.vibrate(30);
    }
    
    if (soundEnabled) {
      const beep = new AudioContext();
      const oscillator = beep.createOscillator();
      const gainNode = beep.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(beep.destination);
      oscillator.frequency.value = 800;
      gainNode.gain.setValueAtTime(0.3, beep.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, beep.currentTime + 0.1);
      oscillator.start(beep.currentTime);
      oscillator.stop(beep.currentTime + 0.1);
    }
    
    if (autoReset && newCount >= target) {
      setTimeout(() => {
        setCount(0);
        if (notification) {
          alert(`${target} ${t.times} completed! MashaAllah!`);
        }
      }, 500);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  const getThemeColors = () => {
    if (eyeCare) {
      return {
        bg: 'bg-[#FDF6E3]',
        text: 'text-[#5C4A2C]',
        card: 'bg-[#F5EBDC]',
        border: 'border-[#E8D5B7]',
        accent: 'bg-[#C19A6B]',
        accentHover: 'hover:bg-[#A67C52]',
        textSecondary: 'text-[#8B7355]'
      };
    }
    
    if (theme === 'light') {
      return {
        bg: 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50',
        text: 'text-gray-900',
        card: 'bg-white/80',
        border: 'border-gray-200',
        accent: 'bg-gradient-to-r from-emerald-500 to-teal-500',
        accentHover: 'hover:from-emerald-600 hover:to-teal-600',
        textSecondary: 'text-gray-600'
      };
    }
    
    const darkLevels = {
      1: 'bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900',
      2: 'bg-gradient-to-br from-gray-900 via-slate-900 to-black',
      3: 'bg-black'
    };
    
    return {
      bg: darkLevels[darkLevel] || darkLevels[2],
      text: 'text-gray-100',
      card: darkLevel === 3 ? 'bg-gray-950/50' : 'bg-slate-800/50',
      border: 'border-slate-700',
      accent: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      accentHover: 'hover:from-emerald-600 hover:to-teal-600',
      textSecondary: 'text-gray-400'
    };
  };

  const colors = getThemeColors();

  const filteredNames = names99.filter(name =>
    name.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    name.arabic.includes(searchTerm) ||
    name.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderTasbih = () => (
    <div className="space-y-6">
      <div className={`${colors.card} backdrop-blur-xl rounded-3xl p-8 ${colors.border} border-2 shadow-2xl`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-3xl font-bold ${colors.text}`}>{t.tasbih}</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-3 rounded-xl ${soundEnabled ? colors.accent : colors.card} text-white transition-all`}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setVibrationEnabled(!vibrationEnabled)}
              className={`p-3 rounded-xl ${vibrationEnabled ? colors.accent : colors.card} transition-all`}
            >
              <Zap className={`w-5 h-5 ${vibrationEnabled ? 'text-white' : colors.text}`} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { type: 'subhanallah', label: t.subhanallah },
            { type: 'alhamdulillah', label: t.alhamdulillah },
            { type: 'allahuakbar', label: t.allahuakbar }
          ].map((item) => (
            <button
              key={item.type}
              onClick={() => setTasbihType(item.type)}
              className={`px-4 py-3 rounded-xl font-semibold transition-all ${
                tasbihType === item.type
                  ? `${colors.accent} text-white shadow-lg scale-105`
                  : `${colors.card} ${colors.text} ${colors.border} border`
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        
        <div className="relative w-72 h-72 mx-auto mb-8">
          <svg className="transform -rotate-90 w-full h-full">
            <circle
              cx="144"
              cy="144"
              r="130"
              stroke="currentColor"
              strokeWidth="16"
              fill="none"
              className={`${colors.border} opacity-30`}
            />
            <circle
              cx="144"
              cy="144"
              r="130"
              stroke="url(#gradient)"
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 130}`}
              strokeDashoffset={`${2 * Math.PI * 130 * (1 - count / target)}`}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-7xl font-bold ${colors.text} mb-2`}>{count}</div>
            <div className={`text-lg ${colors.textSecondary} font-medium`}>/ {target}</div>
            <div className={`text-sm ${colors.textSecondary} mt-2`}>
              {Math.round((count / target) * 100)}%
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={() => setTarget(Math.max(11, target - 11))}
            className={`p-4 rounded-2xl ${colors.card} ${colors.border} border-2 ${colors.accentHover} transition-all shadow-lg active:scale-95`}
          >
            <Minus className={`w-6 h-6 ${colors.text}`} />
          </button>
          <button
            onClick={incrementCount}
            disabled={count >= target && !autoReset}
            className={`px-20 py-8 rounded-3xl ${colors.accent} ${colors.accentHover} text-white text-2xl font-bold transition-all transform active:scale-95 shadow-2xl disabled:opacity-50`}
          >
            {t.count}
          </button>
          <button
            onClick={() => setTarget(target + 11)}
            className={`p-4 rounded-2xl ${colors.card} ${colors.border} border-2 ${colors.accentHover} transition-all shadow-lg active:scale-95`}
          >
            <Plus className={`w-6 h-6 ${colors.text}`} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 text-center`}>
            <TrendingUp className={`w-6 h-6 mx-auto mb-2 ${colors.text} opacity-70`} />
            <div className={`text-2xl font-bold ${colors.text}`}>{totalCount}</div>
            <div className={`text-sm ${colors.textSecondary}`}>{t.total}</div>
          </div>
          <div className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 text-center`}>
            <Award className={`w-6 h-6 mx-auto mb-2 ${colors.text} opacity-70`} />
            <div className={`text-2xl font-bold ${colors.text}`}>{todayCount}</div>
            <div className={`text-sm ${colors.textSecondary}`}>{t.today}</div>
          </div>
          <div className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 text-center`}>
            <Target className={`w-6 h-6 mx-auto mb-2 ${colors.text} opacity-70`} />
            <div className={`text-2xl font-bold ${colors.text}`}>{target}</div>
            <div className={`text-sm ${colors.textSecondary}`}>{t.goal}</div>
          </div>
        </div>

        <button
          onClick={resetCount}
          className={`flex items-center justify-center gap-2 mx-auto px-8 py-4 rounded-2xl ${colors.card} ${colors.text} ${colors.border} border-2 ${colors.accentHover} transition-all shadow-lg font-semibold`}
        >
          <RotateCcw className="w-5 h-5" />
          {t.reset}
        </button>
      </div>

      <div className={`${colors.accent} text-white rounded-2xl p-6 shadow-xl`}>
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-6 h-6" />
          <h3 className="text-xl font-bold">Daily Inspiration</h3>
        </div>
        <p className="text-lg leading-relaxed italic">{dailyQuote}</p>
      </div>
    </div>
  );

  const renderNames = () => (
    <div className="space-y-6">
      <div className={`${colors.card} backdrop-blur-xl rounded-2xl p-6 ${colors.border} border-2 shadow-xl`}>
        <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{t.names}</h2>
        
        <div className="relative mb-6">
          <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${colors.textSecondary}`} />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-12 pr-4 py-4 rounded-xl ${colors.card} ${colors.text} ${colors.border} border-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
          {filteredNames.map((name, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedName(name)}
              className={`${colors.card} ${colors.border} border-2 rounded-2xl p-5 cursor-pointer transition-all hover:scale-105 hover:shadow-xl ${colors.accentHover}`}
            >
              <div className={`text-3xl font-bold mb-3 ${colors.text} text-right`}>{name.arabic}</div>
              <div className={`text-xl font-semibold mb-2 ${colors.text}`}>{name.name}</div>
              <div className={`text-sm ${colors.textSecondary}`}>{name.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      {selectedName && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50" onClick={() => setSelectedName(null)}>
          <div className={`${colors.card} rounded-3xl p-8 max-w-lg w-full shadow-2xl`} onClick={(e) => e.stopPropagation()}>
            <div className={`text-5xl font-bold mb-4 text-center ${colors.text}`}>{selectedName.arabic}</div>
            <div className={`text-3xl font-semibold mb-3 text-center ${colors.text}`}>{selectedName.name}</div>
            <div className={`text-xl mb-6 text-center ${colors.textSecondary}`}>{selectedName.meaning}</div>
            <div className={`${colors.accent} text-white rounded-2xl p-6 mb-6 shadow-lg`}>
              <div className="font-bold text-lg mb-3">{t.benefits}:</div>
              <div className="leading-relaxed">{selectedName.benefit}</div>
            </div>
            <button
              onClick={() => setSelectedName(null)}
              className={`w-full py-4 rounded-2xl ${colors.accent} ${colors.accentHover} text-white font-bold text-lg shadow-lg`}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderDuas = () => (
    <div className="space-y-6">
      {/* <div className={`${colors.card} backdrop-blur-xl rounded-2xl p-6 ${colors.border} border-2 shadow-xl`}>
        <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{t.duas}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {duaCategories[language].map((cat) => (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`bg-gradient-to-br ${cat.color} rounded-2xl p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl text-white`}
            >
              <div className="text-5xl mb-4">{cat.icon}</div>
              <div className="font-bold text-xl">{cat.name}</div>
            </div>
          ))}
        </div>
      </div> */}

      <div className={`${colors.card} backdrop-blur-xl rounded-2xl p-6 ${colors.border} border-2 shadow-xl`}>
        <h3 className={`text-2xl font-bold mb-4 ${colors.text} flex items-center gap-3`}>
          <Sun className="w-7 h-7" />
          {t.morning}
        </h3>
        <div className="space-y-4">
          {dailyDuas.morning.map((dua, idx) => (
            <div key={idx} className={`${colors.card} rounded-xl p-5 ${colors.border} border-2`}>
              <div className={`text-2xl mb-3 text-right ${colors.text} font-bold`}>{dua.arabic}</div>
              <div className={`text-base mb-2 ${colors.text}`}>{dua.transliteration}</div>
              <div className={`text-sm ${colors.textSecondary}`}>{dua.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${colors.card} backdrop-blur-xl rounded-2xl p-6 ${colors.border} border-2 shadow-xl`}>
        <h3 className={`text-2xl font-bold mb-4 ${colors.text} flex items-center gap-3`}>
          <Moon className="w-7 h-7" />
          {t.evening}
        </h3>
        <div className="space-y-4">
          {dailyDuas.evening.map((dua, idx) => (
            <div key={idx} className={`${colors.card} rounded-xl p-5 ${colors.border} border-2`}>
              <div className={`text-2xl mb-3 text-right ${colors.text} font-bold`}>{dua.arabic}</div>
              <div className={`text-base mb-2 ${colors.text}`}>{dua.transliteration}</div>
              <div className={`text-sm ${colors.textSecondary}`}>{dua.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      {selectedCategory && categoryContent[selectedCategory] && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto" onClick={() => setSelectedCategory(null)}>
          <div className={`${colors.card} rounded-3xl p-8 max-w-3xl w-full my-8 shadow-2xl`} onClick={(e) => e.stopPropagation()}>
            <h3 className={`text-3xl font-bold mb-6 ${colors.text}`}>
              {duaCategories[language].find(c => c.id === selectedCategory)?.name}
            </h3>
            
            <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
              <div>
                <h4 className={`text-xl font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <BookOpen className="w-6 h-6" />
                  Duas
                </h4>
                <div className="space-y-3">
                  {categoryContent[selectedCategory].duas.map((dua, idx) => (
                    <div key={idx} className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 ${colors.text}`}>
                      {dua}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className={`text-xl font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <Sparkles className="w-6 h-6" />
                  Allah's Names
                </h4>
                <div className="space-y-3">
                  {categoryContent[selectedCategory].names.map((name, idx) => (
                    <div key={idx} className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 ${colors.text}`}>
                      {name}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className={`text-xl font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <BookOpen className="w-6 h-6" />
                  Quran Ayats
                </h4>
                <div className="space-y-3">
                  {categoryContent[selectedCategory].ayats.map((ayat, idx) => (
                    <div key={idx} className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 ${colors.text}`}>
                      {ayat}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className={`text-xl font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <Heart className="w-6 h-6" />
                  Salawat
                </h4>
                <div className="space-y-3">
                  {categoryContent[selectedCategory].salawat.map((salawat, idx) => (
                    <div key={idx} className={`${colors.card} ${colors.border} border-2 rounded-xl p-4 ${colors.text}`}>
                      {salawat}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory(null)}
              className={`w-full mt-6 py-4 rounded-2xl ${colors.accent} ${colors.accentHover} text-white font-bold text-lg shadow-lg`}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderPrayer = () => {
    const formatDate = () => {
      const days = {
        en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        uz: ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'],
        ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
        ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
        tr: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']
      };
      
      const months = {
        en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        uz: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
        ru: ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'],
        ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
        tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
      };
      
      const day = days[language][currentTime.getDay()];
      const date = currentTime.getDate();
      const month = months[language][currentTime.getMonth()];
      const year = currentTime.getFullYear();
      
      return `${day}, ${date} ${month} ${year}`;
    };
    
    const formatTime = () => {
      return currentTime.toLocaleTimeString(language === 'ar' ? 'ar-SA' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    };
    
    return (
      <div className="space-y-6">
        <div className={`${colors.card} backdrop-blur-xl rounded-3xl p-8 ${colors.border} border-2 shadow-xl`}>
          <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{t.prayer}</h2>
          
          <div className={`${colors.accent} text-white rounded-2xl p-6 mb-6 shadow-lg`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8" />
                <div>
                  <div className="text-4xl font-bold">{formatTime()}</div>
                  <div className="text-lg opacity-90 mt-1">{formatDate()}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`${colors.card} ${colors.border} border-2 rounded-2xl p-5 mb-6`}>
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <div className={`font-bold text-xl ${colors.text} mb-1`}>
                  {locationDetails?.city || location.city}
                </div>
                {locationDetails && (
                  <>
                    <div className={`text-base ${colors.textSecondary} mb-1`}>
                      {locationDetails.region}, {locationDetails.country}
                    </div>
                    <div className={`text-sm ${colors.textSecondary}`}>
                      📍 {location.lat.toFixed(4)}°, {location.lon.toFixed(4)}°
                    </div>
                    <div className={`text-sm ${colors.textSecondary}`}>
                      🌍 {locationDetails.timezone}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {prayerTimes ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: t.fajr, time: prayerTimes.Fajr, icon: '🌅' },
                { name: t.dhuhr, time: prayerTimes.Dhuhr, icon: '☀️' },
                { name: t.asr, time: prayerTimes.Asr, icon: '🌤️' },
                { name: t.maghrib, time: prayerTimes.Maghrib, icon: '🌆' },
                { name: t.isha, time: prayerTimes.Isha, icon: '🌙' },
                { name: t.tahajjud, time: prayerTimes.Tahajjud, icon: '⭐' }
              ].map((prayer, idx) => (
                <div key={idx} className={`${colors.card} ${colors.border} border-2 rounded-2xl p-5 text-center hover:scale-105 transition-all shadow-lg`}>
                  <div className="text-4xl mb-3">{prayer.icon}</div>
                  <div className={`font-bold text-lg mb-2 ${colors.text}`}>{prayer.name}</div>
                  <div className={`text-3xl font-bold ${colors.text}`}>{prayer.time}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className={`text-center py-12 ${colors.text}`}>
              <Clock className="w-16 h-16 mx-auto mb-4 animate-spin opacity-50" />
              <div className="text-xl">Loading prayer times...</div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="space-y-6">
      <div className={`${colors.card} backdrop-blur-xl rounded-2xl p-6 ${colors.border} border-2 shadow-xl space-y-6`}>
        <h2 className={`text-3xl font-bold mb-6 ${colors.text}`}>{t.settings}</h2>
        
        <div>
          <label className={`block mb-3 font-bold text-lg ${colors.text}`}>Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className={`w-full p-4 rounded-xl ${colors.card} ${colors.text} ${colors.border} border-2 text-lg font-medium`}
          >
            <option value="en">English</option>
            <option value="uz">O'zbek (Latin)</option>
            <option value="ru">Русский</option>
            <option value="ar">العربية</option>
            <option value="tr">Türkçe</option>
          </select>
        </div>

        <div>
          <label className={`block mb-3 font-bold text-lg ${colors.text}`}>Theme Mode</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => { setTheme('light'); setEyeCare(false); }}
              className={`p-6 rounded-2xl ${theme === 'light' && !eyeCare ? 'ring-4 ring-emerald-500' : ''} bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-gray-300 transition-all hover:scale-105`}
            >
              <Sun className="w-8 h-8 mx-auto mb-3 text-gray-900" />
              <div className="text-lg font-bold text-gray-900">Light</div>
            </button>
            <button
              onClick={() => { setTheme('dark'); setEyeCare(false); }}
              className={`p-6 rounded-2xl ${theme === 'dark' && !eyeCare ? 'ring-4 ring-emerald-500' : ''} bg-gradient-to-br from-gray-900 to-black text-white border-2 border-gray-700 transition-all hover:scale-105`}
            >
              <Moon className="w-8 h-8 mx-auto mb-3" />
              <div className="text-lg font-bold">Dark</div>
            </button>
          </div>
        </div>

        {theme === 'dark' && !eyeCare && (
          <div>
            <label className={`block mb-3 font-bold text-lg ${colors.text}`}>Darkness Level</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="3"
                value={darkLevel}
                onChange={(e) => setDarkLevel(parseInt(e.target.value))}
                className="flex-1 h-3 rounded-lg appearance-none bg-gray-700"
                style={{
                  background: `linear-gradient(to right, #10b981 0%, #10b981 ${((darkLevel - 1) / 2) * 100}%, #374151 ${((darkLevel - 1) / 2) * 100}%, #374151 100%)`
                }}
              />
              <div className={`text-lg font-bold ${colors.text} min-w-[80px]`}>Level {darkLevel}</div>
            </div>
          </div>
        )}

        <div>
          <button
            onClick={() => setEyeCare(!eyeCare)}
            className={`w-full flex items-center justify-between p-5 rounded-2xl ${eyeCare ? 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-900 ring-4 ring-amber-400' : `${colors.card} ${colors.text} ${colors.border} border-2`} transition-all hover:scale-105`}
          >
            <div className="flex items-center gap-3">
              <Eye className="w-7 h-7" />
              <div>
                <div className="font-bold text-lg text-left">{t.eyeCare}</div>
                <div className="text-sm opacity-70">Soft colors for your eyes</div>
              </div>
            </div>
            <div className={`w-16 h-8 rounded-full ${eyeCare ? 'bg-amber-600' : 'bg-gray-400'} relative transition-all`}>
              <div className={`w-7 h-7 rounded-full bg-white absolute top-0.5 transition-all shadow-lg ${eyeCare ? 'right-0.5' : 'left-0.5'}`}></div>
            </div>
          </button>
        </div>

        <div>
          <label className={`block mb-3 font-bold text-lg ${colors.text}`}>Font Size</label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="14"
              max="20"
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value))}
              className="flex-1 h-3 rounded-lg"
            />
            <div className={`text-lg font-bold ${colors.text} min-w-[60px]`}>{fontSize}px</div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setAutoReset(!autoReset)}
            className={`w-full flex items-center justify-between p-5 rounded-2xl ${colors.card} ${colors.text} ${colors.border} border-2 transition-all hover:scale-105`}
          >
            <div className="flex items-center gap-3">
              <RotateCcw className="w-6 h-6" />
              <span className="font-bold text-lg">{t.autoReset}</span>
            </div>
            <div className={`w-14 h-7 rounded-full ${autoReset ? 'bg-emerald-500' : 'bg-gray-400'} relative transition-all`}>
              <div className={`w-6 h-6 rounded-full bg-white absolute top-0.5 transition-all ${autoReset ? 'right-0.5' : 'left-0.5'}`}></div>
            </div>
          </button>

          <button
            onClick={() => setNotification(!notification)}
            className={`w-full flex items-center justify-between p-5 rounded-2xl ${colors.card} ${colors.text} ${colors.border} border-2 transition-all hover:scale-105`}
          >
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6" />
              <span className="font-bold text-lg">Notifications</span>
            </div>
            <div className={`w-14 h-7 rounded-full ${notification ? 'bg-emerald-500' : 'bg-gray-400'} relative transition-all`}>
              <div className={`w-6 h-6 rounded-full bg-white absolute top-0.5 transition-all ${notification ? 'right-0.5' : 'left-0.5'}`}></div>
            </div>
          </button>
        </div>

        <div className={`${colors.accent} text-white rounded-2xl p-6`}>
          <h3 className="font-bold text-xl mb-3">About Muslim Life</h3>
          <p className="leading-relaxed mb-4">A comprehensive Islamic companion app designed to help you maintain your daily spiritual practices with ease and beauty.</p>
          <div className="text-sm opacity-90">Version 1.0.0 • Made with ❤️</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${colors.bg} transition-all duration-300`} style={{ fontSize: `${fontSize}px` }}>
      <div className="max-w-7xl mx-auto p-4 pb-32">
        <header className={`${colors.card} backdrop-blur-xl rounded-3xl p-5 mb-6 flex items-center justify-between sticky top-4 z-40 ${colors.border} border-2 shadow-xl`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl ${colors.accent} flex items-center justify-center shadow-lg`}>
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className={`text-3xl font-bold ${colors.text}`}>Muslim Life</h1>
          </div>
        </header>

        <main>
          {activeTab === 'tasbih' && renderTasbih()}
          {activeTab === 'names' && renderNames()}
          {activeTab === 'duas' && renderDuas()}
          {activeTab === 'prayer' && renderPrayer()}
          {activeTab === 'settings' && renderSettings()}
        </main>
      </div>

      <nav className={`fixed bottom-0 left-0 right-0 ${colors.card} backdrop-blur-xl ${colors.border} border-t-2 shadow-2xl`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-around items-center">
            {[
              { id: 'tasbih', icon: Heart, label: t.tasbih },
              { id: 'names', icon: Sparkles, label: t.names },
              { id: 'duas', icon: BookOpen, label: t.duas },
              { id: 'prayer', icon: Clock, label: t.prayer },
              { id: 'settings', icon: Palette, label: t.settings }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${
                  activeTab === item.id
                    ? `${colors.accent} text-white scale-110 shadow-lg`
                    : `${colors.text}`
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs font-semibold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}