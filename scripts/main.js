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
  const registrationSection = document.getElementById("registration")
  if (registrationSection) {
    window.scrollTo({
      top: registrationSection.offsetTop - 80,
      behavior: "smooth",
    })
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
    timestamp: new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" }), 
  }

  // Validation
  if (!formData.fullname || !formData.phone) {
    alert("❌ Iltimos, Ism va telefon raqamni to'ldiring!")
    return
  }

  // Phone number validation (Faqat 998 bilan boshlanuvchi 12 ta raqam)
  const phoneRegex = /^998\d{9}$/ 
  if (!phoneRegex.test(formData.phone)) {
    alert("❌ Telefon raqam xato formatda. Masalan: 998901234567")
    return
  }
  
  // Telegram message formatting (HTML formatidan foydalanish - ishonchliroq)
  const telegramMessage = `
<b>📚 YANGI TALABA YOZILDI - GCWay SCHOOL</b>

👤 <b>Ism Sharif:</b> ${formData.fullname}
📱 <b>Telefon:</b> ${formData.phone}
@ <b>Telegram:</b> ${formData.telegram}
📊 <b>Tajriba Darajasi:</b> ${formData.experience || "Berilmadi"}
💬 <b>Qo'shimcha izoh:</b> ${formData.message || "Yo'q"}
🕐 <b>Ariza vaqti:</b> ${formData.timestamp}
  `

    // Show loading state
    const submitBtn = this.querySelector(".submit-button")
    const originalText = submitBtn.textContent
    submitBtn.textContent = "⏳ Yuborilmoqda..."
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
      alert(
        "✅ Ariza muvaffaqiyatli Telegram'ga yuborildi!\n\nTez orada siz bilan bog'lanishni kuting.",
      )
      this.reset()

      // Visual feedback
      submitBtn.textContent = "✓ Yuborildi!"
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
      `⚠️ Ariza yuborishda xatolik yuz berdi! Iltimos, Bot sozlamalarini (Token/Chat ID) tekshiring yoki keyinroq urinib ko'ring.\n\n Batafsil xato: ${error instanceof Error ? error.message : "Noma'lum xato"}`,
    )

    // Reset button
    const submitBtn = this.querySelector(".submit-button")
    const originalText = "Yuborish"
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
  "%c🚀 GCWay school vebsayti muvaffaqiyatli yuklanishdi!",
  "color: #0ea5e9; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #0ea5e9;",
)