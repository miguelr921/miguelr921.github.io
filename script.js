/* ============================================================
   CYBERSECURITY & IT AUDIT PORTFOLIO — JAVASCRIPT
   Matrix rain, typing effect, scroll reveal, nav behavior
   ============================================================ */
(function () {
  "use strict";
  // ========================= MATRIX RAIN =========================
  function initMatrixRain() {
    const canvas = document.getElementById("matrix-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width, height, columns, drops;
    // Characters: mix of katakana, Latin, digits, and cyber symbols
    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン" +
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>{}[]|/\\~^";
    const charArray = chars.split("");
    const fontSize = 14;
    const color = "rgba(0, 255, 65, 0.7)";
    const fadeBg = "rgba(10, 10, 10, 0.06)";
    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(1);
    }
    function draw() {
      // Semi-transparent black to create fade trail
      ctx.fillStyle = fadeBg;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        ctx.fillText(char, x, y);
        // Randomly reset drop to top
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }
    resize();
    window.addEventListener("resize", resize);
    // Animate at reduced framerate for performance
    let lastTime = 0;
    const fps = 20;
    const interval = 1000 / fps;
    function animate(currentTime) {
      requestAnimationFrame(animate);
      const delta = currentTime - lastTime;
      if (delta >= interval) {
        lastTime = currentTime - (delta % interval);
        draw();
      }
    }
    requestAnimationFrame(animate);
  }
  // ========================= TYPING EFFECT =========================
  function initTypingEffect() {
    const output = document.getElementById("typed-output");
    if (!output) return;
    const strings = [
      "IT Auditor & Compliance Specialist",
      "GRC & Regulatory Compliance",
      "AI Risk & Compliance Analyst",
      "Cybersecurity Student @ PUCMM",
      "ISO 27001 · SOC 2 · PCI DSS · NIST",
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let currentText = "";
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseEnd = 2000;
    const pauseStart = 500;
    function type() {
      const fullString = strings[stringIndex];
      if (isDeleting) {
        currentText = fullString.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = fullString.substring(0, charIndex + 1);
        charIndex++;
      }
      output.textContent = currentText;
      let delay = isDeleting ? deleteSpeed : typeSpeed;
      if (!isDeleting && charIndex === fullString.length) {
        delay = pauseEnd;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        delay = pauseStart;
      }
      setTimeout(type, delay);
    }
    // Start after a short delay
    setTimeout(type, 1000);
  }
  // ========================= NAVBAR SCROLL =========================
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!navbar) return;
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener(
      "scroll",
      function () {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
        lastScroll = scrollY;
      },
      { passive: true }
    );
    // Mobile toggle
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        const isOpen = links.classList.toggle("open");
        toggle.classList.toggle("active");
        toggle.setAttribute("aria-expanded", isOpen);
      });
      // Close on link click
      links.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          links.classList.remove("open");
          toggle.classList.remove("active");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }
  // ========================= SCROLL REVEAL FALLBACK =========================
  function initScrollReveal() {
    // Check if native CSS scroll-driven animations are supported
    const hasNativeSupport = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    );
    if (hasNativeSupport) {
      // Native CSS handles it — just make sure elements have the .reveal class
      return;
    }
    // Fallback: use IntersectionObserver
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach(function (el) {
      // Switch to fallback class
      el.classList.remove("reveal");
      el.classList.add("reveal-fallback");
    });
    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal-fallback").forEach(function (el) {
        el.classList.add("revealed");
      });
      return;
    }
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      }
    );
    document.querySelectorAll(".reveal-fallback").forEach(function (el) {
      observer.observe(el);
    });
  }
  // ========================= CONTACT FORM =========================
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const message = document.getElementById("form-message").value.trim();
      // Basic validation
      if (!name || !email || !message) {
        status.textContent = "⚠ All fields are required.";
        status.className = "form-status error";
        return;
      }
      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        status.textContent = "⚠ Please enter a valid email address.";
        status.className = "form-status error";
        return;
      }
      // Simulate sending (replace with actual API integration)
      const submitBtn = document.getElementById("form-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      setTimeout(function () {
        status.textContent =
          "✓ Message sent successfully! I'll get back to you soon.";
        status.className = "form-status success";
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          Send Message
        `;
        // Auto-hide success message
        setTimeout(function () {
          status.className = "form-status";
          status.textContent = "";
        }, 5000);
      }, 1500);
    });
  }
  // ========================= LIVE CLOCK / STATUS =========================
  function initClock() {
    const el = document.getElementById("nav-clock");
    if (!el) return;
    function tick() {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, "0");
      const mm = String(now.getUTCMinutes()).padStart(2, "0");
      const ss = String(now.getUTCSeconds()).padStart(2, "0");
      el.textContent = hh + ":" + mm + ":" + ss + " UTC";
    }
    tick();
    setInterval(tick, 1000);
  }
  // ========================= TOAST NOTIFICATIONS =========================
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3000);
  }
  // ========================= COPY TO CLIPBOARD =========================
  function legacyCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }
  function initCopyToClipboard() {
    document.querySelectorAll("[data-copy]").forEach(function (el) {
      el.addEventListener("click", function () {
        const text = el.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              showToast("Copied " + text + " to clipboard");
            })
            .catch(function () {
              showToast(legacyCopy(text) ? "Copied " + text + " to clipboard" : text);
            });
        } else {
          showToast(legacyCopy(text) ? "Copied " + text + " to clipboard" : text);
        }
      });
    });
  }
  // ========================= KONAMI CODE EASTER EGG =========================
  function initKonami() {
    const sequence = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a",
    ];
    let position = 0;
    window.addEventListener("keydown", function (e) {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = sequence[position];
      if (key === expected) {
        position++;
        if (position === sequence.length) {
          position = 0;
          triggerAccessGranted();
        }
      } else {
        position = key === sequence[0] ? 1 : 0;
      }
    });
  }
  function triggerAccessGranted() {
    const overlay = document.getElementById("access-overlay");
    if (!overlay) return;
    overlay.classList.add("show");
    showToast("Konami code detected — root access granted");
    setTimeout(function () {
      overlay.classList.remove("show");
    }, 2600);
  }
  // ========================= INTERACTIVE CONSOLE =========================
  function initConsole() {
    const output = document.getElementById("console-output");
    const input = document.getElementById("console-input");
    const win = document.getElementById("console-window");
    if (!output || !input) return;
    const history = [];
    let historyPos = -1;
    function escapeHTML(str) {
      const div = document.createElement("div");
      div.textContent = str;
      return div.innerHTML;
    }
    function print(text, cls) {
      const line = document.createElement("div");
      line.className = "out-line" + (cls ? " " + cls : "");
      line.textContent = text;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }
    function printHTML(html, cls) {
      const line = document.createElement("div");
      line.className = "out-line" + (cls ? " " + cls : "");
      line.innerHTML = html;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }
    function scrollToSection(id) {
      setTimeout(function () {
        const target = document.getElementById(id);
        if (!target) return;
        const navHeight = document.getElementById("navbar")?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: top, behavior: "smooth" });
      }, 300);
    }
    const banner = [
      " __  __ _____    ____  ______ ____ ",
      "|  \\/  |  __ \\  / ___||  ____/ ___|",
      "| |\\/| | |__) | \\___ \\| |__ | |    ",
      "| |  | |  _  /   ___) |  __|| |    ",
      "| |  | | | \\ \\  |____/|____|\\____|",
      "|_|  |_|_|  \\_\\                     ",
    ].join("\n");
    const commands = {
      help: function () {
        return [
          "Available commands:",
          "  about         - who I am",
          "  whoami        - your session info",
          "  skills        - technical skills & frameworks",
          "  experience    - jump to work history",
          "  projects      - jump to featured work",
          "  certs         - certifications",
          "  contact       - how to reach me",
          "  resume        - open the resume / CV",
          "  github        - open GitHub portfolio",
          "  linkedin      - open LinkedIn profile",
          "  location      - where I'm based",
          "  sudo hire-me  - ;)",
          "  banner        - reprint the banner",
          "  clear         - clear the terminal",
        ].join("\n");
      },
      banner: function () {
        print(banner);
        return "";
      },
      about: function () {
        scrollToSection("about");
        return "IT Auditor & Compliance Specialist focused on GRC, AI risk & regulatory compliance, ITGCs, and SIEM monitoring. -> scrolling to #about";
      },
      whoami: function () {
        return "guest@mrsec — privilege level: visitor. Try 'sudo hire-me' to escalate.";
      },
      skills: function () {
        return "ISO/IEC 27001 · SOC 2 · PCI DSS · NIST CSF · ITGC · Risk Assessment · SIEM (Wazuh) · Splunk · Active Directory · Nessus · Wireshark · Log Analysis & Forensics";
      },
      experience: function () {
        scrollToSection("experience");
        return "-> scrolling to #experience";
      },
      projects: function () {
        scrollToSection("projects");
        return "-> scrolling to #projects";
      },
      certs: function () {
        return "Associate Degree in Cybersecurity, PUCMM (in progress) · CompTIA Security+ SY0-701 (in preparation)";
      },
      contact: function () {
        scrollToSection("contact");
        return "-> scrolling to #contact";
      },
      location: function () {
        return "Santo Domingo, Dominican Republic";
      },
      resume: function () {
        window.open("resume.html", "_blank", "noopener");
        return "Opening resume.html in a new tab...";
      },
      github: function () {
        window.open("https://github.com/miguelr921/cybersec-portfolio", "_blank", "noopener");
        return "Opening GitHub portfolio...";
      },
      linkedin: function () {
        window.open("https://www.linkedin.com/in/miguel-regalado-mota-5230ab8a/", "_blank", "noopener");
        return "Opening LinkedIn profile...";
      },
      ls: function () {
        return "about.md  experience.log  projects/  certs.txt  contact.sh";
      },
      date: function () {
        return new Date().toString();
      },
      clear: function () {
        output.innerHTML = "";
        return "";
      },
    };
    function run(raw) {
      const trimmed = raw.trim();
      printHTML(
        '<span class="prompt">guest@mrsec:~$</span><span class="cmd-echo">' +
          escapeHTML(trimmed) +
          "</span>"
      );
      if (!trimmed) return;
      history.push(trimmed);
      historyPos = history.length;
      const lower = trimmed.toLowerCase();
      if (lower === "sudo hire-me") {
        print("Permission granted. Initiating contact sequence...", "ok");
        scrollToSection("contact");
        return;
      }
      if (lower.indexOf("rm -rf") !== -1) {
        print("Nice try. This terminal has read-only privileges on production systems.", "err");
        return;
      }
      const cmd = lower.split(" ")[0];
      if (commands[cmd]) {
        const result = commands[cmd]();
        if (result) print(result);
      } else {
        print("command not found: " + cmd + ". Type 'help' for available commands.", "err");
      }
    }
    print(banner);
    print("Welcome. Type 'help' to see available commands.");
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        const val = input.value;
        input.value = "";
        run(val);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!history.length) return;
        historyPos = Math.max(0, historyPos - 1);
        input.value = history[historyPos] || "";
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!history.length) return;
        historyPos = Math.min(history.length, historyPos + 1);
        input.value = history[historyPos] || "";
      }
    });
    if (win) {
      win.addEventListener("click", function () {
        input.focus();
      });
    }
  }
  // ========================= FOOTER YEAR =========================
  function initFooterYear() {
    const el = document.getElementById("footer-year");
    if (el) {
      el.textContent = new Date().getFullYear();
    }
  }
  // ========================= SCROLL SPY (active nav link) =========================
  function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('#nav-links a[href^="#"]');
    if (!sections.length || !navLinks.length) return;
    const linkFor = {};
    navLinks.forEach(function (link) {
      linkFor[link.getAttribute("href")] = link;
    });
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const link = linkFor["#" + entry.target.id];
          if (!link) return;
          navLinks.forEach(function (l) {
            l.classList.remove("active");
          });
          link.classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
  // ========================= SMOOTH SCROLL (for older browsers) =========================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navHeight =
            document.getElementById("navbar")?.offsetHeight || 0;
          const top =
            target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      });
    });
  }
  // ========================= INIT =========================
  document.addEventListener("DOMContentLoaded", function () {
    initMatrixRain();
    initTypingEffect();
    initNavbar();
    initScrollReveal();
    initContactForm();
    initFooterYear();
    initSmoothScroll();
    initScrollSpy();
    initClock();
    initCopyToClipboard();
    initKonami();
    initConsole();
  });
})();
