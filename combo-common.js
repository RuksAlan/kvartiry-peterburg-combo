"use strict";

const $ = id => document.getElementById(id);
const names = { sell: "Продажа", buy: "Покупка" };
const stages = {
  sell: ["Ищем покупателя", "Покупатель найден, подготовка к сделке", "Сделка"],
  buy: ["Ищем объект", "Объект найден, подготовка к сделке", "Сделка"]
};
const state = tariffStore.read();
const { format, slug, sum } = tariffStore;
const save = () => tariffStore.save(state);
const activeSides = () => state.role === "both" ? ["sell", "buy"] : [state.role];
const planName = side => state.plan[side] === "exclusive" ? "Эксклюзив" : "Комбо";
function estimate(side) {
  const budget = tariffStore.price(state.budget[side]);
  const band = tariffStore.band(budget);
  const paired = state.role === "both";
  const rateKey = paired ? (side === "buy" ? "pairedBuy" : "pairedSell") : side;
  const [percent, minimum] = exclusiveRates[rateKey][band];
  const items = tariffCatalog[side].filter(item => state.picks[side].includes(slug(item)));
  const price = item => budget ? tariffStore.cost(item, band, paired) : null;
  const combo = budget ? sum(items.map(price)) : null;
  const exclusive = budget ? Math.round(Math.max(budget * percent / 100, minimum)) : null;
  return { side, budget, items, price, combo, exclusive, percent, minimum, total: state.plan[side] === "exclusive" ? exclusive : combo };
}
function total(field = "total") {
  const parts = activeSides().map(estimate);
  return parts.every(p => p.budget) ? format(sum(parts.map(p => p[field]))) : "—";
}
function node(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function toggleItem(side, item) {
  const id = slug(item);
  const picks = state.picks[side];
  state.picks[side] = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id];
}
function setBudget(input, side) {
  state.budget[side] = input.value.replace(/\D/g, "").slice(0, 15);
  input.value = state.budget[side] ? Number(state.budget[side]).toLocaleString("ru-RU") : "";
  save();
}
function bindMail(form, getReport) {
  const phone = form.elements.phone;
  phone.addEventListener("input", () => phone.setCustomValidity(""));
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!/^[+\d\s()-]+$/.test(phone.value) || !/^\d{10,15}$/.test(phone.value.replace(/\D/g, ""))) {
      phone.setCustomValidity("Проверьте номер телефона с кодом города или оператора.");
      phone.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const report = getReport();
    const body = [report, fd.get("task"), "Имя: " + fd.get("name"), "Телефон: " + phone.value, fd.get("comment")].filter(Boolean).join("\n");
    const link = node("a", "Открыть письмо ещё раз");
    link.href = "mailto:info@kvartiry-peterburg.ru?subject=" + encodeURIComponent("Заявка на сопровождение сделки") + "&body=" + encodeURIComponent(body);
    form.querySelector(".form-status").replaceChildren("Письмо подготовлено. ", link);
    form.dataset.lastReport = report;
    location.href = link.href;
  });
}
function refreshDraft(form, report) {
  if (!form.hasAttribute("data-last-report")) return;
  const changed = form.dataset.lastReport !== report;
  form.querySelector('[type="submit"]').textContent = changed ? "Открыть обновлённое письмо" : "Открыть письмо в агентство";
  if (changed) form.querySelector(".form-status").textContent = "Расчёт изменился";
}
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
