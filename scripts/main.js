// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      })
    }
  })
})

// ===== LANGUAGE SWITCHING FUNCTIONALITY =====
// Language data with translations
const languageData = {
  uz: {
    pageTitle: "Logipro Academy - Professional logistika kursi",
    metaDescription: "Logipro Academy - 10 yillik tajribaga asoslangan professional logistika kursi. Nazariyadan holi, faqat real keyslar va natijaga yo'naltirilgan amaliyot.",
    home: "Bosh sahifa",
    author: "Muallif",
    program: "Kurs dasturi",
    pricing: "Narxlar",
    heroTitle: "Logistikada professional darajaga chiqing",
    heroSubtitle: "10 yillik tajribaga asoslangan mualliflik kursi. Nazariyadan holi, faqat real keyslar va natijaga yo'naltirilgan amaliyot.",
    ctaButton: "Kursga yozilish",
    feature1Title: "10 Yillik Tajriba",
    feature1Desc: "Haqiqiy logistika sohasida o'z tajribangizni orttiring",
    feature2Title: "Praktik Amaliyot",
    feature2Desc: "Real keyslar va actual loyihalar orqali o'rganing",
    programTitle: "Kurs Dasturi : 4 Haftada Professional Bo'ling",
    programSubtitle: "Har bir modul real-proyectlarni muammolarni hal qilish uchun mo'ljallangan",
    module1Title: "Logistika Poydevori",
    module2Title: "Kimlarga To'gri keladi",
    module3Title: "Seminarda Nimalarni Bilib Olasiz?",
    pricingTitle: "Barcha Kerakli Bilimlar — Bir Joyda",
    pricingSubtitle: "Kursimiz sizga nazariyani emas, balki real logistik zanjirlarni qurish va boshqarish uchun zarur bo'lgan amaliy ko'nikmalarni beradi.",
    pricingHeader: "Kurs Tarkibi",
    pricingBadge: "To'liq paket",
    pricingBtn: "Hoziroq Yozilish",
    authorTitle: "Kurs Muallifi Bilan Tanishing",
    authorName: "Salom, men Musayeva Nafisa Maratovna",
    authorDesc: "Mening maqsadim — sizga shunchaki ma'lumot berish emas, balki sizdan xalqaro bozorda raqobat qila oladigan, mustaqil qaror qabul qiladigan logistika mutaxassisini tayyorlashdir. Mening professional yo'lim — buning isboti.",
    regTitle: "Kursga Yozilish",
    regSubtitle: "Quyidagi formani to'ldiring, biz tez orada siz bilan bog'lanamiz",
    mapTitle: "Bizning manzil",
    fullNameLabel: "Ism Sharif *",
    fullNamePlaceholder: "Ismingizni kiriting",
    phoneLabel: "Telefon raqam *",
    phonePlaceholder: "+998 XX XXX XX XX",
    telegramLabel: "Telegram",
    telegramPlaceholder: "@username",
    experienceLabel: "Tajriba darajasi",
    experienceOption1: "Tanlang...",
    experienceOption2: "Boshlanuvchi",
    experienceOption3: "O'rta darajali",
    experienceOption4: "Puxta",
    messageLabel: "Qo'shimcha izoh",
    messagePlaceholder: "Savollar yoki izohlaringiz...",
    submitButton: "Yuborish",
    formNote: "Biz 24 soat ichida javob beramiz",
    footerText1: "2025 Logipro Academy. Barcha huquqlar himoyalangan.",
    footerText2: "Muallif: Musayeva Nafisa Maratovna",
    alertNamePhone: "❌ Iltimos, Ism va telefon raqamni to'ldiring!",
    alertPhoneFormat: "❌ Telefon raqam xato formatda. Masalan: 998901234567",
    telegramMessageTitle: "📚 YANGI TALABA YOZILDI - LOGIPRO ACADEMY",
    telegramFullName: "👤 Ism Sharif:",
    telegramPhone: "📱 Telefon:",
    telegramUsername: "@ Telegram:",
    telegramExperience: "📊 Tajriba Darajasi:",
    telegramMessage: "💬 Qo'shimcha izoh:",
    telegramTime: "🕐 Ariza vaqti:",
    alertSuccess: "✅ Ariza muvaffaqiyatli Telegram'ga yuborildi!\n\nTez orada siz bilan bog'lanishni kuting.",
    alertError: "⚠️ Ariza yuborishda xatolik yuz berdi! Iltimos, Bot sozlamalarini (Token/Chat ID) tekshiring yoki keyinroq urinib ko'ring.\n\n Batafsil xato:",
    submitLoading: "⏳ Yuborilmoqda...",
    submitSuccess: "✓ Yuborildi!"
  },
  ru: {
    pageTitle: "Logipro Academy - Профессиональный курс логистики",
    metaDescription: "Logipro Academy - авторский курс логистики на основе 10-летнего опыта. Без теории, только реальные кейсы и практика, ориентированная на результат.",
    home: "Главная",
    author: "Автор",
    program: "Программа курса",
    pricing: "Цены",
    heroTitle: "Станьте профессионалом в логистике",
    heroSubtitle: "Авторский курс на основе 10-летнего опыта. Без теории, только реальные кейсы и практика, ориентированная на результат.",
    ctaButton: "Записаться на курс",
    feature1Title: "10 лет опыта",
    feature1Desc: "Наберитесь опыта в сфере логистики",
    feature2Title: "Практическое обучение",
    feature2Desc: "Учитесь на реальных кейсах и проектах",
    programTitle: "Программа курса: Станьте профессионалом за 4 недели",
    programSubtitle: "Каждый модуль предназначен для решения реальных проблем проектов",
    module1Title: "Основы логистики",
    module2Title: "Для кого подходит",
    module3Title: "Что вы узнаете на семинаре?",
    pricingTitle: "Все необходимые знания в одном месте",
    pricingSubtitle: "Наш курс даст вам практические навыки для построения и управления реальными логистическими цепочками, а не просто теорию.",
    pricingHeader: "Содержание курса",
    pricingBadge: "Полный пакет",
    pricingBtn: "Записаться сейчас",
    authorTitle: "Познакомьтесь с автором курса",
    authorName: "Привет, я Мусаева Нафиса Маратовна",
    authorDesc: "Моя цель - не просто предоставить информацию, а подготовить специалиста по логистике, который сможет конкурировать на международном рынке и принимать самостоятельные решения. Мой профессиональный путь - тому доказательство.",
    regTitle: "Записаться на курс",
    regSubtitle: "Заполните форму ниже, мы свяжемся с вами в ближайшее время",
    mapTitle: "Наш адрес",
    fullNameLabel: "ФИО *",
    fullNamePlaceholder: "Введите ваше имя",
    phoneLabel: "Номер телефона *",
    phonePlaceholder: "+998 XX XXX XX XX",
    telegramLabel: "Телеграм",
    telegramPlaceholder: "@имя_пользователя",
    experienceLabel: "Уровень опыта",
    experienceOption1: "Выбрать...",
    experienceOption2: "Новичок",
    experienceOption3: "Средний уровень",
    experienceOption4: "Продвинутый",
    messageLabel: "Дополнительные комментарии",
    messagePlaceholder: "Вопросы или комментарии...",
    submitButton: "Отправить",
    formNote: "Мы ответим в течение 24 часов",
    footerText1: "2025 Logipro Academy. Все права защищены.",
    footerText2: "Автор: Мусаева Нафиса Маратовна",
    alertNamePhone: "❌ Пожалуйста, заполните имя и номер телефона!",
    alertPhoneFormat: "❌ Неверный формат номера телефона. Например: 998901234567",
    telegramMessageTitle: "📚 НОВЫЙ СТУДЕНТ ЗАРЕГИСТРИРОВАН - LOGIPRO ACADEMY",
    telegramFullName: "👤 ФИО:",
    telegramPhone: "📱 Телефон:",
    telegramUsername: "@ Телеграм:",
    telegramExperience: "📊 Уровень опыта:",
    telegramMessage: "💬 Дополнительные комментарии:",
    telegramTime: "🕐 Время заявки:",
    alertSuccess: "✅ Заявка успешно отправлена в Telegram!\n\nСкоро мы с вами свяжемся.",
    alertError: "⚠️ Произошла ошибка при отправке заявки! Пожалуйста, проверьте настройки бота (Token/Chat ID) или попробуйте позже.\n\n Подробности ошибки:",
    submitLoading: "⏳ Отправка...",
    submitSuccess: "✓ Отправлено!"
  }
};

// Current language (default is Uzbek)
let currentLang = 'uz';

// Function to update language
function updateLanguage(lang) {
  // Update current language
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = languageData[lang].pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', languageData[lang].metaDescription);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', languageData[lang].pageTitle);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', languageData[lang].metaDescription);
  }
  
  // Update navigation
  document.querySelectorAll('.nav-links a')[0].textContent = languageData[lang].home;
  document.querySelectorAll('.nav-links a')[1].textContent = languageData[lang].author;
  document.querySelectorAll('.nav-links a')[2].textContent = languageData[lang].program;
  document.querySelectorAll('.nav-links a')[3].textContent = languageData[lang].pricing;
  
  // Update hero section
  document.querySelector('.hero h1').textContent = languageData[lang].heroTitle;
  document.querySelector('.hero p').textContent = languageData[lang].heroSubtitle;
  document.querySelector('.cta-button').textContent = languageData[lang].ctaButton;
  
  // Update features section
  const featureCards = document.querySelectorAll('.feature-card');
  if (featureCards.length >= 2) {
    featureCards[0].querySelector('h3').textContent = languageData[lang].feature1Title;
    featureCards[0].querySelector('p').textContent = languageData[lang].feature1Desc;
    featureCards[1].querySelector('h3').textContent = languageData[lang].feature2Title;
    featureCards[1].querySelector('p').textContent = languageData[lang].feature2Desc;
  }
  
  // Update program section
  document.querySelector('.program-section .section-title').textContent = languageData[lang].programTitle;
  document.querySelector('.program-section .section-subtitle').textContent = languageData[lang].programSubtitle;
  
  const modules = document.querySelectorAll('.module');
  if (modules.length >= 3) {
    modules[0].querySelector('h3').textContent = languageData[lang].module1Title;
    modules[1].querySelector('h3').textContent = languageData[lang].module2Title;
    modules[2].querySelector('h3').textContent = languageData[lang].module3Title;
  }
  
  // Update pricing section
  document.querySelector('.pricing-section .section-title').textContent = languageData[lang].pricingTitle;
  document.querySelector('.pricing-section .section-subtitle').textContent = languageData[lang].pricingSubtitle;
  document.querySelector('.pricing-header h3').textContent = languageData[lang].pricingHeader;
  document.querySelector('.price-badge').textContent = languageData[lang].pricingBadge;
  document.querySelector('.pricing-button').textContent = languageData[lang].pricingBtn;
  
  // Update author section
  document.querySelector('.author-content h2').textContent = languageData[lang].authorTitle;
  document.querySelector('.author-content h3').textContent = languageData[lang].authorName;
  document.querySelector('.author-content p').textContent = languageData[lang].authorDesc;
  
  // Update registration section
  document.querySelector('.registration-section .section-title').textContent = languageData[lang].regTitle;
  document.querySelector('.registration-section .section-subtitle').textContent = languageData[lang].regSubtitle;
  
  // Update map section
  document.querySelector('.map-section .section-title').textContent = languageData[lang].mapTitle;
  
  document.querySelector('label[for="fullname"]').textContent = languageData[lang].fullNameLabel;
  document.querySelector('#fullname').placeholder = languageData[lang].fullNamePlaceholder;
  
  document.querySelector('label[for="phone"]').textContent = languageData[lang].phoneLabel;
  document.querySelector('#phone').placeholder = languageData[lang].phonePlaceholder;
  
  document.querySelector('label[for="telegram"]').textContent = languageData[lang].telegramLabel;
  document.querySelector('#telegram').placeholder = languageData[lang].telegramPlaceholder;
  
  document.querySelector('label[for="experience"]').textContent = languageData[lang].experienceLabel;
  const experienceOptions = document.querySelectorAll('#experience option');
  if (experienceOptions.length >= 4) {
    experienceOptions[0].textContent = languageData[lang].experienceOption1;
    experienceOptions[1].textContent = languageData[lang].experienceOption2;
    experienceOptions[2].textContent = languageData[lang].experienceOption3;
    experienceOptions[3].textContent = languageData[lang].experienceOption4;
  }
  
  document.querySelector('label[for="message"]').textContent = languageData[lang].messageLabel;
  document.querySelector('#message').placeholder = languageData[lang].messagePlaceholder;
  
  document.querySelector('.submit-button').textContent = languageData[lang].submitButton;
  document.querySelector('.form-note').textContent = languageData[lang].formNote;
  
  // Update footer
  document.querySelector('footer p').innerHTML = "&copy; " + languageData[lang].footerText1;
  document.querySelectorAll('footer p')[1].innerHTML = languageData[lang].footerText2;
  
  // Update language switcher buttons
  document.getElementById('uz-btn').classList.toggle('active', lang === 'uz');
  document.getElementById('ru-btn').classList.toggle('active', lang === 'ru');
  
  // Update form validation messages
  // These are used in the form submission handler, so we update the language data there
}

// Event listeners for language switcher buttons
document.getElementById('uz-btn')?.addEventListener('click', () => {
  updateLanguage('uz');
});

document.getElementById('ru-btn')?.addEventListener('click', () => {
  updateLanguage('ru');
});

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
  // Set default language to Uzbek
  updateLanguage('uz');
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener("scroll", () => {
  const header = document.querySelector("header")
  if (window.scrollY > 50) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-element")
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    },
  )

  document.querySelectorAll(".animate-element").forEach((element) => {
    observer.observe(element)
  })
})

// ===== SCROLL TO REGISTRATION =====
function scrollToRegistration() {
  // Get the registration section title based on current language
  const regTitles = {
    uz: "Kursga Yozilish",
    ru: "Записаться на курс"
  };
  
  // Find the registration section by its title
  const allHeaders = document.querySelectorAll('h2');
  let registrationSection = null;
  
  allHeaders.forEach(header => {
    if (header.textContent === regTitles[currentLang] || 
        header.textContent === regTitles.uz || 
        header.textContent === regTitles.ru) {
      registrationSection = header.closest('section');
    }
  });
  
  if (registrationSection) {
    window.scrollTo({
      top: registrationSection.offsetTop - 80,
      behavior: "smooth",
    });
  } else {
    // Fallback to ID-based selection
    const fallbackSection = document.getElementById("registration");
    if (fallbackSection) {
      window.scrollTo({
        top: fallbackSection.offsetTop - 80,
        behavior: "smooth",
      });
    }
  }
}

// =======================================================
// ===== FORM SUBMISSION WITH TELEGRAM BOT (TO'G'IRLANGAN) =====
// =======================================================
document.getElementById("registrationForm")?.addEventListener("submit", async function (e) {
  e.preventDefault()

  // ❗️ BOT_TOKEN va CHAT_ID ni TEKSHIRING. Agar xato yuz bersa, bu raqamlar noto'g'ri bo'lishi mumkin.
  const BOT_TOKEN = "8537082361:AAFuTYwKl205sDxPvQodTXMsR-BIA0qC5q4" 
  const CHAT_ID = "-1003445621751" 
    
  // Form data collection
  const telegramUsername = document.getElementById("telegram").value.replace(/^@/, "").trim() 
  const rawPhone = document.getElementById("phone").value.replace(/[\s\-\+\(\)]/g, "") // Barcha formatlash belgilarini olib tashlash

  const formData = {
    fullname: document.getElementById("fullname").value.trim(),
    phone: rawPhone,
    telegram: telegramUsername ? `@${telegramUsername}` : "Berilmadi",
    experience: document.getElementById("experience").value,
    message: document.getElementById("message").value.trim(),
    timestamp: new Date().toLocaleString(currentLang === 'uz' ? "uz-UZ" : "ru-RU", { timeZone: "Asia/Tashkent" }), 
  }

  // Validation
  if (!formData.fullname || !formData.phone) {
    alert(languageData[currentLang].alertNamePhone)
    return
  }

  // Phone number validation (Faqat 998 bilan boshlanuvchi 12 ta raqam)
  const phoneRegex = /^998\d{9}$/ 
  if (!phoneRegex.test(formData.phone)) {
    alert(languageData[currentLang].alertPhoneFormat)
    return
  }
  
  // Telegram message formatting (HTML formatidan foydalanish - ishonchliroq)
  const telegramMessage = `
<b>${languageData[currentLang].telegramMessageTitle}</b>

${languageData[currentLang].telegramFullName} ${formData.fullname}
${languageData[currentLang].telegramPhone} ${formData.phone}
${languageData[currentLang].telegramUsername} ${formData.telegram}
${languageData[currentLang].telegramExperience} ${formData.experience || "Berilmadi"}
${languageData[currentLang].telegramMessage} ${formData.message || "Yo'q"}
${languageData[currentLang].telegramTime} ${formData.timestamp}
  `

    // Show loading state
    const submitBtn = this.querySelector(".submit-button")
    const originalText = submitBtn.textContent
    submitBtn.textContent = languageData[currentLang].submitLoading
    submitBtn.disabled = true
    
  try {
    // Send to Telegram
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: telegramMessage,
        parse_mode: "HTML", // HTML formatiga o'zgartirildi
      }),
    })

    const data = await response.json(); 

    if (response.ok && data.ok) { // Server va Telegram API muvaffaqiyatini tekshirish
      // Success message
      alert(languageData[currentLang].alertSuccess)
      this.reset()

      // Visual feedback
      submitBtn.textContent = languageData[currentLang].submitSuccess
      submitBtn.style.background = "#10b981"

      setTimeout(() => {
        submitBtn.textContent = originalText
        submitBtn.style.background = ""
        submitBtn.disabled = false
      }, 3000)
    } else {
      // Telegram API xatoligini ko'rsatish
      console.error("Telegram error:", data)
      throw new Error(`Telegram xatosi: ${data.description || "Noma'lum xatolik"}`)
    }
  } catch (error) {
    console.error("Error:", error)
    
    // Natija xato bo'lsa, foydalanuvchiga aniqroq xabar berish
    alert(
      `${languageData[currentLang].alertError} ${error instanceof Error ? error.message : "Noma'lum xato"}`,
    )

    // Reset button
    const submitBtn = this.querySelector(".submit-button")
    const originalText = languageData[currentLang].submitButton
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }
})

// ===== MOBILE MENU =====
const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
const navLinks = document.querySelector(".nav-links")

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active")
    this.classList.toggle("active")
  })

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
      mobileMenuBtn.classList.remove("active")
    })
  })
}

// ===== PARALLAX EFFECT =====
window.addEventListener("scroll", () => {
  const heroDecorations = document.querySelectorAll(".hero-decoration")
  const scrollPosition = window.pageYOffset

  heroDecorations.forEach((decoration) => {
    decoration.style.transform = `translateY(${scrollPosition * 0.5}px)`
  })
})

// ===== FORM VALIDATION AND TELEGRAM USERNAME MASKING =====
const phoneInput = document.getElementById("phone")
const telegramInput = document.getElementById("telegram") // O'zgartirildi

if (phoneInput) {
  phoneInput.addEventListener("input", function () {
    // Phone mask: +998 XX XXX XX XX
    let value = this.value.replace(/\D/g, "")

    if (value.length > 12) {
      value = value.slice(0, 12)
    }

    if (value.length > 0) {
      if (!value.startsWith("998") && value.length <= 3) {
        // Agar 998 bilan boshlamasa (xato kiritish bo'lishi mumkin)
        this.value = value
      } else if (value.startsWith("998")) {
        this.value =
          "+998 " + value.slice(3, 5) + " " + value.slice(5, 8) + " " + value.slice(8, 10) + " " + value.slice(10, 12)
      } else {
        // Agar boshida +998 yo'q bo'lsa, avtomatik qo'shish
        this.value =
          "+998 " + value.slice(0, 2) + " " + value.slice(2, 5) + " " + value.slice(5, 7) + " " + value.slice(7, 9)
      }
    }
  })
}

if (telegramInput) {
  telegramInput.addEventListener("input", function () {
    let value = this.value
    
    // Birinchi belgini faqat '@' qilishni ta'minlaymiz
    if (value.length === 0) {
      this.value = "@"
      return
    }

    // Agar foydalanuvchi '@' ni o'chirsa, uni qayta qo'shamiz
    if (value[0] !== "@") {
      value = "@" + value.replace(/^[^@]/, "")
    }
    
    // Faqat lotin harflari, raqamlar va pastki chiziqqa ruxsat berish
    const usernamePart = value.substring(1).replace(/[^a-zA-Z0-9_]/g, "")
    this.value = "@" + usernamePart
    
    // Kursor joylashuvini oxiriga o'rnatish
    setTimeout(() => {
      this.selectionStart = this.selectionEnd = this.value.length
    }, 0)
  })
  
  telegramInput.addEventListener("focus", function () {
    if (this.value === "") {
      this.value = "@"
    }
    
    // Kursor joylashuvini oxiriga o'rnatish
    setTimeout(() => {
      this.selectionStart = this.selectionEnd = this.value.length
    }, 0)
  })
  
  telegramInput.addEventListener("blur", function () {
    // Agar '@' dan keyin username bo'lmasa, inputni tozalash (yoki @ ni qoldirish)
    if (this.value === "@" || this.value.length <= 2) {
      this.value = "" // Agar username kiritilmagan bo'lsa, bo'sh qoldiramiz
    }
    
    // Telegram username validation (Agar to'ldirilgan bo'lsa)
    const usernameRegex = /^@[a-zA-Z0-9_]{5,32}$/
    if (this.value && !usernameRegex.test(this.value)) {
      this.style.borderColor = "#ef4444"
      this.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.2)"
      // alert("❌ Telegram username kamida 5 ta belgi bo'lishi va lotin harflari/raqam/pastki chiziqdan iborat bo'lishi kerak.")
    } else {
      this.style.borderColor = ""
      this.style.boxShadow = ""
    }
  })
}

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", function (e) {
    if (e.clientX === 0 && e.clientY === 0) return

    const ripple = document.createElement("span")
    const rect = this.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple-effect 0.6s ease-out;
      pointer-events: none;
    `

    if (!document.getElementById("ripple-style")) {
      const style = document.createElement("style")
      style.id = "ripple-style"
      style.textContent = `
        @keyframes ripple-effect {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }

    this.appendChild(ripple)
    setTimeout(() => ripple.remove(), 600)
  })
})

console.log(
  "%c🚀 Logipro Academy vebsayti muvaffaqiyatli yuklandi!",
  "color: #0ea5e9; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #0ea5e9;",
)