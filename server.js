const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 5000;

// تخزين المستخدمين مؤقتاً (مفيش قاعدة بيانات دلوقتي)
let users = [];

// middlewares
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "site2"))); // يخلي site2 متاحة كـ frontend
app.use("/login-assets", express.static(path.join(__dirname, "public"))); // ملفات صفحة تسجيل الدخول

// صفحة تسجيل الدخول
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// صفحة الموقع بعد تسجيل الدخول
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "site2", "home.html"));
});

// 📍 API: إنشاء حساب
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: "البريد مسجل من قبل" });
  }

  users.push({ name, email, password });
  res.json({ message: "تم التسجيل بنجاح ✅" });
});

// 📍 API: تسجيل الدخول
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({ message: "تسجيل الدخول ناجح ✅" });
  } else {
    res.status(401).json({ message: "البريد أو كلمة السر غير صحيحة ❌" });
  }
});

// تشغيل السيرفر
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ السيرفر شغال على: http://localhost:${PORT}`);
});
