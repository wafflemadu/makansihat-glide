// Bahasa Melayu / English for every screen. Wording follows the Figma BM screens and the Floot app.
import { useEffect, useState } from "react";
import { readLocal, writeLocal, LANG_KEY } from "./local";

export type Lang = "ms" | "en";
const EVENT = "makansihat-lang";

export function getLang(): Lang {
  return readLocal<Lang>(LANG_KEY, "ms");
}

export function setLang(l: Lang) {
  writeLocal(LANG_KEY, l);
  try {
    window.dispatchEvent(new CustomEvent(EVENT));
  } catch {
    // no window events: the next page load picks it up
  }
}

/** The current language; every screen re-renders when it changes. BM is the default. */
export function useLang(): Lang {
  const [lang, set] = useState<Lang>(getLang());
  useEffect(() => {
    const on = () => set(getLang());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return lang;
}

const EN = {
  // nav
  navHome: "Home", navAdd: "Add meal", navProgress: "Progress", navProfile: "Profile",
  // welcome / disclaimer
  tagline: "Eat smarter for your blood pressure, blood sugar and cholesterol, with Malaysian food you know.",
  getStarted: "Get started", haveAccount: "I already have an account",
  beforeStart: "Before you start", guideNotDoctor: "MakanSihat is a guide, not a doctor",
  disc1: "Gives general food guidance based on the Malaysian Dietary Guidelines.",
  disc2: "Does not diagnose or treat any health condition.",
  disc3: "Always follow your doctor or dietitian. Do not change your medicine because of this app.",
  disc4: "This prototype only uses test (dummy) data.",
  disc5: "Free to use. Your health data stays private.",
  understand: "I understand",
  // health profile
  yourHealth: "Your health", anyOfThese: "Do you have any of these?",
  tickAll: "Tick all that apply. We use this to check your meals.",
  bp: "High blood pressure", diabetes: "Diabetes", cholesterol: "High cholesterol", none: "None / Not sure",
  changeLater: "You can change this later in Profile.", name: "Name", age: "Age", continue: "Continue",
  savedProfile: "Your profile is saved", saved: "Saved",
  // home
  goodMorning: "Selamat pagi", todaysLimits: "Today's limits", forProfile: "For your profile", forPrefix: "For",
  calories: "Calories", salt: "Salt (sodium)", sugar: "Sugar", fat: "Fat",
  todaysMeals: "Today's meals", seeAll: "See all", noMeals: "No meals logged yet",
  tapAdd: "Tap Add meal to log what you ate today.", addMealBtn: "+ Add meal",
  homeNote: "MakanSihat is a guide, not a doctor. Calories follow the MOH Bank Kalori; sodium, sugar and fat are sample values until reviewed by a dietitian.",
  // add meal
  addMeal: "Add meal", snap: "Snap your meal", searchPh: "Type or say a food", recent: "Recent",
  popular: "Popular Malaysian foods", noMatch: "No foods match", tryAnother: "Try another word.",
  Breakfast: "Breakfast", Lunch: "Lunch", Dinner: "Dinner", Snack: "Snack",
  // portion
  howMuch: "How much did you eat?", nutrition: "Nutrition", weightFor: "Weight for {g} g.",
  sourceNote: "Calories and weight: MOH Bank Kalori. *Salt, sugar and fat are sample values until checked by a dietitian.",
  checkMeal: "Check this meal", guidance: "For guidance only. Not medical advice or diagnosis.",
  noFood: "No food chosen yet.",
  // result
  mealCheck: "Meal check", Good: "Good", "Eat less": "Eat less", Avoid: "Avoid",
  fits: "Fits within your limits for today.", highIn: "High in {n}: {p}% of your daily limit.",
  overDay: "Puts you over your daily {n} limit for today.",
  n_salt: "salt", n_sugar: "sugar", n_satfat: "saturated fat", n_fat: "fat", n_calories: "calories", n_carbs: "carbohydrate",
  tryNext: "Try this next time", seeBetter: "See healthier choices ›", saveMeal: "Save meal", another: "Choose another food",
  t_salt1: "Ask for less sambal or gravy.", t_salt2: "Choose soup or grilled food.", t_salt3: "Drink plain water instead of teh.",
  t_sugar1: "Ask for kurang manis.", t_sugar2: "Choose teh O kosong.", t_sugar3: "Pick fruit instead of kuih.",
  t_fat1: "Choose grilled, not fried.", t_fat2: "Remove the chicken skin.", t_fat3: "Ask for less santan.",
  // progress
  yourProgress: "Your progress", thisWeek: "{n} this week", dailyLimit: "Daily limit: {v}",
  within: "Within", near: "Near", over: "Over", noWeek: "No meals logged in the last 7 days yet.",
  daysWithin: "{a} of {b} days within your {n} limit", most_salt: "Saltiest meal", most_sugar: "Sweetest meal",
  most_fat: "Fattiest meal", most_calories: "Biggest meal", p_salt: "Salt", p_sugar: "Sugar", p_fat: "Fat", p_calories: "Calories",
  // profile
  profile: "Profile", noName: "No name yet", setUp: "Set up your profile", ageN: "Age {a}", conditions: "Conditions",
  noneSet: "None set", saveChanges: "Save changes", setUpBtn: "Set up profile", reminders: "Reminders",
  better: "Healthier choices", about: "About MakanSihat", language: "Language", editProfile: "Edit profile",
  logOut: "Log out", loggedOut: "Logged out",
  // reminders
  remindersSub: "We will remind you to log meals, take medicine and book check-ups.",
  r_breakfast: "Log breakfast", r_lunch: "Log lunch", r_dinner: "Log dinner", r_medicine: "Take medicine", r_checkup: "Health check-up",
  everyDay: "Every day, {t}", every6: "Every 6 months", addReminder: "Add reminder", whatRemind: "What to remind",
  remindPh: "e.g. Take blood pressure medicine", time: "Time", saveReminder: "Save reminder", cancel: "Cancel",
  reminderAdded: "Reminder added",
  // better
  betterTitle: "Better choices", suggestedFor: "Suggested for {c}", suggestedHealthy: "Suggested for a healthy daily diet",
  noSuggest: "No suggestions for this meal yet.", betterNote: "Calories: MOH Bank Kalori. Ratings pending dietitian review.",
  and: " + ",
  // scan
  scanMeal: "Scan meal", placeMeal: "Place your meal inside the box", scanning: "Scanning your meal…", takes: "Takes 1–2 seconds",
  demoPreset: "DEMO: the result is preset. No real photo recognition.", demoWill: "DEMO: will show Nasi lemak as the result.",
  takePhoto: "Take photo", gallery: "Choose from gallery",
  // report
  uploadReport: "Upload report", uploadTitle: "Upload your health check report", uploadSub: "PDF or photo, up to 5 MB",
  demoFile: "DEMO: the file is not read. A sample report is shown.", selectedFile: "Selected file",
  uploadRead: "Upload and read report", anotherFile: "Choose another file", reportSummary: "Report summary",
  demoReadings: "DEMO: these readings are preset sample values.", readings: "Readings found (sample)",
  bpReading: "Blood pressure", sugarReading: "Fasting blood sugar", cholReading: "Total cholesterol",
  high: "High", normal: "Normal", reportSuggest: "Suggestion: Tick High blood pressure and High cholesterol in your health profile.",
  updateProfile: "Update my health profile", done: "Done", uploadReportDemo: "Upload health report (demo)",
};

type Key = keyof typeof EN;

const MS: Record<Key, string> = {
  navHome: "Utama", navAdd: "Tambah", navProgress: "Kemajuan", navProfile: "Profil",
  tagline: "Makan lebih bijak untuk tekanan darah, gula darah dan kolesterol anda, dengan makanan Malaysia yang anda kenali.",
  getStarted: "Mula", haveAccount: "Saya sudah ada akaun",
  beforeStart: "Sebelum anda mula", guideNotDoctor: "MakanSihat ialah panduan, bukan doktor",
  disc1: "Memberi panduan makanan umum berdasarkan Garis Panduan Diet Malaysia.",
  disc2: "Tidak mendiagnosis atau merawat sebarang masalah kesihatan.",
  disc3: "Sentiasa ikut nasihat doktor atau pakar diet anda. Jangan ubah ubat anda kerana aplikasi ini.",
  disc4: "Prototaip ini hanya menggunakan data ujian (dummy).",
  disc5: "Percuma. Data kesihatan anda kekal peribadi.",
  understand: "Saya faham",
  yourHealth: "Kesihatan anda", anyOfThese: "Adakah anda mempunyai masalah ini?",
  tickAll: "Tandakan semua yang berkaitan. Kami gunakan maklumat ini untuk menyemak makanan anda.",
  bp: "Darah tinggi", diabetes: "Kencing manis", cholesterol: "Kolesterol tinggi", none: "Tiada / Tidak pasti",
  changeLater: "Anda boleh menukarnya kemudian di Profil.", name: "Nama", age: "Umur", continue: "Teruskan",
  savedProfile: "Profil anda disimpan", saved: "Disimpan",
  goodMorning: "Selamat pagi", todaysLimits: "Had hari ini", forProfile: "Untuk profil anda", forPrefix: "Untuk",
  calories: "Kalori", salt: "Garam (natrium)", sugar: "Gula", fat: "Lemak",
  todaysMeals: "Makanan hari ini", seeAll: "Lihat semua", noMeals: "Belum ada makanan dicatat",
  tapAdd: "Tekan Tambah makanan untuk mencatat apa yang anda makan hari ini.", addMealBtn: "+ Tambah makanan",
  homeNote: "MakanSihat ialah panduan, bukan doktor. Kalori mengikut Bank Kalori KKM; natrium, gula dan lemak ialah nilai contoh sehingga disemak oleh pakar diet.",
  addMeal: "Tambah makanan", snap: "Ambil gambar makanan", searchPh: "Taip atau sebut makanan", recent: "Terkini",
  popular: "Makanan Malaysia popular", noMatch: "Tiada makanan sepadan", tryAnother: "Cuba perkataan lain.",
  Breakfast: "Sarapan", Lunch: "Tengah hari", Dinner: "Makan malam", Snack: "Snek",
  howMuch: "Berapa banyak anda makan?", nutrition: "Nutrisi", weightFor: "Berat untuk {g} g.",
  sourceNote: "Kalori dan berat: Bank Kalori KKM. *Garam, gula dan lemak ialah nilai contoh sehingga disemak oleh pakar diet.",
  checkMeal: "Semak makanan ini", guidance: "Untuk panduan sahaja. Bukan nasihat atau diagnosis perubatan.",
  noFood: "Belum ada makanan dipilih.",
  mealCheck: "Semakan makanan", Good: "Elok", "Eat less": "Kurangkan", Avoid: "Elakkan",
  fits: "Sesuai dengan had anda untuk hari ini.", highIn: "Tinggi {n}: {p}% daripada had harian anda.",
  overDay: "Melebihi had {n} harian anda untuk hari ini.",
  n_salt: "garam", n_sugar: "gula", n_satfat: "lemak tepu", n_fat: "lemak", n_calories: "kalori", n_carbs: "karbohidrat",
  tryNext: "Cuba ini lain kali", seeBetter: "Lihat pilihan lebih sihat ›", saveMeal: "Simpan makanan", another: "Pilih makanan lain",
  t_salt1: "Minta kurangkan sambal atau kuah.", t_salt2: "Pilih makanan berkuah sup atau bakar.", t_salt3: "Minum air kosong, bukan teh.",
  t_sugar1: "Minta kurang manis.", t_sugar2: "Pilih teh O kosong.", t_sugar3: "Pilih buah, bukan kuih.",
  t_fat1: "Pilih bakar, bukan goreng.", t_fat2: "Buang kulit ayam.", t_fat3: "Minta kurangkan santan.",
  yourProgress: "Kemajuan anda", thisWeek: "{n} minggu ini", dailyLimit: "Had harian: {v}",
  within: "Dalam had", near: "Hampir", over: "Melebihi", noWeek: "Belum ada makanan dicatat dalam 7 hari lepas.",
  daysWithin: "{a} daripada {b} hari dalam had {n} anda", most_salt: "Makanan paling masin", most_sugar: "Makanan paling manis",
  most_fat: "Makanan paling berlemak", most_calories: "Makanan paling tinggi kalori", p_salt: "Garam", p_sugar: "Gula", p_fat: "Lemak", p_calories: "Kalori",
  profile: "Profil", noName: "Belum ada nama", setUp: "Sediakan profil anda", ageN: "Umur {a}", conditions: "Keadaan kesihatan",
  noneSet: "Belum ditetapkan", saveChanges: "Simpan perubahan", setUpBtn: "Sediakan profil", reminders: "Peringatan",
  better: "Pilihan lebih sihat", about: "Tentang MakanSihat", language: "Bahasa", editProfile: "Sunting profil",
  logOut: "Log keluar", loggedOut: "Telah log keluar",
  remindersSub: "Kami akan mengingatkan anda untuk mencatat makanan, makan ubat dan membuat pemeriksaan kesihatan.",
  r_breakfast: "Catat sarapan", r_lunch: "Catat makan tengah hari", r_dinner: "Catat makan malam", r_medicine: "Makan ubat", r_checkup: "Pemeriksaan kesihatan",
  everyDay: "Setiap hari, {t}", every6: "Setiap 6 bulan", addReminder: "Tambah peringatan", whatRemind: "Peringatan untuk",
  remindPh: "cth. Makan ubat darah tinggi", time: "Masa", saveReminder: "Simpan peringatan", cancel: "Batal",
  reminderAdded: "Peringatan ditambah",
  betterTitle: "Pilihan lebih baik", suggestedFor: "Dicadangkan untuk {c}", suggestedHealthy: "Dicadangkan untuk diet harian yang sihat",
  noSuggest: "Belum ada cadangan untuk waktu makan ini.", betterNote: "Kalori: Bank Kalori KKM. Penilaian menunggu semakan pakar diet.",
  and: " + ",
  scanMeal: "Imbas makanan", placeMeal: "Letakkan makanan anda di dalam kotak", scanning: "Mengimbas makanan anda…", takes: "Mengambil masa 1–2 saat",
  demoPreset: "DEMO: keputusan telah ditetapkan. Tiada pengecaman foto sebenar.", demoWill: "DEMO: akan menunjukkan Nasi lemak sebagai keputusan.",
  takePhoto: "Ambil gambar", gallery: "Pilih dari galeri",
  uploadReport: "Muat naik laporan", uploadTitle: "Muat naik laporan pemeriksaan kesihatan anda", uploadSub: "PDF atau foto, sehingga 5 MB",
  demoFile: "DEMO: fail tidak dibaca. Laporan contoh ditunjukkan.", selectedFile: "Fail dipilih",
  uploadRead: "Muat naik dan baca laporan", anotherFile: "Pilih fail lain", reportSummary: "Ringkasan laporan",
  demoReadings: "DEMO: bacaan ini ialah nilai contoh yang ditetapkan.", readings: "Bacaan ditemui (contoh)",
  bpReading: "Tekanan darah", sugarReading: "Gula darah berpuasa", cholReading: "Kolesterol keseluruhan",
  high: "Tinggi", normal: "Normal", reportSuggest: "Cadangan: Tandakan Darah tinggi dan Kolesterol tinggi dalam profil kesihatan anda.",
  updateProfile: "Kemas kini profil kesihatan saya", done: "Selesai", uploadReportDemo: "Muat naik laporan kesihatan (demo)",
};

/** t("key", { n: "salt" }) fills {n} in the current language. */
export function useT() {
  const lang = useLang();
  const dict = lang === "ms" ? MS : EN;
  return (key: Key, vars?: Record<string, string | number>) => {
    let s = (dict[key] ?? EN[key] ?? key) as string;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}

// Portion words in Malay (no plural in BM).
const MS_WORD: Record<string, string> = {
  plate: "pinggan", plates: "pinggan", piece: "keping", pieces: "keping", bowl: "mangkuk", bowls: "mangkuk",
  glass: "gelas", glasses: "gelas", cup: "cawan", cups: "cawan", set: "set", sets: "set", fish: "ekor",
  scoop: "senduk", scoops: "senduk",
};
export function msWord(word: string): string {
  return MS_WORD[word.toLowerCase()] ?? word;
}
