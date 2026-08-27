(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Lightweight pointer glow: disabled for touch and reduced-motion users.
  const glow = document.querySelector(".cursor-glow");
  if (glow && finePointer && !reduceMotion) {
    let raf = 0;
    let x = 0, y = 0;
    document.addEventListener("pointermove", (event) => {
      x = event.clientX;
      y = event.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
        raf = 0;
      });
    }, { passive: true });
  }

  // Reveal-on-scroll with a no-JS-safe fallback and reduced-motion support.
  const revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(el => el.classList.add("active"));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  }

  // Accessible mobile navigation.
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const siteNav = document.querySelector("#site-navigation");

  const closeMenu = () => {
    if (!menu || !nav) return;
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation menu");
  };

  if (menu && nav && siteNav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      if (open) {
        const firstLink = siteNav.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    siteNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
        menu.focus();
      }
    });
  }

  // Subtle tilt only for fine-pointer devices and users who allow motion.
  if (!reduceMotion && finePointer) {
    document.querySelectorAll(".tilt").forEach(card => {
      card.addEventListener("pointermove", event => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - 0.5;
        const y = (event.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 4}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Rotating hero phrase. Disabled for reduced-motion users.
  const typingText = document.querySelector(".typing-text");

const words = [
  "digital experiences",
  "scalable interfaces",
  "fast web products",
  "memorable experiences"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typeWriter() {
  if (!typingText) return;

  const currentWord = words[wordIndex];

  if (!deleting) {
    typingText.textContent =
      currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;

      // Pause before deleting
      setTimeout(typeWriter, 1800);
      return;
    }

    // Typing speed
    setTimeout(typeWriter, 120);

  } else {

    typingText.textContent =
      currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      deleting = false;

      wordIndex =
        (wordIndex + 1) % words.length;

      // Small pause before next word
      setTimeout(typeWriter, 400);
      return;
    }

    // Deleting speed
    setTimeout(typeWriter, 70);
  }
}

if (reduceMotion) {
  typingText.textContent = words[0];
} else {
  typeWriter();
}

})();
