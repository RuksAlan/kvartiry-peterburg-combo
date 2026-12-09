"use strict";

const tariffStore = (() => {
  const storageKey = "kp.combo.v1";
  const sides = ["sell", "buy"];
  const slug = item => item.link.split("/").filter(Boolean).pop();
  const phases = {
    sell: ["Поиск покупателя", "Подготовка к продаже", "Сделка и передача"],
    buy: ["Поиск квартиры", "Проверка и подготовка", "Сделка и передача"]
  };
  function read(saved) {
    if (saved === undefined) {
      try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
    }
    const role = ["sell", "buy", "both"].includes(saved?.role) ? saved.role : "sell";
    const side = role === "both" ? (saved?.side === "buy" ? "buy" : "sell") : role;
    const state = { role, side, budget: {}, plan: {}, picks: {} };
    for (const k of sides) {
      state.budget[k] = typeof saved?.budget?.[k] === "string" ? saved.budget[k].slice(0, 19) : "";
      state.plan[k] = saved?.plan?.[k] === "exclusive" ? "exclusive" : "combo";
      const chosen = Array.isArray(saved?.picks?.[k]) ? saved.picks[k] : [];
      state.picks[k] = tariffCatalog[k].map(slug).filter(id => chosen.includes(id));
    }
    return state;
  }
  function save(state) {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }
  function price(raw) {
    const digits = raw.replace(/\s/g, "");
    return /^\d{1,15}$/.test(digits) ? Number(digits) : 0;
  }
  function band(amount) {
    return [1e7, 2e7, 3e7, 4e7, Infinity].findIndex(max => amount <= max);
  }
  function cost(item, index, paired) {
    return (paired && item.pairedPrices ? item.pairedPrices : item.prices)[index];
  }
  function sum(values) {
    return values.includes(null) ? null : values.reduce((total, value) => total + value, 0);
  }
  const currency = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });
  const format = value => value == null ? "Уточнить" : currency.format(value);
  function url(side, item) {
    return "services.html?" + new URLSearchParams({ side, service: slug(item) });
  }
  return { read, save, price, band, cost, sum, format, url, slug, phases };
})();
