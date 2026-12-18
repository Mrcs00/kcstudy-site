// Havolalar va kurslar shu yerda tahrirlanadi. Bo'sh qolgan havola saytda ko'rinmaydi.
const KC = {
  googlePlay: "",   // masalan: https://play.google.com/store/apps/details?id=...
  telegram: "",
  instagram: "",
  youtube: "",
  email: "mrorifjonov2026@gmail.com",
  available: ["1A", "1B"], // ilovada tayyor kurslar, qolganlari "Tez orada"
  colors: { "1A":"#f59e0b","1B":"#22c55e","2A":"#2563eb","2B":"#0d9488","3A":"#7c3aed","3B":"#ec4899","4A":"#f97316","4B":"#1d4ed8","5A":"#1e40af","5B":"#166534","6A":"#9f1239","6B":"#78350f" },
  levels: [
    { name: "Boshlang'ich daraja", text: "Hangul, asosiy grammatika va kundalik suhbatlar", books: ["1A", "1B", "2A", "2B"] },
    { name: "O'rta daraja", text: "Grammatikani chuqurlashtiring, yangi so'zlarni o'rganing", books: ["3A", "3B", "4A", "4B"] },
    { name: "Yuqori daraja", text: "Murakkab mavzular, erkin suhbat va TOPIK yuqori level", books: ["5A", "5B", "6A", "6B"] }
  ]
};
