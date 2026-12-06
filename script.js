document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("primary-nav");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Tech stack tab switcher
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".stack-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle(
          "active",
          panel.getAttribute("data-panel") === target
        );
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
    });
  });

  // Copy domain button
  const copyBtn = document.getElementById("copy-domain-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("https://androidwebdev.com");
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = "androidwebdev.com";
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy URL";
      }, 2000);
    });
  }

  // Static form handler (copies brief to clipboard for easy pasting)
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const type = String(data.get("type") || "").trim();
      const message = String(data.get("message") || "").trim();

      const summary = [
        `Project Inquiry — AndroidWebDev`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Type: ${type}`,
        `Details: ${message}`,
      ].join("\n");

      try {
        await navigator.clipboard.writeText(summary);
        statusEl.textContent =
          "Project brief copied to clipboard! Share it via your preferred channel.";
      } catch {
        statusEl.textContent =
          "Project brief prepared. Thanks for reaching out!";
      }
      form.reset();
    });
  }
});
