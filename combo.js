"use strict";

const shared = new URLSearchParams(location.hash.slice(1)).get("tariff");
let sharedError = false;
if (shared) {
  try {
    Object.assign(state, tariffStore.read(JSON.parse(shared)));
    history.replaceState(null, "", "#builder");
  } catch {
    sharedError = true;
  }
}
if (location.hash === "#tariff") location.replace("#builder");

const opened = { sell: [true, false, false], buy: [true, false, false] };
// Restore the expanded stages and the row's position when returning from its detail page.
const returnKey = "kp.combo.return";
function readReturnPoint() {
  try {
    const point = JSON.parse(sessionStorage.getItem(returnKey));
    sessionStorage.removeItem(returnKey);
    const back = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    if (!point || shared || point.side !== state.side || state.plan[state.side] !== "combo") return;
    if (!back && (location.hash !== "#builder" || document.referrer !== point.url)) return;
    if (!Number.isFinite(point.top) || !tariffCatalog[state.side].some((item) => slug(item) === point.id))
      return;
    for (const side of ["sell", "buy"]) {
      if (Array.isArray(point.opened?.[side])) opened[side] = point.opened[side].map(Boolean);
    }
    return point;
  } catch {
    // Storage may be disabled.
  }
}
const returnPoint = readReturnPoint();
if (
  !returnPoint &&
  !shared &&
  location.hash === "#builder" &&
  document.referrer.split("?")[0] === new URL("services.html", location.href).href
) {
  for (const item of tariffCatalog[state.side]) {
    if (state.picks[state.side].includes(slug(item))) opened[state.side][item.phase] = true;
  }
}
if (returnPoint) {
  window.addEventListener(
    "pageshow",
    () => {
      requestAnimationFrame(() => {
        const row = $("pick-" + returnPoint.id)?.closest(".service");
        if (!row?.offsetHeight) return;
        const top = Math.min(returnPoint.top, innerHeight - 130);
        window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: "instant" });
      });
    },
    { once: true },
  );
}
function renderGroups() {
  const side = state.side;
  const groups = stages[side].map((title, phase) => {
    const group = node("details", "", "group");
    group.open = opened[side][phase];
    group.ontoggle = () => {
      opened[side][phase] = group.open;
    };
    const summary = node("summary");
    summary.append(node("span", "0" + (phase + 1), "step"), node("span", title), node("span", "", "gcount"));
    group.append(summary);
    for (const item of tariffCatalog[side]) {
      if (item.phase !== phase) continue;
      const row = node("div", "", "service");
      const check = node("input");
      check.type = "checkbox";
      check.id = "pick-" + slug(item);
      check.value = slug(item);
      check.onchange = () => changeItem(side, item);
      const label = node("label", item.title);
      label.htmlFor = check.id;
      const link = node("a", "Подробнее · видео", "more");
      link.href = tariffStore.url(side, item);
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        try {
          sessionStorage.setItem(
            returnKey,
            JSON.stringify({
              side,
              id: slug(item),
              url: link.href,
              opened,
              top: row.getBoundingClientRect().top,
            }),
          );
        } catch {
          // The normal link still works without storage.
        }
      });
      const text = node("div", item.description + " ", "description");
      text.append(link);
      const price = node("span", "", "price");
      price.id = "price-" + slug(item);
      check.setAttribute("aria-describedby", price.id);
      row.append(check, label, price, text);
      group.append(row);
    }
    return group;
  });
  $("groups").replaceChildren(...groups);
}
function changeItem(side, item) {
  toggleItem(side, item);
  save();
  update();
}
function amount(part, value = part.total) {
  return part.budget ? format(value) : "—";
}
function selectionLines(container, parts) {
  const detailed = container.id === "result-lines";
  container.replaceChildren();
  for (const part of parts) {
    const side = part.side;
    const exclusive = state.plan[side] === "exclusive";
    const block = detailed ? node("section", "", "result-part") : container;
    const heading = names[side] + " · " + (detailed ? amount(part, part.budget) : amount(part));
    block.append(node("h4", heading));
    if (detailed)
      block.append(
        node("p", exclusive ? "Эксклюзивное сопровождение" : "Комбо-тариф · " + part.items.length + " услуг"),
      );
    if (exclusive && !detailed) {
      block.append(
        node(
          "p",
          part.budget
            ? "Эксклюзив: " + part.percent.toLocaleString("ru-RU") + "% · минимум " + format(part.minimum)
            : "Укажите стоимость объекта.",
          "empty",
        ),
      );
    }
    if (!exclusive) {
      if (!part.items.length)
        block.append(node("p", detailed ? "Услуги не выбраны" : "Услуги пока не выбраны.", "empty"));
      for (const item of part.items) {
        const row = node("div", "", "line");
        const end = node("span", "", "line-end");
        const remove = node("button", "×");
        const title = item.title;
        remove.setAttribute("aria-label", "Убрать " + title);
        remove.onclick = () => changeItem(side, item);
        end.append(node("b", amount(part, part.price(item))), remove);
        row.append(node("span", title), end);
        block.append(row);
      }
    }
    if (detailed) {
      const subtotal = node("div", "", "sub");
      subtotal.append(node("span", "Подытог"), node("b", amount(part)));
      block.append(subtotal);
      container.append(block);
    }
  }
}
function recommend(part) {
  const box = $("recommend");
  const side = part.side;
  const [from, to] = side === "sell" ? [2, 3] : [3, 7];
  const items = tariffCatalog[side];
  const item = items[to];
  box.hidden = state.plan[side] !== "combo" || !part.items.includes(items[from]) || part.items.includes(item);
  if (box.hidden) return;
  const card = node("div", "", "recommend-card");
  const text =
    side === "sell"
      ? "Передайте агентству обработку звонков по рекламе и первичный отбор покупателей."
      : "Если объект уже выбран, рассмотрите развёрнутый анализ и письменное заключение. Экспресс-проверка имеет ограниченный объём.";
  const row = node("div", "", "rec-row");
  const add = node("button", "+ Добавить", "btn");
  add.onclick = () => changeItem(side, item);
  row.append(node("strong", amount(part, part.price(item))), add);
  card.append(
    node("div", "Можно рассмотреть дополнительно", "eyebrow"),
    node("h3", item.title),
    node("p", text),
    row,
    node("p", "Рекомендация, не обязательная услуга.", "hint"),
  );
  box.replaceChildren(card);
}
function summaryNote(parts, count) {
  if (parts.some((p) => !p.budget)) return "Укажите положительную стоимость каждого объекта.";
  const notes = [];
  if (parts.some((p) => p.total == null)) notes.push("Один из тарифов требует уточнения. Итог не рассчитан.");
  else if (!count && parts.every((p) => state.plan[p.side] === "combo"))
    return "Выберите необходимые услуги.";
  else notes.push("Ваш выбор сохранён при переключении разделов.");
  const sale = parts.find((p) => p.side === "sell");
  if (
    state.role === "both" &&
    state.plan.sell === "combo" &&
    sale.items.includes(tariffCatalog.sell[8]) &&
    sale.price(tariffCatalog.sell[8]) == null
  )
    notes.push("В цене подготовки сложной сделки обнаружено расхождение. Требуется проверка.");
  if (
    sale &&
    state.plan.sell === "combo" &&
    sale.items.includes(tariffCatalog.sell[7]) &&
    sale.items.includes(tariffCatalog.sell[9])
  )
    notes.push("Проверьте пересечение двух вариантов бронирования.");
  return notes.join(" ");
}
function report() {
  const lines = ["Предварительный расчёт"];
  for (const side of activeSides()) {
    const p = estimate(side);
    lines.push(
      names[side] + " · " + planName(side),
      "Стоимость объекта: " + (p.budget ? format(p.budget) : "Уточнить"),
    );
    if (state.plan[side] === "combo")
      p.items.forEach((i) => lines.push(i.title + " — " + amount(p, p.price(i))));
    lines.push("Подытог: " + (p.budget ? format(p.total) : "—"));
  }
  return [...lines, "Итого за сопровождение: " + total()].join("\n");
}
function update() {
  const sides = activeSides(),
    selectedSide = state.side,
    p = estimate(selectedSide);
  const parts = sides.map(estimate);
  const exclusive = state.plan[selectedSide] === "exclusive";
  for (const side of ["sell", "buy"]) {
    $("budget-" + side).hidden = !sides.includes(side);
    const part = estimate(side);
    $("side-" + side).textContent =
      (state.plan[side] === "exclusive" ? "Эксклюзив" : part.items.length + " выбрано") +
      " · " +
      (part.budget ? format(part.total) : "—");
  }
  $("budgets").classList.toggle("one", sides.length === 1);
  $("sides").hidden = sides.length === 1;
  for (const [key, value] of [
    ["role", state.role],
    ["side", selectedSide],
    ["plan", state.plan[selectedSide]],
  ]) {
    document
      .querySelectorAll("[data-" + key + "]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[key] === value)));
  }
  $("plan-label").textContent =
    "Формат сопровождения" + (sides.length > 1 ? " · " + names[selectedSide].toLowerCase() : "");
  $("groups").hidden = exclusive;
  $("exclusive-info").hidden = !exclusive;

  $("exclusive-side-amount").textContent = p.budget ? format(p.exclusive) : "—";
  $("exclusive-side-rate").textContent = p.budget
    ? p.percent.toLocaleString("ru-RU") + "% от стоимости объекта · минимум " + format(p.minimum)
    : "Укажите стоимость объекта.";
  $("plan-note").textContent = exclusive
    ? "Комплексное сопровождение по договору. Комбо-набор сохранён для сравнения."
    : "Выберите одну или несколько услуг.";
  for (const item of tariffCatalog[selectedSide]) {
    const id = slug(item);
    $("price-" + id).textContent = amount(p, p.price(item));
    const check = $("pick-" + id);
    check.checked = state.picks[selectedSide].includes(id);
    check.closest(".service").classList.toggle("selected", check.checked);
  }
  for (const group of $("groups").children) {
    const checks = [...group.querySelectorAll("input")];
    group.querySelector(".gcount").textContent =
      checks.filter((c) => c.checked).length + " / " + checks.length;
  }
  $("total-label").textContent = sides.map((s) => names[s] + " · " + planName(s)).join(" / ");
  $("total").textContent = $("dock-total").textContent = $("result-amount").textContent = total();
  $("combo-total").textContent = $("result-combo").textContent = total("combo");
  $("exclusive-total").textContent = $("result-ex").textContent = total("exclusive");
  const count = sides.reduce((n, s) => n + (state.plan[s] === "combo" ? state.picks[s].length : 0), 0);
  $("dock-count").textContent =
    count + " услуг выбрано" + (sides.some((s) => state.plan[s] === "exclusive") ? " · Эксклюзив" : "");
  $("summary-note").textContent = summaryNote(parts, count);
  selectionLines($("lines"), parts);
  selectionLines($("result-lines"), parts);
  recommend(p);
  $("status").textContent = "";
  $("share-status").textContent = "";
  refreshDraft($("estimate-form"), report());
}
function changeSide() {
  renderGroups();
  save();
  update();
}
for (const b of document.querySelectorAll("[data-role]"))
  b.onclick = () => {
    state.role = b.dataset.role;
    if (state.role !== "both") state.side = state.role;
    changeSide();
  };
for (const b of document.querySelectorAll("[data-side]"))
  b.onclick = () => {
    state.side = b.dataset.side;
    changeSide();
  };
function setPlan(value) {
  state.plan[state.side] = value;
  save();
  update();
}
for (const b of document.querySelectorAll("[data-plan]")) b.onclick = () => setPlan(b.dataset.plan);
$("back-combo").onclick = () => setPlan("combo");
for (const side of ["sell", "buy"]) {
  const field = $(side);
  if ((!shared || sharedError) && !state.budget[side]) state.budget[side] = field.defaultValue;
  const budget = tariffStore.price(state.budget[side]);
  field.value = budget ? budget.toLocaleString("ru-RU") : "";
  field.oninput = () => {
    setBudget(field, side);
    update();
  };
}
$("reset").onclick = () => {
  for (const s of ["sell", "buy"]) {
    state.picks[s] = [];
    state.plan[s] = "combo";
  }
  save();
  update();
};
$("request").onclick = $("dock-open").onclick = () => $("request-dialog").showModal();
$("close").onclick = $("edit-estimate").onclick = () => $("request-dialog").close();
$("send-estimate").onclick = () => {
  $("request-dialog").close();
  $("lead-total").textContent = total();
  $("lead-count").textContent = $("total-label").textContent;
  $("lead-dialog").showModal();
};
$("lead-close").onclick = () => $("lead-dialog").close();
$("lead-back").onclick = () => {
  $("lead-dialog").close();
  $("request-dialog").showModal();
};
bindMail($("estimate-form"), report);
bindMail($("general-form"), () => "Консультация по сделке");
function preparePrintSheet() {
  let sheet = $("print-sheet");
  if (!sheet) {
    sheet = node("section");
    sheet.id = "print-sheet";
    document.body.append(sheet);
  }
  sheet.replaceChildren(
    node("p", "КВАРТИРЫ САНКТ-ПЕТЕРБУРГА", "print-brand"),
    node("h1", "Ваш персональный расчёт"),
    node("p", new Date().toLocaleDateString("ru-RU") + " · Предварительный расчёт"),
  );
  for (const side of activeSides()) {
    const part = estimate(side);
    sheet.append(node("h2", names[side] + " · " + amount(part, part.budget)), node("p", planName(side)));
    if (state.plan[side] === "combo")
      for (const item of part.items) {
        const row = node("div", "", "print-row");
        row.append(node("span", item.title), node("b", amount(part, part.price(item))));
        sheet.append(row);
      }
    sheet.append(node("p", "Подытог: " + amount(part), "print-subtotal"));
  }
  const summary = node("div", "", "print-summary");
  summary.append(
    node("div", "Общая стоимость: " + total(), "print-total"),
    node("p", "Комбо: " + total("combo") + " · Эксклюзив: " + total("exclusive")),
    node("p", "Объём услуг в тарифах различается. Цены демонстрационные и требуют утверждения."),
    node(
      "p",
      "Расчёт носит информационный характер и не является публичной офертой. Окончательную стоимость и состав услуг стороны согласуют при заключении договора.",
      "print-disclaimer",
    ),
    node("p", "8 (812) 200-46-00 · kvartiry-peterburg.ru"),
  );
  sheet.append(summary);
}
window.addEventListener("beforeprint", preparePrintSheet);
$("download").onclick = $("dialog-download").onclick = () => window.print();
$("copy").onclick = $("dialog-share").onclick = async () => {
  const url = new URL(location.href);
  url.hash = new URLSearchParams({ tariff: JSON.stringify(state) });
  try {
    if (navigator.share) await navigator.share({ title: "Мой комбо-тариф", url: url.href });
    else {
      await navigator.clipboard.writeText(url.href);
      const feedback = $("request-dialog").open ? $("share-status") : $("status");
      feedback.textContent = "Ссылка на расчёт скопирована.";
    }
  } catch (error) {
    if (error.name !== "AbortError") window.prompt("Ссылка на расчёт", url.href);
  }
};
$("play-guide").onclick = () => {
  $("play-guide").hidden = true;
  $("tariff-video").hidden = false;
  $("tariff-video")
    .play()
    .catch(() => {
      $("video-error").hidden = false;
    });
};
function syncDock() {
  const rect = $("builder").getBoundingClientRect();
  document
    .querySelector(".mobile-dock")
    .classList.toggle("dock-hidden", rect.top > innerHeight - 100 || rect.bottom < 90);
}
window.addEventListener("scroll", syncDock, { passive: true });
window.addEventListener("resize", syncDock);
save();
renderGroups();
update();
syncDock();

if (sharedError) $("status").textContent = "Не удалось открыть расчёт по ссылке.";
