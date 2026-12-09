"use strict";

const shared = new URLSearchParams(location.hash.slice(1)).get("tariff");
if (shared) {
  try {
    Object.assign(state, tariffStore.read(JSON.parse(shared)));
    save();
    history.replaceState(null, "", "#builder");
  } catch {}
}
if (location.hash === "#tariff") location.replace("#builder");
const opened = { sell: [true, false, false], buy: [true, false, false] };
function renderGroups() {
  const side = state.side;
  $("groups").replaceChildren(...stages[side].map((title, phase) => {
    const group = node("details", "", "group");
    group.open = opened[side][phase];
    group.ontoggle = () => { opened[side][phase] = group.open; };
    const summary = node("summary");
    summary.append(node("span", "0" + (phase + 1), "step"), node("strong", title), node("span", "", "gcount"));
    group.append(summary);
    tariffCatalog[side].filter(item => item.phase === phase).forEach(item => {
      const row = node("div", "", "service");
      const label = node("label");
      const check = node("input");
      check.type = "checkbox";
      check.value = slug(item);
      check.onchange = () => { toggleItem(side, item); save(); update(); };
      label.append(check, node("span", item.title));
      const link = node("a", "Подробнее →", "more");
      link.href = tariffStore.url(side, item);
      row.append(label, node("p", item.description, "description"), link);
      group.append(row);
    });
    return group;
  }));
}
function selectionLines(container) {
  container.replaceChildren();
  for (const side of activeSides()) {
    const part = estimate(side);
    container.append(node("h4", names[side] + " · " + (part.budget ? format(part.total) : "—")));
    if (state.plan[side] === "exclusive") {
      container.append(node("p", "Эксклюзив · " + part.percent.toLocaleString("ru-RU") + "%, минимум " + format(part.minimum)));
      continue;
    }
    if (!part.items.length) container.append(node("p", "Услуги пока не выбраны."));
    for (const item of part.items) {
      const row = node("div", "", "line");
      const remove = node("button", "×", "remove");
      remove.setAttribute("aria-label", "Убрать " + item.title);
      remove.onclick = () => { toggleItem(side, item); save(); update(); };
      row.append(node("span", item.title), node("b", part.budget ? format(part.price(item)) : "—"), remove);
      container.append(row);
    }
  }
}
function report() {
  const lines = ["Предварительный расчёт"];
  for (const side of activeSides()) {
    const p = estimate(side);
    lines.push(names[side] + " · " + planName(side), "Стоимость объекта: " + (p.budget ? format(p.budget) : "Уточнить"));
    if (state.plan[side] === "combo") p.items.forEach(i => lines.push(i.title + " — " + format(p.price(i))));
    lines.push("Подытог: " + (p.budget ? format(p.total) : "—"));
  }
  return [...lines, "Итого за сопровождение: " + total()].join("\n");
}
function recommend() {
  const side = state.side;
  const [from, to] = side === "sell" ? [2,3] : [3,7];
  const items = tariffCatalog[side], picks = state.picks[side];
  const box = $("recommend");
  box.hidden = state.plan[side] !== "combo" || !picks.includes(slug(items[from])) || picks.includes(slug(items[to]));
  if (box.hidden) return;
  const add = node("button", "Добавить в расчёт", "btn");
  add.onclick = () => { toggleItem(side, items[to]); save(); update(); };
  box.replaceChildren(node("h3", items[to].title), node("p", items[to].description), add);
}
function update() {
  const sides = activeSides(), selectedSide = state.side, p = estimate(selectedSide);
  const exclusive = state.plan[selectedSide] === "exclusive";
  for (const side of ["sell","buy"]) {
    $("budget-" + side).hidden = !sides.includes(side);
    const part = estimate(side);
    $("side-" + side).textContent = planName(side) + " · " + (part.budget ? format(part.total) : "—");
  }
  $("budgets").classList.toggle("one", sides.length === 1);
  $("sides").hidden = sides.length === 1;
  for (const [key,value] of [["role",state.role],["side",selectedSide],["plan",state.plan[selectedSide]]]) {
    document.querySelectorAll("[data-" + key + "]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset[key] === value)));
  }
  $("plan-label").textContent = "Формат сопровождения" + (sides.length > 1 ? " · " + names[selectedSide].toLowerCase() : "");
  $("builder").classList.toggle("editing-exclusive", exclusive);
  for (const card of document.querySelectorAll("[data-format]")) {
    card.classList.toggle("selected-format", card.dataset.format === state.plan[selectedSide]);
  }
  $("groups").hidden = exclusive;
  $("exclusive-info").hidden = !exclusive;
  $("summary").classList.toggle("is-exclusive", sides.some(s => state.plan[s] === "exclusive"));
  $("exclusive-side-amount").textContent = p.budget ? format(p.exclusive) : "—";
  $("exclusive-side-rate").textContent = p.percent.toLocaleString("ru-RU") + "% от стоимости объекта · минимум " + format(p.minimum);
  $("plan-note").textContent = exclusive ? "Ваш выбор отдельных услуг сохранён." : "Выберите одну или несколько услуг.";
  for (const group of $("groups").children) {
    const checks = [...group.querySelectorAll("input")];
    checks.forEach(c => { c.checked = state.picks[selectedSide].includes(c.value); });
    group.querySelector(".gcount").textContent = checks.filter(c => c.checked).length + " / " + checks.length;
  }
  $("total-label").textContent = sides.map(s => names[s] + " · " + planName(s)).join(" / ");
  $("total").textContent = $("dock-total").textContent = $("result-amount").textContent = total();
  $("combo-total").textContent = $("result-combo").textContent = total("combo");
  $("exclusive-total").textContent = $("result-ex").textContent = total("exclusive");
  const count = sides.reduce((n,s) => n + (state.plan[s] === "combo" ? state.picks[s].length : 0), 0);
  $("dock-count").textContent = "Выбрано услуг: " + count + (sides.some(s => state.plan[s] === "exclusive") ? " · Эксклюзив" : "");
  $("summary-note").textContent = total() === "—" ? "Введите стоимость каждого объекта для расчёта." : total() === "Уточнить" ? "Цену выбранной услуги подтвердит эксперт." : "Состав вашего сопровождения указан ниже.";
  selectionLines($("lines"));
  selectionLines($("result-lines"));
  recommend();
  refreshDraft($("estimate-form"), report());
}
function changeSide() { renderGroups(); save(); update(); }
for (const b of document.querySelectorAll("[data-role]")) b.onclick = () => {
  state.role = b.dataset.role;
  if (state.role !== "both") state.side = state.role;
  changeSide();
};
for (const b of document.querySelectorAll("[data-side]")) b.onclick = () => { state.side = b.dataset.side; changeSide(); };
function setPlan(value) { state.plan[state.side] = value; save(); update(); }
for (const b of document.querySelectorAll("[data-plan]")) b.onclick = () => setPlan(b.dataset.plan);
$("back-combo").onclick = () => setPlan("combo");
for (const side of ["sell","buy"]) {
  $(side).value = state.budget[side];
  $(side).oninput = () => { setBudget($(side), side); update(); };
}
$("reset").onclick = () => {
  for (const s of ["sell","buy"]) { state.picks[s] = []; state.plan[s] = "combo"; }
  save(); update();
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
$("lead-back").onclick = () => { $("lead-dialog").close(); $("request-dialog").showModal(); };
bindMail($("estimate-form"), report);
bindMail($("general-form"), () => "Консультация по сделке");
$("download").onclick = $("dialog-download").onclick = () => {
  let sheet = $("print-sheet");
  if (!sheet) { sheet = node("section"); sheet.id = "print-sheet"; document.body.append(sheet); }
  sheet.replaceChildren(node("h1","Ваш персональный расчёт"), node("p",report()), node("p","Квартиры Санкт-Петербурга · 8 (812) 200-46-00"));
  window.print();
};
$("copy").onclick = $("dialog-share").onclick = async () => {
  const url = new URL(location.href);
  url.hash = new URLSearchParams({ tariff: JSON.stringify(state) });
  try {
    if (navigator.share) await navigator.share({ title: "Мой комбо-тариф", url: url.href });
    else { await navigator.clipboard.writeText(url.href); $("status").textContent = "Ссылка на расчёт скопирована."; }
  } catch (error) { if (error.name !== "AbortError") window.prompt("Ссылка на расчёт",url.href); }
};
$("play-guide").onclick = () => {
  $("play-guide").hidden = true; $("tariff-video").hidden = false;
  $("tariff-video").play().catch(() => { $("video-error").hidden = false; });
};
function syncDock() {
  const rect = $("builder").getBoundingClientRect();
  document.querySelector(".mobile-dock").classList.toggle("dock-hidden", rect.top > innerHeight - 100 || rect.bottom < 100);
}
window.addEventListener("scroll", syncDock, { passive: true });
window.addEventListener("resize", syncDock);
renderGroups(); update(); syncDock();
