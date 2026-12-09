"use strict";

const byId = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const number = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });
const rubles = value => number.format(Math.round(value)) + " ₽";
const millions = value => number.format(value / 1e6) + " млн ₽";
const yearsText = years => {
  const last = years % 10;
  if (years % 100 >= 11 && years % 100 <= 14) return years + " лет";
  return years + (last === 1 ? " год" : last >= 2 && last <= 4 ? " года" : " лет");
};

const tasks = {
  buy: ["Купить", "Для покупки: <b>посчитайте ипотеку</b>, затем проверьте квартиру на риски до задатка.", "Посчитать ипотеку", "calculations", "Покупку"],
  sell: ["Продать", "Для продажи: <b>соберите комбо-тариф</b> — от оценки до передачи ключей, или спросите про срочный выкуп.", "Собрать тариф", "tariff", "Продажу"],
  let: ["Сдать", "Для сдачи: <b>узнайте доход</b> по программе «выше рынка на 20%».", "Посчитать доход", "calculations", "Сдачу"],
  rent: ["Снять", "Для аренды: оставьте заявку — эксперт по аренде <b>подберёт квартиру</b> и проверит договор.", "Оставить заявку", "contact", "Аренду"]
};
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
const checkOptions = ["Документы на квартиру", "Сведения о собственнике", "Обременения и ограничения", "Условия договора"];
let task = "let";
let selectedExpert = "";
let requestText = "";
let lastDraftCalculation = null;
const selectedChecks = () => all("#check-options input:checked").map(input => input.value);

function openTab(name) {
  for (const tab of all("[role='tab']")) {
    const selected = tab.getAttribute("aria-controls") === name;
    tab.setAttribute("aria-selected", selected);
    tab.tabIndex = selected ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
const tabs = all("[role='tab']");
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openTab(tab.getAttribute("aria-controls")));
  tab.addEventListener("keydown", event => {
    const positions = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const next = tabs[positions[event.key]];
    next.focus();
    next.click();
  });
});
function showCheck() {
  openTab("check");
  byId("calculations").scrollIntoView();
}
window.addEventListener("hashchange", () => { if (location.hash === "#check") showCheck(); });

function range(parent, id, label, min, max, step, initial) {
  const field = document.createElement("div");
  field.className = "range-field";
  field.innerHTML = '<div class="range-heading"><label for="' + id + '">' + label + '</label><output id="' + id + '-value" for="' + id + '"></output></div>';
  const input = document.createElement("input");
  Object.assign(input, { type: "range", id, min, max, step, value: initial });
  field.append(input);
  byId(parent).append(field);
  input.addEventListener("input", recalculate);
}
range("loan-inputs", "price", "Стоимость квартиры", 2500000, 60000000, 100000, 12000000);
range("loan-inputs", "deposit", "Первый взнос", 20, 90, 1, 20);
range("loan-inputs", "years", "Срок", 5, 30, 1, 25);
range("loan-inputs", "rate", "Ставка", 2, 36, .1, 6);
range("rent-inputs", "rent-price", "Сколько сейчас просят за похожую квартиру", 20000, 200000, 1000, 29000);
range("rent-inputs", "vacancy", "Сколько месяцев в году квартира простаивает сама по себе", 0, 4, .1, .5);
all("[data-rate]").forEach(button => button.addEventListener("click", () => {
  byId("rate").value = button.dataset.rate;
  recalculate();
}));

function rangeCaption(id, caption) {
  const input = byId(id);
  byId(id + "-value").value = caption;
  input.setAttribute("aria-valuetext", caption);
  input.style.setProperty("--fill", (input.valueAsNumber - Number(input.min)) / (input.max - input.min) * 100 + "%");
}
function renderBrief(taskName, rows) {
  byId("brief-task").textContent = taskName;
  const lines = ["Задача: " + taskName];
  const blocks = rows.map(({ title, value, detail, items = [] }) => {
    const block = document.createElement("div");
    const heading = document.createElement("h4");
    heading.textContent = title;
    block.append(heading);
    if (value) {
      const amount = document.createElement("strong");
      amount.textContent = value;
      block.append(amount);
    }
    if (detail) {
      const caption = document.createElement("p");
      caption.textContent = detail;
      block.append(caption);
    }
    if (items.length) {
      const list = document.createElement("ul");
      items.forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        list.append(li);
      });
      block.append(list);
    }
    lines.push([title, value, detail, ...items].filter(Boolean).join("\n"));
    return block;
  });
  byId("brief").replaceChildren(...blocks);
  requestText = lines.join("\n\n");
  updateDraftNotice();
}

function updateDraftNotice() {
  const changed = lastDraftCalculation !== null && requestText !== lastDraftCalculation;
  byId("draft-notice").hidden = !changed;
  byId("request-label").hidden = changed;
  byId("updated-draft-label").hidden = !changed;
  byId("form-status").hidden = lastDraftCalculation === null || changed;
}

function recalculate() {
  const value = id => byId(id).valueAsNumber;
  const price = value("price"), deposit = value("deposit"), years = value("years"), rate = value("rate");
  const principal = price * (1 - deposit / 100);
  const monthlyRate = rate / 1200, months = years * 12;
  const payment = principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  const total = months * payment;
  const rent = value("rent-price"), vacancy = value("vacancy");
  const annual = rent * 1.2 * 12, solo = rent * (12 - vacancy);

  rangeCaption("price", millions(price));
  rangeCaption("deposit", deposit + "% · " + millions(price * deposit / 100));
  rangeCaption("years", yearsText(years));
  rangeCaption("rate", number.format(rate) + "%");
  rangeCaption("rent-price", rubles(rent));
  rangeCaption("vacancy", number.format(vacancy) + " мес.");
  byId("payment").textContent = rubles(payment);
  byId("salary").textContent = rubles(payment * 2);
  byId("principal").textContent = rubles(principal);
  byId("interest").textContent = rubles(total - principal);
  const principalPercent = principal / total * 100;
  document.querySelector(".loan-ring").style.setProperty("--principal-share", principalPercent + "%");
  byId("principal-percent").textContent = Math.round(principalPercent) + "%";
  all("[data-rate]").forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.rate) === rate));
  byId("annual").textContent = byId("program-total").textContent = rubles(annual);
  byId("solo").textContent = rubles(solo);
  byId("solo-bar").style.width = solo / annual * 100 + "%";
  byId("gain").textContent = rubles(annual - solo);
  const saleOrPurchase = task === "buy" || task === "sell";
  const tariffRows = saleOrPurchase ? tariffBuilder.summary() : [];
  const checks = selectedChecks();
  const mortgage = { title: "Платёж по ипотеке", value: rubles(payment) + " / мес.", detail: "Квартира " + millions(price) + " · взнос " + deposit + "% · " + yearsText(years) + " · ставка " + number.format(rate) + "%" };
  const income = { title: "Доход от сдачи по программе", value: "до " + rubles(rent * 1.2) + " / мес.", detail: "Рыночная ставка " + rubles(rent) + " / мес." };
  const rows = [];
  if (!tariffRows.length || tariffBuilder.matchesPurchase(price)) rows.push(mortgage);
  if (!tariffRows.length) {
    if (task === "let") rows.unshift(income);
    else rows.push(income);
  }
  rows.push(...tariffRows);
  if (checks.length) rows.push({ title: "Проверка квартиры", items: checks });
  if (selectedExpert) rows.push({ title: "Консультация с экспертом", value: selectedExpert });
  renderBrief(saleOrPurchase && tariffBuilder.role === "both" ? "Продать и купить" : tasks[task][0], rows);
}

checkOptions.forEach(text => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = text;
  label.append(input, " " + text);
  byId("check-options").append(label);
});
function updateCheck() {
  const chosen = selectedChecks();
  byId("check-count").textContent = chosen.length + " из " + checkOptions.length;
  byId("check-meter").max = checkOptions.length;
  byId("check-meter").value = chosen.length;
  byId("check-empty").hidden = chosen.length > 0;
  byId("check-summary").replaceChildren(...chosen.map(text => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));
  recalculate();
}
byId("check-options").addEventListener("change", updateCheck);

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
    link.href = "#experts";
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
people.forEach(([surname, name, role], index) => {
  const figure = document.createElement("figure");
  figure.className = "expert";
  const avatar = index < 17 ? '<img loading="lazy" decoding="async" src="assets/expert-' + String(index + 1).padStart(2, "0") + '.webp" alt="">' : '<span class="initials">ТК</span>';
  figure.innerHTML = '<button class="portrait" aria-label="' + surname + ' ' + name + ', ' + role + '">' + avatar + '<span class="role">' + role + '</span></button><figcaption><b>' + surname + '</b>' + name + '</figcaption>';
  figure.querySelector("button").addEventListener("click", () => showExpert(surname + " " + name, role));
  byId("people").append(figure);
});
byId("choose-expert").addEventListener("click", () => {
  selectedExpert = byId("expert-name").textContent;
  expertDialog.close();
  recalculate();
});
function chooseTask(key, syncTariff = true) {
  if (syncTariff && (key === "buy" || key === "sell")) tariffBuilder.setRole(key);
  task = key;
  const [, hint, action, target, purpose] = tasks[key];
  all("[data-task]").forEach(button => button.setAttribute("aria-pressed", button.dataset.task === key));
  byId("task-hint").innerHTML = hint;
  byId("task-action").textContent = action;
  byId("task-action").href = "#" + target;
  if (key === "buy" || key === "let") openTab(key === "buy" ? "mortgage" : "income");
  let count = 0;
  all(".expert").forEach((figure, index) => {
    const matches = (key === "buy" || key === "sell") || people[index][2] !== "Продажа";
    figure.classList.toggle("muted", !matches);
    if (matches) count++;
  });
  byId("expert-count").innerHTML = purpose + ' ведут <b>' + count + ' специалистов</b> — они подсвечены.';
  recalculate();
}
all("[data-task]").forEach(button => button.addEventListener("click", () => chooseTask(button.dataset.task)));
byId("task-action").addEventListener("click", () => {
  if (task === "let" || task === "buy") openTab(task === "let" ? "income" : "mortgage");
});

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
all("[data-mortgage-link]").forEach(link => link.addEventListener("click", () => openTab("mortgage")));

const header = document.querySelector(".header");
const dock = document.querySelector(".section-dock");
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
const dockLinks = [...dock.querySelectorAll("a")];
let interruptedHash = "";
let retryTap;
function interruptAnchorScroll(event) {
  if (dock.contains(event.target)) return;
  window.scrollTo({ top: window.scrollY, left: window.scrollX, behavior: "instant" });
  interruptedHash = location.hash;
}
document.addEventListener("click", event => {
  if (event.target.closest('.section-dock a[href^="#"], .back-to-top')) {
    interruptedHash = "";
    window.addEventListener("touchstart", interruptAnchorScroll, { once: true, passive: true });
  }
});
// During momentum scrolling a browser can deliver the tap without generating a click.
function trackRetryTap(event) {
  const link = event.target.closest("a");
  retryTap = link && link.hash === interruptedHash && event.touches.length === 1
    ? { link, start: event.touches[0], time: event.timeStamp }
    : null;
}
function retryInterruptedLink(event) {
  const tap = retryTap;
  retryTap = null;
  if (!tap || !event.cancelable || event.touches.length || event.timeStamp - tap.time > 500) return;
  const end = event.changedTouches[0];
  if (Math.hypot(end.clientX - tap.start.clientX, end.clientY - tap.start.clientY) > 10) return;
  event.preventDefault();
  requestAnimationFrame(() => tap.link.click());
}
for (const control of [dock, document.querySelector(".back-to-top")]) {
  control.addEventListener("touchstart", trackRetryTap, { passive: true });
  control.addEventListener("touchend", retryInterruptedLink, { passive: false });
}
const consultation = byId("consultation");
const dockSections = all("main > section, #consultation").reverse().map(section => ({
  section,
  start: section === consultation ? section : section.querySelector("h1, h2")
}));
function updateDock() {
  const root = document.documentElement;
  const top = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
  const card = consultation.getBoundingClientRect();
  const atPageEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 1;
  let id;
  if (card.bottom > top) {
    id = atPageEnd && card.top < dock.getBoundingClientRect().top
      ? consultation.id
      : dockSections.find(({ start }) => start.getBoundingClientRect().top <= top)?.section.id;
  }
  dockLinks.forEach(link => {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
const sizes = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const property = target === header ? "--measured-header" : "--dock-height";
    document.documentElement.style.setProperty(property, target.offsetHeight + "px");
  }
  updateDock();
});
sizes.observe(header);
sizes.observe(dock);
window.addEventListener("scroll", updateDock, { passive: true });
byId("privacy-open").addEventListener("click", () => byId("privacy").showModal());
byId("privacy-close").addEventListener("click", () => byId("privacy").close());
byId("expert-close").addEventListener("click", () => expertDialog.close());
const form = byId("request");
const formPosition = document.createComment("request");
form.before(formPosition);
all("[data-callback]").forEach(button => button.addEventListener("click", () => {
  closeMenu();
  byId("callback").prepend(form);
  byId("callback").showModal();
  form.elements.name.focus();
}));
byId("callback").addEventListener("close", () => {
  if (!byId("callback").open) formPosition.after(form);
});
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
const phone = form.elements.phone;
phone.addEventListener("input", () => phone.setCustomValidity(""));
form.addEventListener("submit", event => {
  event.preventDefault();
  const digits = phone.value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15 || !/^[+\d()\s-]+$/.test(phone.value)) {
    phone.setCustomValidity("Введите телефон с кодом города или оператора.");
    phone.reportValidity();
    return;
  }
  const fields = new FormData(form);
  const message = [requestText, "", "Имя: " + fields.get("name"), "Телефон: " + phone.value, "Когда позвонить: " + (fields.get("time") || "по договорённости")].join("\n");
  const draft = "mailto:info@kvartiry-peterburg.ru?subject=" + encodeURIComponent("Заявка с расчётами — " + tasks[task][0]) + "&body=" + encodeURIComponent(message);
  byId("draft-retry").href = draft;
  lastDraftCalculation = requestText;
  updateDraftNotice();
  location.href = draft;
});
document.addEventListener("tariffchange", event => {
  const nextTask = event.detail === "buy" ? "buy" : "sell";
  if (nextTask === task) recalculate();
  else chooseTask(nextTask, false);
});
all("[data-tariff-entry]").forEach(link => link.addEventListener("click", () => {
  chooseTask("buy");
  if (link.dataset.tariffEntry === "check") {
    openTab("check");
    byId("service-groups").children[1].open = true;
  }
}));
chooseTask(tariffBuilder.role === "buy" ? "buy" : "sell", false);
updateCheck();
if (location.hash === "#check") showCheck();
