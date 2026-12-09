"use strict";

const tariffBuilder = (() => {
  const get = id => document.getElementById(id);
  const names = { sell: "Продажа", buy: "Покупка" };
  const { phases, format, sum } = tariffStore;
  const plan = { sell: "combo", buy: "combo" };
  const picks = { sell: new Set(), buy: new Set() };
  const editedBudgets = new Set();
  let role = "sell";
  let side = "sell";

  function persist() {
    const budget = {};
    const chosen = {};
    for (const key of ["sell", "buy"]) {
      budget[key] = get(key + "-budget").value;
      chosen[key] = [...picks[key]].map(i => tariffStore.slug(tariffCatalog[key][i]));
    }
    tariffStore.save({ role, side, budget, plan, picks: chosen });
  }

  function restore() {
    const saved = tariffStore.read();
    role = saved.role;
    side = saved.side;
    for (const key of ["sell", "buy"]) {
      get(key + "-budget").value = saved.budget[key];
      plan[key] = saved.plan[key];
      picks[key].clear();
      tariffCatalog[key].forEach((item, index) => {
        if (saved.picks[key].includes(tariffStore.slug(item))) picks[key].add(index);
      });
    }
    document.querySelector('[name="deal-role"][value="' + role + '"]').checked = true;
    renderServices();
    update();
  }

  function estimate(key) {
    const price = tariffStore.price(get(key + "-budget").value);
    const band = tariffStore.band(price);
    const paired = role === "both";
    const rateKey = paired ? (key === "sell" ? "pairedSell" : "pairedBuy") : key;
    const [percent, minimum] = exclusiveRates[rateKey][band];
    const exclusive = Math.round(Math.max(price * percent / 100, minimum));
    const full = plan[key] === "exclusive";
    const services = tariffCatalog[key].map((item, i) => ({
      ...item,
      cost: tariffStore.cost(item, band, paired),
      selected: full || picks[key].has(i)
    }));
    const selected = services.filter(service => service.selected);
    const combo = sum(selected.map(item => item.cost));
    return { key, price, percent, minimum, exclusive, full, services, selected, combo, total: full ? exclusive : combo };
  }
  const estimates = () => (role === "both" ? ["sell", "buy"] : [role]).map(estimate);
  const planName = part => part.full ? "Эксклюзив" : "Комбо";

  function renderServices() {
    const groups = phases[side].map((title, phase) => {
      const group = document.createElement("details");
      group.className = "service-group";
      group.open = phase === 0;
      group.innerHTML = '<summary><strong>' + title + '</strong><span class="group-count"></span></summary>';
      tariffCatalog[side].forEach((item, index) => {
        if (item.phase !== phase) return;
        const row = document.createElement("div");
        row.className = "service-row";
        const hintId = "service-hint-" + side + "-" + index;
        row.innerHTML = `
          <label><input type="checkbox" value="${index}" aria-describedby="${hintId}"><span>${item.title}</span><b class="service-included" hidden>Включено</b></label>
          <a class="service-link" href="${tariffStore.url(side, item)}" aria-label="Подробнее об услуге: ${item.title}">Подробнее <span aria-hidden="true">→</span></a>
          <div class="service-hint"><p id="${hintId}">${item.description}</p></div>`;
        group.append(row);
      });
      return group;
    });
    get("service-groups").replaceChildren(...groups);
  }

  function update() {
    const parts = estimates();
    const current = parts.find(part => part.key === side);
    const valid = parts.every(part => part.price > 0);
    get("service-groups").classList.toggle("is-exclusive", current.full);
    get("tariff-summary").classList.toggle("is-exclusive", parts.some(part => part.full));
    get("tariff-sides").hidden = role !== "both";
    get("plan-label").textContent = role === "both" ? "Формат сопровождения · " + names[side].toLowerCase() : "Формат сопровождения";
    for (const key of ["sell", "buy"]) {
      get(key + "-property").hidden = role !== "both" && role !== key;
      const invalid = editedBudgets.has(key) && parts.some(part => part.key === key && !part.price);
      get(key + "-error").hidden = !invalid;
      get(key + "-budget").setAttribute("aria-invalid", invalid);
    }
    document.querySelectorAll("[data-side]").forEach(button => button.setAttribute("aria-pressed", button.dataset.side === side));
    document.querySelectorAll("[name='tariff-plan']").forEach(input => { input.checked = input.value === plan[side]; });
    get("service-groups").querySelectorAll("input").forEach(input => {
      const item = current.services[Number(input.value)];
      input.checked = item.selected;
      input.disabled = current.full;
      input.closest("label").querySelector(".service-included").hidden = !current.full;
    });
    get("service-groups").querySelectorAll(".group-count").forEach((el, index) => {
      const services = current.services.filter(item => item.phase === index);
      el.textContent = services.filter(item => item.selected).length + " / " + services.length;
    });
    const count = parts.reduce((n, part) => n + part.selected.length, 0);
    const totalLabel = field => valid ? format(sum(parts.map(part => part[field]))) : "—";
    get("tariff-description").textContent = parts.map(part => names[part.key] + " · " + planName(part)).join(" / ");
    get("tariff-total").textContent = totalLabel("total");
    get("mobile-tariff-price").textContent = totalLabel("total");
    get("combo-total").textContent = totalLabel("combo");
    get("exclusive-total").textContent = totalLabel("exclusive");
    get("tariff-note").textContent = !valid ? "Для расчёта укажите стоимость " + (role === "both" ? "обоих объектов." : role === "sell" ? "продажи." : "покупки.") : !count ? "Отметьте нужные услуги или выберите полное сопровождение." : "Услуг в расчёте: " + count + ". Эксперт уточнит условия перед договором.";
    if (valid && parts.some(part => part.total === null)) {
      get("tariff-note").textContent = "Стоимость одной из выбранных услуг уточнит эксперт. Она включена в заявку.";
    }
    get("exclusive-info").hidden = !current.full;
    get("tariff-apply").textContent = count ? "Включить тариф в заявку" : "Обсудить сопровождение";
    get("tariff-selection").hidden = !count;
    get("tariff-lines").replaceChildren(...parts.filter(part => part.selected.length).map(part => {
      const section = document.createElement("div");
      const heading = document.createElement("b");
      heading.textContent = names[part.key] + " · " + (part.price ? format(part.total) : "—");
      section.append(heading);
      if (part.full) {
        const note = document.createElement("p");
        note.textContent = part.price ? "Все услуги. Комиссия " + part.percent.toLocaleString("ru-RU") + "%, минимум " + format(part.minimum) + "." : "Все услуги включены. Укажите стоимость объекта для расчёта комиссии.";
        section.append(note);
      } else {
        const ul = document.createElement("ul");
        for (const item of part.selected) {
          const li = document.createElement("li");
          const label = document.createElement("span");
          label.textContent = item.title;
          const price = document.createElement("b");
          price.textContent = part.price ? format(item.cost) : "—";
          li.append(label, price);
          ul.append(li);
        }
        section.append(ul);
      }
      return section;
    }));
  }
  function setRole(value) {
    const nextSide = value === "both" ? side : value;
    const changedSide = side !== nextSide;
    role = value;
    side = nextSide;
    document.querySelector('[name="deal-role"][value="' + role + '"]').checked = true;
    persist();
    if (changedSide) renderServices();
    update();
  }
  function notify() {
    persist();
    document.dispatchEvent(new CustomEvent("tariffchange", { detail: role }));
  }
  get("tariff-roles").addEventListener("change", event => { setRole(event.target.value); notify(); });
  get("tariff-sides").addEventListener("click", event => {
    const button = event.target.closest("[data-side]");
    if (!button || side === button.dataset.side) return;
    side = button.dataset.side;
    persist();
    renderServices();
    update();
  });
  document.querySelectorAll("[name='tariff-plan']").forEach(input => input.addEventListener("change", () => {
    plan[side] = input.value;
    update();
    notify();
  }));
  get("service-groups").addEventListener("change", event => {
    const index = Number(event.target.value);
    if (event.target.checked) picks[side].add(index);
    else picks[side].delete(index);
    update();
    notify();
  });
  for (const key of ["sell", "buy"]) {
    const input = get(key + "-budget");
    input.addEventListener("input", () => {
      editedBudgets.add(key);
      update();
      notify();
    });
    input.addEventListener("blur", () => {
      const { price } = estimate(key);
      if (price) input.value = price.toLocaleString("ru-RU");
    });
  }
  get("tariff-apply").addEventListener("click", event => {
    const missing = estimates().find(part => !part.price);
    if (missing) {
      event.preventDefault();
      editedBudgets.add(missing.key);
      update();
      get(missing.key + "-budget").focus();
    } else notify();
  });
  restore();
  window.addEventListener("pageshow", event => {
    if (event.persisted) { restore(); notify(); }
  });
  return {
    setRole,
    get role() { return role; },
    matchesPurchase(value) { return role !== "sell" && estimate("buy").price === value; },
    summary() {
      const parts = estimates();
      if (!parts.some(part => part.selected.length)) return [];
      const rows = parts.map(part => {
        const budget = part.price ? format(part.price) : "стоимость уточнить";
        const amount = part.price ? format(part.total) : "сумма уточняется";
        const items = part.full ? ["Все услуги включены"] : part.selected.map(item => item.cost === null ? item.title + " — Уточнить" : item.title);
        return { title: names[part.key] + " · " + planName(part), value: amount, detail: "Стоимость объекта " + budget, items: items.length ? items : ["Услуги не выбраны"] };
      });
      if (parts.every(part => part.price)) rows.push({ title: "Итого за сопровождение", value: format(sum(parts.map(part => part.total))) });
      return rows;
    }
  };
})();
