document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPercent = document.getElementById("loader-percent");

  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      if (loaderBar) loaderBar.style.width = "100%";
      if (loaderPercent) loaderPercent.textContent = "100%";
      setTimeout(() => {
        if (preloader) preloader.classList.add("is-hidden");
      }, 220);
    } else {
      if (loaderBar) loaderBar.style.width = `${progress}%`;
      if (loaderPercent) loaderPercent.textContent = `${progress}%`;
    }
  }, 90);

  setTimeout(() => {
    if (preloader && !preloader.classList.contains("is-hidden")) {
      preloader.classList.add("is-hidden");
    }
  }, 1800);

  const navItems = Array.from(document.querySelectorAll(".top-nav .nav-item"));
  const indicator = document.getElementById("nav-indicator");

  function moveIndicator(el) {
    if (!el || !indicator) return;
    const rect = el.getBoundingClientRect();
    const parentRect = el.parentElement.getBoundingClientRect();
    indicator.style.width = `${rect.width}px`;
    indicator.style.transform = `translateX(${rect.left - parentRect.left}px)`;
  }

  const activeNav = document.querySelector(".top-nav .nav-item.is-active");
  if (activeNav) {
    requestAnimationFrame(() => moveIndicator(activeNav));
  }

  navItems.forEach((item) => {
    item.addEventListener("mouseenter", () => moveIndicator(item));
    item.addEventListener("click", () => {
      navItems.forEach((n) => n.classList.remove("is-active"));
      item.classList.add("is-active");
      moveIndicator(item);
    });
  });

  const topNav = document.querySelector(".top-nav");
  if (topNav) {
    topNav.addEventListener("mouseleave", () => {
      const current = document.querySelector(".top-nav .nav-item.is-active");
      moveIndicator(current);
    });
  }

  window.addEventListener("resize", () => {
    const current = document.querySelector(".top-nav .nav-item.is-active");
    moveIndicator(current);
  });

  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      if (item) item.classList.toggle("is-open", !expanded);
    });
  });
});