document.addEventListener("DOMContentLoaded", () => {
  // Головний слайдер (Hero — горизонтальне перелистування)
  const heroTrack = document.querySelector(".hero__track");
  const slides = document.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".hero__dot");
  const prevBtn = document.querySelector(".hero__arrow--prev");
  const nextBtn = document.querySelector(".hero__arrow--next");

  if (heroTrack && slides.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
      currentIndex = (index + totalSlides) % totalSlides;
      heroTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle("hero__dot--active", i === currentIndex);
      });
    }

    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });

    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const targetIndex = Number(dot.dataset.slide);
        showSlide(targetIndex);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        showSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        showSlide(currentIndex + 1);
      }
    });
  }

  // Слайдер карток "Popular Courses" (2 сторінки по 3 картки)
  const coursesTrack = document.querySelector(".courses__track");
  const coursePages = document.querySelectorAll(".courses__page");
  const coursesPrevBtn = document.querySelector(".courses__arrow--prev");
  const coursesNextBtn = document.querySelector(".courses__arrow--next");
  const coursesDots = document.querySelectorAll(".courses__dot");

  if (coursesTrack && coursePages.length > 0 && coursesPrevBtn && coursesNextBtn) {
    let currentPage = 0;
    const totalPages = coursePages.length;

    function goToCoursePage(index) {
      currentPage = (index + totalPages) % totalPages;
      coursesTrack.style.transform = `translateX(-${currentPage * 100}%)`;

      coursesDots.forEach((dot, i) => {
        dot.classList.toggle("courses__dot--active", i === currentPage);
      });
    }

    coursesPrevBtn.addEventListener("click", () => {
      goToCoursePage(currentPage - 1);
    });

    coursesNextBtn.addEventListener("click", () => {
      goToCoursePage(currentPage + 1);
    });

    coursesDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToCoursePage(Number(dot.dataset.page));
      });
    });
  }

  // Сторінка Log In / Register (auth.html)
  const authTabs = document.querySelectorAll(".auth-tab");
  const loginForm = document.getElementById("form-login");
  const registerForm = document.getElementById("form-register");
  const authBannerTitle = document.getElementById("auth-banner-title");
  const authBreadcrumb = document.getElementById("auth-breadcrumb");
  const authFeedback = document.getElementById("auth-feedback");
  const switchBtns = document.querySelectorAll("[data-switch-to]");
  const topbarAuthLinks = document.querySelectorAll("[data-auth-link]");

  if (authTabs.length > 0 && loginForm && registerForm) {
    function setAuthMode(mode) {
      const isRegister = mode === "register";

      authTabs.forEach((tab) => {
        const active = tab.dataset.tab === (isRegister ? "register" : "login");
        tab.classList.toggle("auth-tab--active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });

      loginForm.classList.toggle("auth-form--active", !isRegister);
      registerForm.classList.toggle("auth-form--active", isRegister);

      if (authBannerTitle) {
        authBannerTitle.textContent = isRegister ? "Register" : "Log In";
      }
      if (authBreadcrumb) {
        authBreadcrumb.textContent = isRegister ? "Register" : "Log In";
      }
      if (authFeedback) {
        authFeedback.className = "auth-feedback";
        authFeedback.textContent = "";
      }
    }

    // Визначення початкового режиму з URL (?mode=register або ?mode=login)
    const params = new URLSearchParams(window.location.search);
    const initialMode = params.get("mode") === "register" ? "register" : "login";
    setAuthMode(initialMode);

    authTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.tab;
        setAuthMode(mode);
        window.history.replaceState(null, "", `?mode=${mode}`);
      });
    });

    switchBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.switchTo;
        setAuthMode(mode);
        window.history.replaceState(null, "", `?mode=${mode}`);
      });
    });

    topbarAuthLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const mode = link.dataset.authLink;
        setAuthMode(mode);
        window.history.replaceState(null, "", `?mode=${mode}`);
      });
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("login-username").value.trim();
      authFeedback.className = "auth-feedback auth-feedback--success";
      authFeedback.textContent = `Вітаємо, ${user}! Вхід виконано успішно.`;
      loginForm.reset();
    });

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("reg-username").value.trim();
      const pass = document.getElementById("reg-password").value;
      const confirm = document.getElementById("reg-confirm").value;

      if (pass !== confirm) {
        authFeedback.className = "auth-feedback auth-feedback--error";
        authFeedback.textContent = "Паролі не збігаються. Перевірте введені дані.";
        return;
      }

      authFeedback.className = "auth-feedback auth-feedback--success";
      authFeedback.textContent = `Акаунт для ${user} успішно створено! Тепер ви можете увійти.`;
      registerForm.reset();
    });
  }
});