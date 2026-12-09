"use strict";

(() => {
  const byId = $;
  const all = selector => [...document.querySelectorAll(selector)];
  const menu = document.querySelector(".menu");
  const navigation = byId("navigation");
  const dropdowns = [...navigation.querySelectorAll("details")];
  const desktopHover = matchMedia("(min-width: 1200px) and (hover: hover) and (pointer: fine)");
  const hoverOpened = new WeakSet();
  const closeTimers = new Map();
  function clearBranch(details) {
    clearTimeout(closeTimers.get(details));
    closeTimers.delete(details);
    hoverOpened.delete(details);
    details.open = false;
  }
  function closeMenu() {
    dropdowns.forEach(clearBranch);
    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");
    menu.setAttribute("aria-expanded", "false");
  }
  for (const details of dropdowns) {
    details.addEventListener("pointerenter", () => {
      if (!desktopHover.matches) return;
      clearTimeout(closeTimers.get(details));
      dropdowns.filter(other => !other.contains(details) && !details.contains(other)).forEach(clearBranch);
      if (!details.open) {
        hoverOpened.add(details);
        details.open = true;
      }
    });
    details.addEventListener("pointerleave", () => {
      if (!desktopHover.matches) return;
      closeTimers.set(details, setTimeout(() => {
        if (!details.matches(":hover") && !details.querySelector(":focus-visible")) clearBranch(details);
      }, 160));
    });
    details.addEventListener("toggle", () => {
      if (!details.open) details.querySelectorAll("details").forEach(clearBranch);
    });
  }
  navigation.addEventListener("focusout", event => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget) && event.relatedTarget !== menu && !event.relatedTarget.closest(".call-widget")) closeMenu();
  });
  menu.addEventListener("click", () => {
    if (navigation.classList.contains("open")) closeMenu();
    else {
      navigation.classList.add("open");
      document.body.classList.add("menu-open");
      menu.setAttribute("aria-expanded", "true");
    }
  });
  document.addEventListener("click", event => {
    if (event.target.closest(".menu, .call-widget")) return;
    if (!navigation.contains(event.target) || event.target.closest("a")) closeMenu();
    else if (event.target.closest("summary")) {
      const branch = event.target.closest("details");
      dropdowns.filter(details => !details.contains(branch)).forEach(clearBranch);
      if (event.detail && hoverOpened.delete(branch)) event.preventDefault();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = dropdowns.filter(details => details.open).at(-1);
    if (open) {
      clearBranch(open);
      open.querySelector("summary").focus();
    } else if (navigation.classList.contains("open")) {
      closeMenu();
      menu.focus();
    }
  });
  matchMedia("(max-width: 1199px)").addEventListener("change", closeMenu);
  const compactFooter = matchMedia("(max-width: 767px)");
  const footerToggles = all(".footer-toggle");
  function setFooterGroup(button, open) {
    button.setAttribute("aria-expanded", String(open));
    byId(button.getAttribute("aria-controls")).hidden = !open;
  }
  function updateFooterLayout() {
    footerToggles.forEach(button => setFooterGroup(button, !compactFooter.matches));
  }
  footerToggles.forEach(button => button.addEventListener("click", () => {
    const opening = button.getAttribute("aria-expanded") === "false";
    footerToggles.forEach(item => setFooterGroup(item, opening && item === button));
  }));
  compactFooter.addEventListener("change", updateFooterLayout);
  updateFooterLayout();
  const people = [
    ["Алексеева", "Ольга Леонидовна", "Руководитель"],
    ["Сафонова", "Екатерина Геннадьевна", "Руководитель"],
    ["Косицына", "Светлана Анатольевна", "Руководитель"],
    ["Беляева", "Вероника Алексеевна", "Продажа и аренда"],
    ["Храмцова", "Алина Викторовна", "Продажа и аренда"],
    ["Васильева", "Елена Юрьевна", "Продажа и аренда"],
    ["Андрющенко", "Вера Петровна", "Продажа и аренда"],
    ["Соловых", "Екатерина Ивановна", "Продажа и аренда"],
    ["Орлов", "Андрей Игоревич", "Продажа"],
    ["Кручинина", "Елена Дмитриевна", "Продажа"],
    ["Спиченок", "Татьяна Евгеньевна", "Продажа и аренда"],
    ["Бочарников", "Андрей Григорьевич", "Продажа"],
    ["Ларчикова", "Ольга Александровна", "Продажа и аренда"],
    ["Букреева", "Любовь Ивановна", "Продажа и аренда"],
    ["Евангулова", "Виктория Владимировна", "Продажа и аренда"],
    ["Прокофьева", "Анна Викторовна", "Продажа"],
    ["Кузьмина", "Наталья Григорьевна", "Продажа"],
    ["Каминская", "Татьяна", "Продажа и аренда"]
  ];
  const expertDialog = byId("expert-dialog");
  const favoritesKey = "kp-favorite-experts";
  let savedExperts = [];
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey));
    if (Array.isArray(saved)) savedExperts = saved.filter(name => people.some(([last, first]) => last + " " + first === name));
  } catch {}
  function showFavoriteState(name) {
    const saved = savedExperts.includes(name);
    byId("favorite-expert").setAttribute("aria-pressed", saved);
    byId("favorite-expert").textContent = saved ? "Убрать из избранного" : "В избранное";
  }
  function showExpert(name, role) {
    byId("expert-name").textContent = name;
    byId("expert-role").textContent = role;
    showFavoriteState(name);
    expertDialog.showModal();
  }
  byId("favorite-expert").addEventListener("click", () => {
    const name = byId("expert-name").textContent;
    savedExperts = savedExperts.includes(name) ? savedExperts.filter(item => item !== name) : [...savedExperts, name];
    try { localStorage.setItem(favoritesKey, JSON.stringify(savedExperts)); } catch {}
    showFavoriteState(name);
  });
  function renderFavorites() {
    const list = byId("favorite-list");
    list.replaceChildren();
    if (!savedExperts.length) {
      const link = document.createElement("a");
      link.href = byId("experts") ? "#experts" : "index.html#experts";
      link.textContent = "Выбрать эксперта";
      link.className = "service-link";
      link.addEventListener("click", () => byId("favorites").close());
      list.append("Откройте карточку эксперта и нажмите «В избранное».", link);
    }
    for (const name of savedExperts) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "service-link";
      button.textContent = name;
      button.addEventListener("click", () => {
        byId("favorites").close();
        showExpert(name, people.find(([last, first]) => last + " " + first === name)[2]);
      });
      list.append(button);
    }
  }
  const team = byId("combo-team");
  if (team) {
    people.slice(0, 3).forEach(([surname, name, role], index) => {
      const figure = document.createElement("figure");
      figure.className = "expert";
      const avatar = '<img loading="lazy" decoding="async" src="assets/expert-' + String(index + 1).padStart(2, "0") + '.webp" alt="">';
      figure.innerHTML = '<button class="portrait" aria-label="' + surname + ' ' + name + ', ' + role + '">' + avatar + '<span class="role">' + role + '</span></button><figcaption><b>' + surname + '</b>' + name + '</figcaption>';
      figure.querySelector("button").addEventListener("click", () => showExpert(surname + " " + name, role));
      team.append(figure);
    });
  }
  all("[data-open]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.open === "favorites") renderFavorites();
    closeMenu();
    byId(button.dataset.open).showModal();
  }));
  all(".close-dialog").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
  function showRatings() {
    byId("load-ratings").hidden = true;
    for (const frame of all("#rating-widgets iframe")) {
      frame.previousElementSibling.hidden = true;
      frame.loading = "lazy";
      frame.src = frame.dataset.src;
      frame.hidden = false;
    }
  }
  byId("load-ratings").addEventListener("click", () => {
    try { localStorage.setItem("kp-show-ratings", "yes"); } catch {}
    showRatings();
  });
  try { if (localStorage.getItem("kp-show-ratings") === "yes") showRatings(); } catch {}


  const callWidget = document.querySelector(".call-widget");
  const callToggle = callWidget.querySelector("button");
  const callOptions = byId("call-options");
  function setCallOptions(open) {
    callOptions.hidden = !open;
    callToggle.setAttribute("aria-expanded", String(open));
  }
  callToggle.addEventListener("click", () => setCallOptions(callOptions.hidden));
  callWidget.addEventListener("keydown", event => {
    if (event.key === "Escape" && !callOptions.hidden) {
      event.stopPropagation();
      setCallOptions(false);
      callToggle.focus();
    }
  });
  callWidget.addEventListener("focusout", event => {
    if (!callWidget.contains(event.relatedTarget)) setCallOptions(false);
  });
  document.addEventListener("click", event => {
    if (!callOptions.hidden && (!callWidget.contains(event.target) || event.target.closest("a"))) setCallOptions(false);
  });

  const mobileDock = document.querySelector(".mobile-dock");
  new ResizeObserver(() => {
    callWidget.style.setProperty("--dock-height", mobileDock.offsetHeight + "px");
  }).observe(mobileDock);

  const header = document.querySelector(".header");
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--measured-header", header.offsetHeight + "px");
  }).observe(header);

  // Keep the sticky header's space in the document while its visible edge moves.
  const root = document.documentElement;
  const headerHidden = "combo-header-hidden";
  const scrollPosition = () => Math.max(0, Math.min(scrollY, root.scrollHeight - root.clientHeight));
  let lastY = scrollPosition();
  let anchorTarget = null;
  let stopFaqTracking;

  function revealHeader() {
    root.classList.remove(headerHidden);
    lastY = scrollPosition();
  }

  window.addEventListener("scroll", () => {
    const y = scrollPosition();
    if (y <= header.offsetHeight || anchorTarget || navigation.matches(".open, :has(details[open])") ||
        header.querySelector(":focus-visible") || document.querySelector("dialog[open]")) {
      revealHeader();
      return;
    }
    if (stopFaqTracking) {
      lastY = y;
      return;
    }
    const hidden = root.classList.contains(headerHidden);
    lastY = hidden ? Math.max(lastY, y) : Math.min(lastY, y);
    if ((!hidden && y - lastY >= 12) || (hidden && lastY - y >= 8)) {
      root.classList.toggle(headerHidden, !hidden);
      lastY = y;
    }
  }, { passive: true });

  header.addEventListener("focusin", revealHeader);
  // A fragment link lands with its target below the visible header.
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    anchorTarget = byId(link.hash.slice(1));
    if (anchorTarget) revealHeader();
  });
  function releaseAnchor() { anchorTarget = null; }
  for (const event of ["scrollend", "wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(event, releaseAnchor, { passive: true });
  }

  for (const card of all("[data-format]")) {
    card.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      setPlan(card.dataset.format);
    });
  }
  const questions = all(".faq-toggle");
  const singleColumnFaq = matchMedia("(max-width: 850px)");

  function keepQuestionInView(question, closingAnswer) {
    const scroller = document.scrollingElement;
    const minTop = header.getBoundingClientRect().bottom + 8;
    const targetTop = Math.max(minTop, question.getBoundingClientRect().top);
    const controller = new AbortController();
    const observer = new ResizeObserver(align);
    function stop() {
      observer.disconnect();
      controller.abort();
      stopFaqTracking = undefined;
    }
    function align() {
      const offset = question.getBoundingClientRect().top - targetTop;
      if (Math.abs(offset) >= 1) {
        scroller.scrollBy({ top: offset, behavior: "instant" });
        lastY = scrollPosition();
      }
      if (!closingAnswer || closingAnswer.getBoundingClientRect().height === 0) stop();
    }
    stopFaqTracking = stop;
    for (const event of ["pointerdown", "touchmove", "wheel", "keydown", "resize"]) {
      window.addEventListener(event, stop, { passive: true, signal: controller.signal });
    }
    if (closingAnswer) observer.observe(closingAnswer);
    align();
  }

  for (const toggle of questions) {
    toggle.addEventListener("click", () => {
      stopFaqTracking?.();
      const opening = toggle.getAttribute("aria-expanded") === "false";
      if (opening && singleColumnFaq.matches) {
        const previous = questions.find(question => question.getAttribute("aria-expanded") === "true");
        const closesAbove = previous && questions.indexOf(previous) < questions.indexOf(toggle);
        keepQuestionInView(toggle, closesAbove ? byId(previous.getAttribute("aria-controls")) : null);
      }
      for (const question of questions) {
        const expanded = opening && question === toggle;
        question.setAttribute("aria-expanded", String(expanded));
        byId(question.getAttribute("aria-controls")).inert = !expanded;
      }
    });
  }
  const callback = byId("callback");
  const form = byId("general-form") || byId("sp-form");
  const formPosition = document.createComment("Форма консультации");
  form.before(formPosition);
  for (const button of all("[data-callback]")) {
    button.addEventListener("click", () => {
      closeMenu();
      callback.querySelector(".close-dialog").before(form);
      callback.showModal();
    });
  }
  callback.addEventListener("close", () => formPosition.after(form));
  byId("expert-close").addEventListener("click", () => expertDialog.close());
  byId("choose-expert").addEventListener("click", () => {
    const comment = form.elements.comment;
    const name = byId("expert-name").textContent;
    const request = "Хочу записаться к специалисту: " + name;
    const lines = comment.value.split("\n").filter(line => !line.startsWith("Хочу записаться к специалисту: "));
    comment.value = [...lines.filter(Boolean), request].join("\n");
    expertDialog.close();
  });
})();
