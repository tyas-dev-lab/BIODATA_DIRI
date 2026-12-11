// CONSTRUCT ARCHIVE — INTERAKSI HALAMAN

document.addEventListener("DOMContentLoaded", () => {

  // LOADING SCREEN
  const loader = document.getElementById("pageLoader");

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      loader?.classList.add("loaded");
    }, 350);
  });

  // Fallback jika event load sudah terjadi sebelum listener.
  window.setTimeout(() => {
    loader?.classList.add("loaded");
  }, 1800);


  // JAM DIGITAL
  const clock = document.getElementById("liveClock");

  function updateClock() {
    if (!clock) return;

    clock.textContent = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(new Date());
  }

  updateClock();
  window.setInterval(updateClock, 1000);


  // TAHUN FOOTER
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }


// HITUNG UMUR

const tanggal = document.getElementById("tanggalLahir");

tanggal.addEventListener("change", function () {
    const [y, m, d] = tanggal.value.split("-").map(Number);
    const lahir = new Date(y, m - 1, d);
    const sekarang = new Date();

    let umur = sekarang.getFullYear() - y;

    if (
        sekarang.getMonth() < m - 1 ||
        (sekarang.getMonth() === m - 1 &&
         sekarang.getDate() < d)
    ) {
        umur--;
    }

    document.getElementById("umur").textContent =
        umur + " Tahun";
});



   // MODE TERANG / GELAP
  const themeButton = document.getElementById("themeButton");

  themeButton?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeButton.textContent = isLight ? "☀" : "☾";

    themeButton.setAttribute(
      "aria-label",
      isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"
    );
  });

   // MENU NAVIGASI MOBILE
  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("navigation");

  menuButton?.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

   navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");

      menuButton?.setAttribute("aria-expanded", "false");

      if (menuButton) {
        menuButton.textContent = "☰";
      }
    });
  });

  // ACCORDION RIWAYAT PENDIDIKAN
  document.querySelectorAll(".accordion-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.toggle("open");

      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });


  // ANIMASI SAAT SECTION MUNCUL
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => observer.observe(item));

  } else {
    revealItems.forEach(item => {
      item.classList.add("visible");
    });
  }


  // SCROLL PROGRESS DAN TOMBOL KEMBALI KE ATAS
  const progress = document.getElementById("scrollProgress");
  const backTop = document.getElementById("backTop");

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function handleScroll() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent =
      scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    if (progress) {
      progress.style.width = `${percent}%`;
    }

    backTop?.classList.toggle("visible", window.scrollY > 500);

    let current = "home";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );
    });
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();

  backTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // VALIDASI FORM KONTAK
  // Ganti alamat email tujuan di bawah ini.
  const DESTINATION_EMAIL = "nusantaratyas@gmail.com";

  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formMessage");

  form?.addEventListener("submit", event => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      feedback.textContent =
        "Periksa kembali: semua kolom wajib diisi.";

      return;
    }

    if (!emailPattern.test(email)) {
      feedback.textContent =
        "Format email belum benar. contoh: nama@email.com";

      return;
    }

    if (DESTINATION_EMAIL === "emailkamu@example.com") {
      feedback.textContent =
        "Validasi berhasil. Ganti DESTINATION_EMAIL di script.js dengan email tujuan agar pesan dapat dikirim.";

      return;
    }

    feedback.textContent =
      "Data valid. Membuka aplikasi email...";

    const body =
      `Nama: ${name}\nEmail pengirim: ${email}\n\n${message}`;

    const mailto =
      `mailto:${DESTINATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });

});