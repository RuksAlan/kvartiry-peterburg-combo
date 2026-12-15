"use strict";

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
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
