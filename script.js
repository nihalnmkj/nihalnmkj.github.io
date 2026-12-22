/* ==========================================================================
   NIHALNMKJ — INTERACTIONS & WHATSAPP ROUTING
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919188281417";

  // 1. Dynamic Copyright Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Accessible Toast Helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  // 3. Mobile Navigation Drawer (Accessible Toggle + Escape + Outside Click)
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 4. Active Nav Link Highlighting on Scroll
  const navTargets = ["edsidian", "anthereninan", "workbench", "connect"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window && navTargets.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    navTargets.forEach((section) => observer.observe(section));
  }

  // 5. Shared Topic State (Syncs Hero Intent Router + Bottom WhatsApp Composer)
  const heroChips = document.querySelectorAll(".hero-intent-chip");
  const composerChips = document.querySelectorAll(".composer-topic-chip");
  const selectedTopicInput = document.getElementById("selectedTopic");
  let activeQuickMsg =
    heroChips[0]?.dataset.quickMsg ||
    "Hi Nihal! I'm a KTU student and would love to know about joining the next Edsidian programming beta batch.";

  function selectComposerTopic(topic) {
    if (!topic) return;
    if (selectedTopicInput) {
      selectedTopicInput.value = topic;
    }
    composerChips.forEach((chip) => {
      const match = chip.dataset.topic === topic;
      chip.classList.toggle("is-active", match);
      chip.setAttribute("aria-pressed", String(match));
    });
    heroChips.forEach((chip) => {
      const match = chip.dataset.topic === topic;
      chip.classList.toggle("is-active", match);
      chip.setAttribute("aria-pressed", String(match));
      if (match && chip.dataset.quickMsg) {
        activeQuickMsg = chip.dataset.quickMsg;
      }
    });
  }

  heroChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const topic = chip.dataset.topic;
      if (chip.dataset.quickMsg) {
        activeQuickMsg = chip.dataset.quickMsg;
      }
      selectComposerTopic(topic);
    });
  });

  composerChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      selectComposerTopic(chip.dataset.topic);
    });
  });

  // Hero Direct WhatsApp Starter Button
  const heroWhatsappBtn = document.getElementById("heroWhatsappBtn");
  if (heroWhatsappBtn) {
    heroWhatsappBtn.addEventListener("click", () => {
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(activeQuickMsg)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp chat...");
    });
  }

  // Venture CTA -> Select Topic & Scroll Smoothly to Composer
  const connectSection = document.getElementById("connect");
  const nameInput = document.getElementById("visitorName");

  document.querySelectorAll(".composer-jump-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.topic;
      selectComposerTopic(topic);
      if (connectSection) {
        connectSection.scrollIntoView({ behavior: "smooth" });
      }
      if (nameInput) {
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
      }
      showToast(`Selected topic: ${topic}`);
    });
  });

  // 6. Interactive 10-Episode ANTHERENINAN Storyboard (Click + Arrow Keys)
  const epTabs = Array.from(document.querySelectorAll(".ep-tab"));
  const epTitle = document.getElementById("episodeTitle");
  const epSynopsis = document.getElementById("episodeSynopsis");

  function activateEpisode(tab, focusTab = false) {
    if (!tab) return;
    epTabs.forEach((item) => {
      const isSelected = item === tab;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
      item.setAttribute("tabindex", isSelected ? "0" : "-1");
    });
    if (epTitle && tab.dataset.title) {
      epTitle.textContent = tab.dataset.title;
    }
    if (epSynopsis && tab.dataset.desc) {
      epSynopsis.textContent = tab.dataset.desc;
    }
    if (focusTab) {
      tab.focus();
    }
  }

  epTabs.forEach((tab, index) => {
    tab.setAttribute("tabindex", index === 0 ? "0" : "-1");
    tab.addEventListener("click", () => activateEpisode(tab, false));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + delta + epTabs.length) % epTabs.length;
      activateEpisode(epTabs[nextIndex], true);
    });
  });

  // 7. Copy Phone Number
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      const formattedNumber = "+91 9188281417";
      try {
        await navigator.clipboard.writeText(formattedNumber);
        showToast("Copied +91 9188281417 to clipboard");
      } catch {
        showToast("WhatsApp / Direct: +91 9188281417");
      }
    });
  }

  // 8. WhatsApp Message Composer Submission
  const whatsappForm = document.getElementById("whatsappForm");
  const messageInput = document.getElementById("visitorMessage");
  const formError = document.getElementById("formError");

  function clearValidation() {
    if (formError) {
      formError.hidden = true;
      formError.textContent = "";
    }
    nameInput?.removeAttribute("aria-invalid");
    messageInput?.removeAttribute("aria-invalid");
  }

  nameInput?.addEventListener("input", clearValidation);
  messageInput?.addEventListener("input", clearValidation);

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearValidation();

      const name = (nameInput?.value || "").trim();
      const topic = (selectedTopicInput?.value || "KTU Student — Joining Edsidian").trim();
      const message = (messageInput?.value || "").trim();

      if (!name) {
        nameInput?.setAttribute("aria-invalid", "true");
        nameInput?.focus();
        if (formError) {
          formError.textContent = "Please enter your name before opening WhatsApp.";
          formError.hidden = false;
        }
        return;
      }

      if (!message) {
        messageInput?.setAttribute("aria-invalid", "true");
        messageInput?.focus();
        if (formError) {
          formError.textContent = "Please add a short message so I know how I can help.";
          formError.hidden = false;
        }
        return;
      }

      const composedText = [
        "Hi Nihal (Nihalnmkj)!",
        `Name: ${name}`,
        `Topic: ${topic}`,
        "",
        message,
      ].join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composedText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp with your message...");
    });
  }
});
