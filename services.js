"use strict";

const query = new URLSearchParams(location.search);
const k = query.get("side") === "buy" ? "buy" : "sell";
const serviceId = query.get("service");
const item = tariffCatalog[k].find((m) => slug(m) === serviceId);
const urlFor = (id, side) => "services.html?" + new URLSearchParams({ side, service: id });
const info = (id, side) => {
  const entry = tariffCatalog[side].find((m) => slug(m) === id);
  const title = entry.title;
  return {
    ...serviceDescriptions[id],
    title,
    headline: title,
    kind:
      id === "yuridicheskaya-ekspertiza1"
        ? "expertise"
        : id === "ekspress-proverka-obekta"
          ? "express"
          : "full",
  };
};
function breadcrumbs(title) {
  const nav = $("service-breadcrumbs").content.firstElementChild.cloneNode(true);
  const list = nav.querySelector("ol");
  function add(text, href) {
    const part = node("li");
    if (href) {
      const link = node("a", text);
      link.href = href;
      part.append(link);
    } else {
      part.textContent = text;
      part.setAttribute("aria-current", "page");
    }
    list.append(part);
  }
  if (title) add("Услуги комбо-тарифа", "services.html");
  add(title || "Услуги комбо-тарифа");
  return nav;
}

function directory() {
  const page = $("service-page");
  const backRow = node("div", "", "wrap sp-top");
  const back = node("a", "← Вернуться в калькулятор", "sp-back");
  back.href = "index.html#builder";
  backRow.append(back);
  const section = node("section", "", "sp-section");
  const wrap = node("div", "", "wrap");
  section.append(wrap);
  page.append(breadcrumbs(), backRow, section);
  const pages = new Set(Object.values(tariffCatalog).flat().map(slug));
  const count = tariffCatalog.sell.length + tariffCatalog.buy.length;
  wrap.append(
    node("div", "Каталог услуг", "eyebrow"),
    node("h1", "Услуги комбо-тарифа"),
    node(
      "p",
      pages.size +
        " страницы с подробным описанием · " +
        count +
        " тарифных позиций. Выберите услугу, чтобы ознакомиться с её составом и рассчитать стоимость.",
      "sp-lead",
    ),
  );
  for (const side of ["sell", "buy"]) {
    const heading = node(
      "h2",
      side === "sell" ? "Услуги для продавца" : "Услуги для покупателя",
      "directory-heading",
    );
    heading.id = side + "-services";
    wrap.append(heading);
    stages[side].forEach((phase, index) => {
      const grid = node("div", "", "directory-grid");
      for (const m of tariffCatalog[side].filter((i) => i.phase === index)) {
        const card = node("a", "", "directory-card");
        card.href = tariffStore.url(side, m);
        const chosen =
          activeSides().includes(side) &&
          (state.plan[side] === "exclusive" || state.picks[side].includes(slug(m)));
        card.classList.toggle("is-selected", chosen);
        card.append(
          node("strong", m.title),
          node("span", m.description),
          node("b", chosen ? "В вашем тарифе · Подробнее →" : "Открыть страницу →"),
        );
        grid.append(card);
      }
      wrap.append(node("h3", phase, "directory-phase"), grid);
    });
  }
  const contact = $("directory-apply").content.cloneNode(true);
  contact.querySelector("#apply").hidden = true;
  page.append(contact);
  for (const link of document.querySelectorAll('a[href="#apply"]')) {
    link.setAttribute("data-callback", "");
  }
  bindMail($("general-form"), () => "Консультация по услугам агентства");
}
const relatedServices = {
  "ekspress-proverka-obekta": ["yuridicheskaya-ekspertiza1", "bronirovanie-i-algoritm-sdelki"],
  "yuridicheskaya-ekspertiza1": ["ekspress-proverka-obekta", "proekt-dogovora-kupli-prodazhi"],
  "reklamnaya-kampaniya": ["foto-video-planirovka", "koll-czentr-prodavcza"],
  "foto-video-planirovka": ["reklamnaya-kampaniya", "koll-czentr-prodavcza"],
  "bronirovanie-i-algoritm-sdelki": [
    "sdelka-dogovor-finansovye-raschety-registracziya",
    "podgotovka-k-sdelke-s-dopolnitelnymi-parametrami",
  ],
  "sdelka-dogovor-finansovye-raschety-registracziya": ["akt-priema-peredachi", "slozhnye-usloviya-sdelki"],
};
function recommendations(item, side) {
  const catalog = tariffCatalog[side];
  const preferred = relatedServices[slug(item)] || [];
  const preferredItems = preferred.map((id) => catalog.find((entry) => slug(entry) === id)).filter(Boolean);
  const samePhase = catalog.filter((entry) => entry.phase === item.phase);
  return [...new Set([...preferredItems, ...samePhase, ...catalog])]
    .filter((entry) => entry !== item)
    .slice(0, 2);
}
function details() {
  const m = item,
    slug = serviceId,
    d = info(slug, k),
    source = m.link;
  const routeFor = urlFor;
  const others = recommendations(m, k);
  const scope = ["sell", "buy"].every((side) => tariffCatalog[side].some((i) => tariffStore.slug(i) === slug))
    ? '<div class="sp-context">' +
      ["sell", "buy"]
        .map(
          (side) =>
            '<a class="btn" aria-current="' +
            (side === k ? "page" : "false") +
            '" href="' +
            routeFor(slug, side) +
            '">' +
            names[side] +
            "</a>",
        )
        .join("") +
      "</div>"
    : "";
  document.title = d.title + " — Услуги комбо-тарифа";
  $("service-page").innerHTML = `
    <div class="wrap sp-top sp-breadcrumb"><a class="sp-back" href="index.html#builder">← Вернуться к моему расчёту</a><a class="sp-back" href="services.html">Услуги комбо-тарифа →</a></div>
    <section class="sp-hero">
    <div class="wrap sp-hero-grid">
    <div>
    <div class="eyebrow">Комбо-тариф · ${names[k]}</div><h1>${d.title}</h1><p class="sp-lead"><strong>${d.headline === d.title ? "" : d.headline}</strong>${d.headline === d.title ? "" : "<br>"}${d.lead}</p>
    <div class="sp-price" id="sp-hero-price">—</div><p class="sp-note">Предварительный тариф · требуется сверка</p>
    <div class="sp-actions"><button class="btn primary" id="sp-order">Заказать услугу</button><button class="btn" id="sp-add-top">Добавить в комбо-тариф</button></div><p class="sp-status" id="sp-picked"></p></div>
    <div><a class="sp-video" href="${source}" target="_blank" rel="noopener"><span class="play-circle">▶</span><strong>${d.video || "Видео об услуге"}</strong><span class="sp-note">Посмотреть существующее видео на сайте агентства ↗</span></a>${
      d.times
        ? `
    <details class="sp-chapters"><summary>Темы видео</summary><ul class="sp-time">${d.times.map((t) => `<li><b>${t[0]}</b>${t[1]}</li>`).join("")}</ul></details>`
        : ""
    }</div></div></section>
    <section class="sp-section">
    <div class="wrap sp-two">
    <div>
    <div class="eyebrow">Когда нужна услуга</div>
    <h2>В каких ситуациях это полезно</h2><p>${d.lead}</p></div>
    <div class="sp-result"><ul>${d.situations.map((x) => `<li>${x}</li>`).join("")}</ul></div></div></section>
    <section class="sp-section">
    <div class="wrap">
    <div class="eyebrow">Состав услуги</div>
    <h2>Что входит в стоимость</h2>
    <div class="sp-grid">${d.details
      .map(
        (x, n) => `
    <article class="sp-card">
    <div class="sp-number">0${n + 1}</div><h3>${x[0]}</h3>${x[1] ? `<p>${x[1]}</p>` : ""}</article>`,
      )
      .join("")}</div>
    <div class="sp-limit full-limit"><h3>Важные условия и ограничения</h3><p>${d.limit}</p></div></div></section>
    <section class="sp-section">
    <div class="wrap sp-two">
    <div>
    <div class="eyebrow">Результат</div>
    <h2>Что вы получите</h2><p class="full-result">${d.result}</p></div>
    <div class="sp-result"><h3>Ключевые составляющие</h3><ul>${d.details.map(([title]) => `<li>${title}</li>`).join("")}</ul></div></div></section>
    <section class="sp-section" id="sp-calc">
    <div class="wrap sp-two">
    <div>
    <div class="eyebrow">Комбо-тариф</div>
    <h2>Рассчитайте стоимость услуги</h2><p>Добавьте этот модуль в свой расчёт или оставьте заявку на отдельную услугу.</p>${scope}<p class="sp-note">Цены из демонстрационной матрицы, не оферта.</p></div>
    <div class="sp-card"><label class="sp-input">Стоимость ${k === "sell" ? "продаваемого" : "покупаемого"} объекта, ₽<input id="sp-budget" inputmode="numeric" placeholder="Например, 12 000 000" maxlength="19"></label><p class="sp-note">Предварительная стоимость модуля</p>
    <div class="sp-amount" id="sp-price-live">—</div><p class="sp-note" id="sp-total-live"></p><button class="btn primary" id="sp-add">Добавить в комбо-тариф</button><p class="sp-status" id="sp-message" role="status"></p></div></div></section>${
      d.kind === "expertise" || d.kind === "express"
        ? `
    <section class="sp-section">
    <div class="wrap">
    <h2>Два уровня проверки квартиры</h2>
    <div class="sp-comparison">${["ekspress-proverka-obekta", "yuridicheskaya-ekspertiza1"]
      .map((x) => {
        const other = info(x, "buy");
        return `
    <article class="sp-card ${slug === x ? "current" : ""}">
    <div class="sp-compare-label">${slug === x ? "Вы на этой странице" : "Другой объём проверки"}</div><h3>${other.title}</h3><p>${other.lead}</p>${slug !== x ? `<a class="btn related-link" href="${routeFor(x, "buy")}">Подробнее →</a>` : ""}</article>`;
      })
      .join("")}</div></div></section>`
        : ""
    }
    <section class="sp-section">
    <div class="wrap">
    <h2>Как правило, с этой услугой берут</h2>
    <div class="sp-comparison">${others
      .map((other) => {
        const x = tariffStore.slug(other);
        return `
    <article class="sp-card"><h3>${other.title}</h3><p>${other.description}</p><a class="btn related-link" href="${routeFor(x, k)}">Подробнее →</a></article>`;
      })
      .join("")}</div></div></section>
    <section class="sp-section sp-faq" id="faq">
      <div class="wrap">
        <h2>Вопросы об услуге</h2>
        ${d.faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}
      </div>
    </section>
    <section class="sp-section" id="apply">
    <div class="wrap sp-two" id="sp-apply">
    <div>
    <div class="eyebrow">Квартиры Санкт-Петербурга</div>
    <h2>Оставить заявку</h2><p>Обсудите вашу задачу со специалистом агентства.</p><a class="sp-back" href="services.html">Услуги комбо-тарифа →</a></div>
    <form class="panel lead-form" id="sp-form">
    <div class="sp-form-sum">${m.title}
    <div id="sp-form-price">Стоимость уточняется</div></div><label>Ваше имя<input name="name" autocomplete="name" required placeholder="Как к вам обращаться?"></label><label>Телефон<input name="phone" type="tel" autocomplete="tel" required placeholder="+7 (___) ___-__-__"></label><label>Комментарий (необязательно)<textarea name="comment" rows="3"></textarea></label><p class="sp-submit-note">Откроется черновик письма в агентство.</p><button class="btn primary" type="submit">Открыть письмо в агентство</button>
    <div class="form-status" role="status"></div></form></div></section>`;

  $("service-page").prepend(breadcrumbs(d.title));
  // A trial amount only becomes part of the shared calculation on Add.
  const budget = tariffStore.price(state.budget[k]) || (k === "sell" ? 12000000 : 15000000);
  const field = $("sp-budget");
  field.value = budget.toLocaleString("ru-RU");
  function selectionRole() {
    if (activeSides().includes(k)) return state.role;
    return state.budget[state.role] ||
      state.picks[state.role].length ||
      state.plan[state.role] === "exclusive"
      ? "both"
      : k;
  }
  function preview() {
    const paired = selectionRole() === "both";
    const budget = tariffStore.price(field.value);
    if (budget) return format(tariffStore.cost(m, tariffStore.band(budget), paired));
    const knownPrices = (paired && m.pairedPrices ? m.pairedPrices : m.prices).filter(Number.isFinite);
    return knownPrices.length ? "от " + format(Math.min(...knownPrices)) : "Уточнить";
  }
  const serviceReport = () =>
    "Услуга: " +
    m.title +
    "\n" +
    (selectionRole() === "both" ? "Продать и купить · " : "") +
    names[k] +
    " · стоимость объекта: " +
    (field.value || "Уточнить") +
    "\nПредварительная стоимость: " +
    preview();
  function refresh() {
    const price = preview();
    for (const id of ["sp-hero-price", "sp-price-live", "sp-dock-price"]) $(id).textContent = price;
    $("sp-form-price").textContent = price === "Уточнить" ? price : price + " · предварительно";
    $("sp-total-live").textContent = "Текущий расчёт: " + total();
    const exclusive = state.plan[k] === "exclusive";
    const selected = state.picks[k].includes(slug);
    $("sp-picked").textContent = exclusive
      ? "Услуга входит в эксклюзив."
      : selected
        ? "✓ Услуга уже в вашем расчёте"
        : "";
    $("sp-add").textContent = $("sp-add-top").textContent = exclusive
      ? "Выбрать комбо и добавить"
      : selected
        ? "Убрать из комбо-тарифа"
        : "Добавить в комбо-тариф";
    refreshDraft($("sp-form"), serviceReport());
  }
  field.oninput = () => {
    $("sp-message").textContent = "";
    const digits = field.value.replace(/\D/g, "").slice(0, 15);
    field.value = digits ? Number(digits).toLocaleString("ru-RU") : "";
    refresh();
  };
  $("sp-add").onclick = $("sp-add-top").onclick = () => {
    const removing = state.plan[k] === "combo" && state.picks[k].includes(slug);
    if (!removing && !tariffStore.price(field.value)) {
      $("sp-message").textContent = "Укажите стоимость объекта для расчёта.";
      field.focus();
      return;
    }
    state.role = selectionRole();
    if (!removing) state.budget[k] = field.value;
    state.side = k;
    if (state.plan[k] === "exclusive") {
      if (!state.picks[k].includes(slug)) state.picks[k].push(slug);
      state.plan[k] = "combo";
    } else toggleItem(k, m);
    save();
    refresh();
    $("sp-message").textContent = state.picks[k].includes(slug)
      ? "Услуга добавлена. Ваш расчёт сохранён."
      : "Услуга удалена. Остальной набор сохранён.";
  };
  $("sp-order").onclick = $("sp-dock-order").onclick = () => {
    $("sp-apply").scrollIntoView();
    $("sp-form").elements.name.focus({ preventScroll: true });
  };
  $("sp-dock-label").textContent = "Предварительная стоимость";
  $("sp-dock").hidden = false;
  bindMail($("sp-form"), serviceReport);
  refresh();
}
if (item) details();
else directory();
