"use strict";
(() => {
  const bridges = `<svg aria-hidden="true" viewBox="0 0 480 156" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffbf53"/><stop offset="1" stop-color="#fd7914"/></linearGradient></defs>
<circle fill="url(#sun)" cx="263" cy="83" r="67"/>
<g fill="#1b1c1f" stroke="#ffb043" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">
<path stroke="none" d="M0 107H72V92H109V100H175V96H262V106H376V89H450V104H480V156H0Z"/>
<path d="M37 106H72V93H87V86H97V93H113V105H145V97H188V107H214V100H291V107H345V96H370V90H386V80H393V90H420V100H438V106H462"/>
<path d="M238 112V89H245V75H250V60L254 50V39L258 7L261 39V50L266 60V75H271V89H278V112M248 89H268M250 75H266M250 60H266M254 49H261M258 9L265 6M256 83H260"/>
<circle cx="258" cy="68" r="3"/>
<path stroke-dasharray="1 6" stroke-width="4" d="M80 99H107M150 103H182M223 106H237M279 106H290M380 97H416M380 104H416"/>
<path d="M13 115H161L224 40L232 46L174 123H14M464 115H353L290 40L282 46L340 123H464" stroke-width="2.2"/>
<path d="M164 116L176 116L173 104L185 105L182 93L194 94L191 82L203 83L200 71L212 72L209 60L221 61L218 49M350 116L338 116L341 104L329 105L332 93L320 94L323 82L311 83L314 71L302 72L305 60L293 61L296 49" fill="none"/>
<path d="M28 130H451M48 135H148M167 135H311M202 141H269M281 141H307M218 147H246M259 147H276M325 135H399M88 142H120M50 127Q80 111 111 127M374 127Q408 111 438 127"/>
<path d="M146 129V110H168V129ZM347 129V110H369V129ZM43 115V101M41 101H45M134 115V100M132 100H136M443 115V101M441 101H445"/>
<path fill="none" d="M93 48q8-1 13 5q3-7 11-7M129 34q5-1 9 4q3-5 9-6M368 52q8-1 13 5q3-7 11-7"/>
</g></svg>`;
  const cathedral = `<svg aria-hidden="true" viewBox="0 0 480 156" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffbf53"/><stop offset="1" stop-color="#fd7914"/></linearGradient></defs>
<circle fill="url(#sun)" cx="315" cy="85" r="67"/>
<g fill="#1b1c1f" stroke="#ffb043" stroke-width="1.5" stroke-linejoin="round">
<path d="M7 126H66V111H90V99H105V91H110V99H122V111H156V97H173V86H185V95H201V103H255V114H339V99H374V81H411V93H420V110H460V126H476V156H7" stroke="none"/>
<path d="M7 126H66V111H90V99H105V91H110V99H122V111H156V97H173V86H185V95H201V103H255V114H339V99H374V81H411V93H420V110H460V126H476"/>
<path d="M223 126V88H237V77H248V69H253Q253 47 273 39V28H276L279 10L282 28H285V39Q305 47 305 69H310V77H321V88H335V126"/>
<path d="M242 126V94H316V126M236 94L279 76L322 94ZM248 69H310M253 74H305M264 69Q264 44 279 39Q294 44 294 69M279 40V69M273 39H285M248 98H310M250 100V123M259 100V123M269 100V123M279 100V123M289 100V123M299 100V123M308 100V123M235 88V125M323 88V125M232 88L237 68L242 84M317 84L321 68L326 88M183 86L179 23L175 86"/>
<path d="M40 126H459M22 131H468M69 138H175M205 139H338M270 145H307M198 145H248M346 143H415M259 151H290" />
<path stroke-width="5" stroke-dasharray="2 7" d="M74 118H150M166 106H198M165 117H217M348 116H451M377 103H415M378 91H410"/>
<path d="M102 57q7-2 12 4q2-7 11-8M131 42q6-2 10 3q2-6 10-7M399 49q6-2 10 3q3-6 10-7" fill="none"/>
</g></svg>`;
  const D = {
      buy: {
        name: "Купить",
        title: "Купить жилое или коммерческое помещение с агентством недвижимости",
        lead: "Подберем стратегию покупки.",
        cta: "Оставить заявку",
        opts: "Ищу жильё;Ищу коммерческое помещение;Уже выбрал объект",
        label: "",
        price: "",
        steps:
          "Стратегия покупки/Срок — 30 минут с момента получения необходимых сведений. Расскажем о районах и дворах, обсудим с продавцом цену в ваших интересах.;Проверка квартир/Проверяем квартиру дважды. При бронировании проверяем объект, собственников и родственников, оформляем юридический отчёт и даём рекомендации. Вторая проверка проходит перед сделкой.;Дистанционные сделки/Оформляем документы и контролируем переход права. Присутствовать на сделке лично не обязательно.;Покупка из-под залога/Помогаем снять залог при покупке квартиры.;Сертификаты и субсидии/Работаем с материнским капиталом, субсидиями, НИС и рассрочкой.;Встречная покупка/При продаже вашей недвижимости и одновременном подборе новой предусмотрена скидка на услуги.",
        faq: "Покупка недвижимости",
        video: "Купить жилое или коммерческое помещение с агентством недвижимости",
        links: "new,legal,mort,both",
      },
      sell: {
        name: "Продать",
        title: "Продажа жилой и коммерческой недвижимости",
        lead: "Проводим межрегиональные, дистанционные сделки.",
        cta: "Оставить заявку",
        opts: "Квартира или комната;Дом;Коммерческое помещение;Покупатель найден",
        label: "",
        price: "",
        steps:
          "Цена и стратегия/Проводим экспресс-анализ цены. После получения необходимых сведений готовим стратегию сделки в течение 30 минут.;Работа с покупателями/Берём на себя рекламу объекта, показы, переговоры и оформление документов. Представляем интересы продавца на каждом этапе.;Сложные ситуации/Работаем с объектами, на которые наложены запреты, аресты или обременения.;Встречная покупка и расселение/При одновременной продаже и подборе новой недвижимости предоставляем скидку на услуги.;Варианты оплаты покупки/Помогаем с оформлением при ипотеке, субсидиях, использовании материнского капитала, НИС и участии органов опеки.;Формат работы/Можно поручить нам продажу под ключ или выбрать отдельные услуги в комбо-тарифе.",
        faq: "Преимущества продажи с нами",
        video: "Продажа жилой и коммерческой недвижимости",
        links: "fast,both,legal",
      },
      give: {
        name: "Сдать",
        title: "Сдать квартиру, дом, комнату или коммерческое помещение",
        lead: "Сдать объект недвижимости на длительный срок.",
        cta: "Оставить заявку",
        opts: "Квартира;Комната;Дом;Коммерческое помещение",
        label: "Арендная плата в месяц, ₽",
        price: "0 ₽ · для собственника жилья",
        steps:
          "Подбор арендатора/Подберём арендатора, составим договор и сопроводим сделку.;Документы и условия/Проверим документы и согласуем условия с участниками сделки.;Передача объекта/Оформим договор найма и акт приёма-передачи. Зафиксируем показания счётчиков.",
        faq: "Что мы делаем",
        video: "Сдать квартиру, дом, комнату или коммерческое помещение",
        links: "plus,business",
      },
      take: {
        name: "Снять",
        title: "Снять квартиру, дом, комнату или коммерческое помещение",
        lead: "Аренда от 6 мес. и выше.",
        cta: "Оставить заявку",
        opts: "Квартира;Комната;Дом;Коммерческое помещение",
        label: "Плата в месяц, ₽",
        price: "50% месячной платы · один раз",
        steps:
          "Подбор вариантов/Подберём объекты по вашим требованиям. Проверим, актуально ли предложение и кто является собственником.;Условия аренды/Проверим документы и уточним условия аренды. Сообщим, если при проверке возникнут вопросы.;Заселение/Оформим договор найма и акт передачи, учтём показания счётчиков.",
        faq: "Что мы делаем",
        video: "Снять квартиру, дом, комнату или коммерческое помещение",
        links: "business,give",
      },
      both: {
        name: "Продать и купить",
        title: "Встречная покупка",
        lead: "Одновременная продажа и покупка. Сделки в один день.",
        cta: "Оставить заявку",
        opts: "Продать и купить",
        label: "",
        price: "",
        steps:
          "Встречные сделки со скидкой/Продаем вашу недвижимость и сразу подбираем новую со скидкой на услуги.",
        faq: "Продать и купить",
        video: "",
        links: "sell,buy,mort",
      },
      legal: {
        name: "Сопровождение сделки",
        title: "Юридическое сопровождение сделки с агентством недвижимости",
        lead: "Вы уже нашли покупателя или выбрали квартиру, комнату либо дом для покупки.",
        cta: "Оставить заявку",
        opts: "Сопроводить сделку;Получить заключение;Подготовить простой договор купли-продажи",
        label: "",
        price: "",
        steps:
          "Юридическая экспертиза/Изучаем историю объекта и документы собственников, проверяем долги, споры в суде и обременения.;Переговоры с участниками/Согласуем условия с покупателем, продавцом, их риелторами и банком.;Подготовка документов/Собираем справки, приложения, договор купли-продажи и акт передачи.;Составление договоров/Учитываем пожелания участников и особенности недвижимости при подготовке договора.;Организационные вопросы/Следим за сроками, согласуем время посещения МФЦ и нотариуса.;Подписание, расчёты и регистрация/С учётом условий сделки организуем расчёты через банковскую ячейку, аккредитив, СБР или нотариуса. Контролируем передачу документов и регистрацию права в Росреестре.",
        faq: "Что мы делаем",
        video: "Юридическое сопровождение сделки с агентством недвижимости",
        links: "buy,sell,both",
      },
      fast: {
        name: "Срочный выкуп",
        title: "Продажа / срочный выкуп",
        lead: "Выберите себе лучшую программу.",
        cta: "Заявка на выкуп квартиры",
        opts: "До трёх суток;До трёх недель;До 5–6 недель",
        label: "",
        price: "",
        steps: "Сроки программ/До трёх суток, до трёх недель или до пяти-шести недель.",
        faq: "Сроки срочного выкупа",
        video: "Продажа / срочный выкуп",
        links: "sell,legal",
      },
      plus: {
        name: "Сдать выше рынка",
        title: "Сдать квартиру выше рынка",
        lead: "Укажите, за сколько вы обычно сдаёте квартиру, и сравните ставки.",
        cta: "Отправить заявку",
        opts: "Узнать ставку и условия сдачи",
        label: "Обычная ставка в месяц, ₽",
        price: "0 ₽ · для собственника",
        steps:
          "Заявка и консультация/Обсудим вашу квартиру, условия программы и ожидаемую арендную плату.;Договор с агентством/В договоре определим условия работы и обязанности каждой стороны.;Подбор арендатора/Мы подбираем арендатора. Вы согласовываете кандидатуру и условия сдачи.;Передача квартиры/Поможем с оформлением договора найма, согласованием расчётов и передачей ключей.",
        faq: "Как проходит сдача квартиры",
        video: "Сдать квартиру выше рынка",
        links: "give",
      },
      new: {
        name: "Новостройки",
        title: "Новостройки и переуступки",
        lead: "",
        cta: "Оставить заявку",
        opts: "От застройщика;По переуступке;Сравнить оба варианта",
        label: "",
        price: "",
        steps:
          "Первичный рынок/Покупка у застройщика.;Переуступка/Приобретение прав у физического лица или компании, которая не является застройщиком.",
        faq: "Варианты покупки",
        video: "",
        links: "mort,buy,legal",
      },
      mort: {
        name: "Ипотека",
        title: "Одобрение ипотеки",
        lead: "Для покупателей, которые планируют приобрести квартиру с помощью ипотечного кредита.",
        cta: "Оставить заявку",
        opts: "Планирую покупку;Объект выбран;Есть предложение банка",
        label: "",
        price: "",
        steps:
          "Подготовка к подаче заявки/Анализируем вашу ситуацию, рекомендуем пакет документов и способ подачи.;Условия банка/Сопровождаем одобрение и разъясняем условия банка. Разбираем ставку, срок и размер первоначального взноса.;Выбор объекта/Сопоставляем требования банка с выбранной недвижимостью и бюджетом покупки.",
        faq: "Что входит в модуль",
        video: "Одобрение ипотеки",
        links: "new,buy,both",
      },
      business: {
        name: "Аренда для бизнеса",
        title: "Аренда квартир для бизнеса",
        lead: "",
        cta: "Оставить заявку",
        opts: "",
        label: "",
        price: "",
        steps: "",
        faq: "",
        video: "Аренда квартир для бизнеса",
        links: "",
      },
      guests: {
        name: "Приём гостей",
        title: "Служба приема гостей",
        lead: "",
        cta: "Оставить заявку",
        opts: "",
        label: "",
        price: "",
        steps: "",
        faq: "",
        video: "Служба приема гостей",
        links: "",
      },
    },
    main = $("agency-main"),
    mem = {},
    combo = "index.html#builder",
    money = (n) => Math.round(n).toLocaleString("ru-RU") + " ₽";
  function cards(ids) {
    return ids
      .split(",")
      .map((k) => {
        let d = D[k];
        return '<a class="card" href="#' + k + '"><h3>' + d.name + " →</h3>" + "</a>";
      })
      .join("");
  }
  function field(id, label, num = false) {
    return (
      "<label>" +
      label +
      '<input id="' +
      id +
      '" ' +
      (num
        ? 'inputmode="numeric" maxlength="13" placeholder="Введите сумму или число"'
        : 'placeholder="Укажите, если известно"') +
      "></label>"
    );
  }

  const contactTemplate = `<section id="cost" class="card"><h2>Стоимость услуг</h2><div class="row"><a class="btn" href="tel:+78122004600">Уточнить по телефону</a><a class="gold" href="#prices">Открыть прайс агентства →</a></div></section>`;

  function addForm(topic) {
    main.insertAdjacentHTML(
      "beforeend",
      `<section id="request" class="card"><div><small id="subject"></small><h2>Оставить заявку</h2><p>Оставьте свои контакты. Мы перезвоним и ответим на ваши вопросы.</p><strong id="recap"></strong><p id="brief"></p></div>
<div class="formColumn"><form id="general-form"><div class="contacts"><label>Ваше имя<input name="name" id="person" required autocomplete="name" maxlength="80"></label><label>Телефон<input id="phone" name="phone" type="tel" required autocomplete="tel" maxlength="24"></label></div>
<label>Комментарий (необязательно)<textarea id="note" name="comment" rows="2"></textarea></label>
<div class="checks"><label><input type="checkbox" id="readPolicy" name="readPolicy" required><span>Я ознакомлен(а) с <a href="https://kvartiry-peterburg.ru/privacy-policy/" target="_blank" rel="noopener">политикой обработки персональных данных</a>.</span></label>
<label><input type="checkbox" id="agree" name="agree" required><span>Я даю <a id="readConsent" href="#consent">согласие на обработку персональных данных</a> для ответа на заявку.</span></label></div>
<p class="disclosure mail-note">Откроется черновик письма. Проверьте данные и отправьте его из почтового приложения.</p><button type="submit">Отправить заявку</button><p class="disclosure">Информация об услугах и ценах не является публичной офертой (п. 2 ст. 437 ГК РФ).</p><div class="form-status" role="status" id="out"></div></form></div></section>`,
    );

    $("subject").textContent = topic;
    $("readConsent").onclick = (e) => {
      e.preventDefault();
      $("consent").showModal();
    };
    const form = $("general-form");
    const report = () => {
      const task = $("recap").textContent;
      return [
        task.startsWith(topic + " · ") ? task : [topic, task].filter(Boolean).join(" · "),
        $("brief").textContent,
      ]
        .filter(Boolean)
        .join("\n");
    };
    bindMail(
      form,
      report,
      "Заявка на услуги агентства",
      (value) => /^\+?[-() 0-9]+$/.test(value.trim()) && /^\d{7,15}$/.test(value.replace(/\D/g, "")),
    );
    form.addEventListener("input", () => {
      $("out").textContent = "";
    });
  }
  function render() {
    let k = location.hash.slice(1),
      d = Object.hasOwn(D, k) ? D[k] : null;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (/^prices(?:-[0-5])?$/.test(k)) return showPrices(Number(k.split("-")[1] || 0));
    const contact = contactTemplate.replace(
      "#prices",
      "#prices-" +
        ({ buy: 0, new: 0, both: 1, sell: 1, fast: 1, legal: 5, mort: 4, business: 2, guests: 2 }[k] ?? 0),
    );
    if (!d) {
      document.title = "Услуги агентства | Квартиры Санкт-Петербурга";
      let tiles = [
        [
          "buy",
          "Купить",
          "Подбор и проверка объекта",
          "M4 21L23 5l19 16M9 18v23h15M30 11V6h6v10M16 41V26h8v6 M40 33a6 6 0 1 0-12 0 6 6 0 1 0 12 0M38 38l6 6",
        ],
        [
          "sell",
          "Продать",
          "Оценка, показы и сделка",
          "M5 43V5h26M3 43h8M3 10h41M17 10v7m19-7v7M12 17h30v21H12zM19 28l8-7 8 7m-13-2v8h10v-8",
        ],
        [
          "both",
          "Продать и купить",
          "Встречная сделка",
          "M2 17L13 7l11 10M6 14v13h14V14M24 32l11-10 11 10M28 29v13h14V29M27 8h13v9m-4-4 4 4 4-4M21 41H8v-8m-4 4 4-4 4 4",
        ],
        [
          "legal",
          "Сопровождение сделки",
          "Документы и расчёты",
          "M26 42H7V5h22l8 8v8M28 5v9h9M13 18h11m-11 6h9m-9 6h7M34 23l10 4v6q0 7-10 12-10-5-10-12v-6zM29 33l4 4 6-7",
        ],
        [
          "give",
          "Сдать",
          "Поиск арендаторов",
          "M5 42h21M9 42V5h26v14M15 42V11h14v10M23 28h-2M40 30a6 6 0 1 1-12 0 6 6 0 1 1 12 0M34 36v9m0-3h5",
        ],
        [
          "take",
          "Снять",
          "Жильё и помещения",
          "M22 22a10 10 0 1 1-14-14 10 10 0 1 1 14 14ZM22 22l20 20m-8-8 6-6m-1 11 5-5M11 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
        ],
        [
          "plus",
          "Сдать выше рынка",
          "Калькулятор дохода",
          "M4 28l13-12 13 12M8 25v17h18V25M14 42v-9h6v9M22 13l6 5L42 4m-10 0h10v10M34 42V29m7 13V22",
        ],
        [
          "business",
          "Аренда для бизнеса",
          "Аренда квартир",
          "M5 42V7h23v14M11 14h3m6 0h2m-11 7h3m6 0h2m-11 7h3m-3 7h3M2 42h15M21 27h24v15H21zM28 27v-5h10v5M21 32q12 6 24 0m-12 1v4",
        ],
        [
          "new",
          "Новостройки",
          "Покупка и переуступка",
          "M3 43h42M7 43V15h17v28M24 25h17v18M12 22h6m-6 6h6m-6 6h6m12-2h5m-5 6h5M18 15V4h23M11 9h32M36 9v9",
        ],
        [
          "fast",
          "Срочный выкуп",
          "Сроки и условия",
          "M24 10a17 17 0 1 1-16 23M24 10V4m-6 0h12M24 17v11l8 4M37 14l4-4M4 16h11M2 22h10M6 28h6",
        ],
        [
          "mort",
          "Ипотека",
          "Заявка и подбор программы",
          "M3 21L24 4l21 17M8 18v25h32V18M16 36l16-16M16 23a3 3 0 1 1 6 0 3 3 0 1 1-6 0M27 34a3 3 0 1 1 6 0 3 3 0 1 1-6 0",
        ],
        [
          "guests",
          "Приём гостей",
          "Служба приема гостей",
          "M4 35h40v5H4zM7 35a17 17 0 0 1 34 0M24 18v-7m-5 0h10M13 30q1-5 7-7M4 44h40",
        ],
      ];
      main.innerHTML =
        '<section class="catalog"><small>Санкт-Петербург и Ленинградская область</small><h1>Услуги агентства</h1><div class="tiles">' +
        tiles
          .map(
            ([id, n, sub, path]) =>
              '<a data-id="' +
              id +
              '" class="tile" href="#' +
              id +
              '"><div class="row"><svg aria-hidden="true" viewBox="0 0 48 48"><path d="' +
              path +
              '"/></svg><em class="photo" aria-hidden="true"></em><i><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></i></div><div><strong>' +
              n +
              "</strong>" +
              (["business", "guests"].includes(id) ? "" : "<span>" + sub + "</span>") +
              "</div></a>",
          )
          .join("") +
        '</div><div class="extras"><a href="' +
        combo +
        '" target="_blank" rel="noopener">Собрать комбо-тариф →</a><a href="#prices">Все цены →</a></div></section>';
      addForm("Услуги агентства");
      return;
    }
    let { name, title: h, lead, cta, opts, label, price, steps, faq, video, links } = d,
      list = steps.split(";").map((x) => x.split("/")),
      isCombo = ["buy", "sell", "both", "legal"].includes(k);
    document.title = h + " | Квартиры Санкт-Петербурга";
    const rental = ["take", "give", "plus"].includes(k);
    if (["business", "guests"].includes(k)) {
      main.innerHTML =
        '<div class="crumb"><a href="#home">← Все услуги</a></div><section><h1>' +
        h +
        "</h1></section>" +
        contact;
      addForm(h);
      return;
    }
    main.innerHTML =
      '<div class="crumb"><a href="#home">← Все услуги</a>　/　' +
      name +
      '</div><section class="hero" ' +
      (video ? "" : 'style="grid-template-columns:1fr"') +
      "><div><small>Санкт-Петербург и Ленинградская область</small><h1>" +
      h +
      "</h1>" +
      (lead ? "<p>" + lead + "</p>" : "") +
      '<div class="row"><a class="btn" href="#request" data-go="request">' +
      cta +
      '</a><a class="gold" href="#cost" data-go="cost">' +
      (rental ? "Условия и стоимость" : "Узнать стоимость") +
      " ↓</a></div></div>" +
      (video
        ? '<div class="screen"><small>Видео об услуге</small><i>▷</i><span>' +
          video +
          "</span><em>Место для ролика агентства</em></div>"
        : "") +
      "</section><section><h2>" +
      faq +
      '</h2><div class="grid" style="--columns:' +
      Math.min(3, list.length) +
      '">' +
      list
        .map(
          ([a, b], i) =>
            '<div class="card"><small>0' + (i + 1) + "</small><h3>" + a + "</h3><p>" + b + "</p></div>",
        )
        .join("") +
      "</div></section>" +
      (rental
        ? '<section id="cost"><h2>Условия и стоимость</h2><div class="card calc"><div><label>Ваша задача<select id="opt">' +
          opts
            .split(";")
            .map((o) => "<option>" + o + "</option>")
            .join("") +
          "</select></label>" +
          field("val", label, !["legal", "guests"].includes(k)) +
          (k === "take" ? field("extra", "Залог, ₽ · если известен", true) : "") +
          '</div><div class="cost"><small>Предварительно</small><div id="sum" aria-live="polite"></div><p class="disclosure">Расчёт носит предварительный характер и не является публичной офертой (п. 2 ст. 437 ГК РФ).</p><a class="btn" href="#request" data-go="request">' +
          cta +
          "</a></div></div></section>"
        : contact) +
      (isCombo
        ? '<section class="card"><small>Комбо-тариф</small><h2>Соберите свой идеальный тариф</h2><p>Выберите нужные этапы сделки в конструкторе комбо-тарифа.</p><a class="gold" href="' +
          combo +
          '" target="_blank" rel="noopener">Перейти в конструктор →</a></section>'
        : "") +
      '<section><h2>Другие задачи</h2><div class="grid">' +
      cards(links) +
      "</div></section>";
    addForm(name);
    if (!rental) {
      if (opts.includes(";")) {
        const holder = document.createElement("label");
        holder.textContent = "Ваша задача";
        const o = document.createElement("select");
        o.name = "task";
        o.id = "opt";
        holder.append(o);
        o.add(new Option("Выберите вариант", ""));
        opts.split(";").forEach((x) => o.add(new Option(x, x)));
        $("request").querySelector("form").prepend(holder);
        o.onchange = () => {
          $("out").textContent = "";
        };
      }

      return;
    }
    if (k === "plus") {
      const hero = main.querySelector(".hero"),
        video = hero.querySelector(".screen"),
        task = $("opt").parentElement;
      task.hidden = true;
      $("request").append(task);
      $("cost").remove();
      hero.id = "cost";
      hero.className = "rent15";
      hero.innerHTML =
        '<div class="intro"><small>Санкт-Петербург и Ленинградская область</small><h1>Сдать квартиру <span>выше рынка</span></h1><p>Укажите, за сколько вы обычно сдаёте квартиру, и сравните ставки.</p><div class="fee">Комиссия для собственника — <b>0&nbsp;₽</b></div></div><div class="panel"><label>Обычная аренда, ₽ в месяц<input inputmode="numeric" maxlength="11" id="val" placeholder="Например, 50 000" autocomplete="off"></label><div class="examples">' +
        [35000, 50000, 75000]
          .map((n) => '<button type="button" data-rent="' + n + '">' + money(n) + "</button>")
          .join("") +
        '</div><div id="sum" aria-live="polite"></div><a class="btn" data-go="request" href="#request">Отправить заявку</a><p class="hint disclosure">Расчёт носит предварительный характер и не является публичной офертой (п. 2 ст. 437 ГК РФ).</p></div>';
      video.classList.add("rentVideo");
      hero.after(video);
      main.querySelectorAll("[data-rent]").forEach(
        (b) =>
          (b.onclick = () => {
            $("val").value = b.dataset.rent;
            $("val").dispatchEvent(new Event("input"));
          }),
      );
    }

    const box = (mem[k] ??= {});
    function update() {
      let i = $("opt").selectedIndex,
        a = +$("val").value.replace(/ /g, ""),
        e = +($("extra")?.value || "").replace(/ /g, ""),
        v = price,
        t = "";

      if (k === "take" || (k === "give" && i === 3)) {
        v = a ? "Услуги агентства · " + money(a * 0.5) : "50% месячной платы · один раз";
        if (k === "take")
          t = a
            ? "Первый месяц и комиссия" +
              (e ? " с залогом" : " без залога") +
              " — " +
              money(a * 1.5 + e) +
              ". Коммунальные платежи отдельно."
            : "Укажите ставку, чтобы увидеть расходы на заезд.";
      } else if (k === "plus")
        t = a
          ? "По нашей программе — от " +
            money(Math.round((a * 115) / 100)) +
            " в месяц. Точную сумму назовём после уточнения параметров квартиры и условий аренды."
          : "Уточним параметры квартиры и условия аренды, затем назовём ставку.";

      if (k === "plus") {
        const n = a || 50000;
        $("sum").innerHTML =
          "<p>" +
          (a ? "Обычная аренда" : "Пример для ставки") +
          " · " +
          money(n) +
          "</p><div>По нашей программе</div><strong>от " +
          money(Math.round((n * 115) / 100)) +
          " в месяц</strong><p>Точную сумму назовём после уточнения параметров квартиры и условий аренды.</p>";
      }

      if (k !== "plus") $("sum").innerHTML = "<strong>" + v + "</strong><p>" + t + "</p>";
      $("recap").textContent = name + " · " + $("opt").value;
      $("brief").textContent =
        ($("val").value ? label + " — " + $("val").value + ". " : "") +
        ($("extra")?.value ? "Залог — " + money(e) + ". " : "") +
        v +
        (t ? ". " + t : "");
      $("out").textContent = "";
      if (!$("val").value && !$("extra")?.value && !box.opt) {
        $("recap").textContent = "";
        $("brief").textContent = "";
      }
    }
    main.querySelectorAll("#opt,#val,#extra").forEach((x) => {
      if (box[x.id] != null) x.value = box[x.id];
      x.oninput = () => {
        if (k === "plus" && x.id === "val") {
          let caret = x.selectionStart,
            m = x.value.slice(0, caret).replace(/\D/g, "").length;
          let digits = x.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 8);
          x.value = digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
          let p = 0;
          while (m && p < x.value.length) {
            if (x.value[p++] !== " ") m--;
          }
          x.setSelectionRange(p, p);
        } else if (x.inputMode === "numeric")
          x.value = x.value.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        box[x.id] = x.value;
        update();
      };
    });
    update();
  }

  const rates = [
    [
      "Покупка",
      [
        ["Новостройка от застройщика", "0 ₽", "Услуги агентства для покупателя"],
        ["Переуступка", "от 2,5%", "У физического лица или компании, кроме застройщика"],
        ["Вторичный рынок", "от 2,5%", "По эксклюзивному договору"],
        ["Сопровождение сделки", "от 130 000 ₽", "Проверка, подготовка и проведение сделки"],
        ["Первая консультация", "0 ₽"],
        ["Повторная консультация", "от 3 900 ₽", "Разбор конкретного вопроса"],
        ["Юридическое заключение по объекту покупки", "30 000 ₽", "Письменные рекомендации по документам"],
        ["Комбо-тариф", "от 3 900 ₽", "Цена зависит от выбранных услуг"],
      ],
    ],
    [
      "Продажа",
      [
        ["Продажа под ключ", "от 2,5%"],
        ["Продажа без эксклюзива", "100 000 ₽", "Без прямой рекламы"],
        ["Продать и купить", "от 3% + 2,5%", "Встречная покупка в день продажи"],
        [
          "Расселение",
          "от 3%",
          "При покупке двух и более встречных объектов. Расчёт по каждому объекту отдельно",
        ],
        ["Срочный выкуп", "от 3%", "Стоимость услуг агентства"],
        ["Бронирование и заключение юриста", "от 25 000 ₽", "Письменные рекомендации собственнику"],
        ["Сопровождение сделки", "от 130 000 ₽", "Проверка, подготовка и проведение сделки"],
        ["Комбо-тариф", "от 3 900 ₽", "Цена зависит от выбранных услуг"],
        ["Первая консультация", "0 ₽"],
        ["Повторная консультация", "от 3 900 ₽", "Разбор конкретного вопроса"],
      ],
    ],
    [
      "Аренда",
      [
        ["Сдать жильё", "0 ₽", "Для собственника"],
        ["Сдать выше рынка", "0 ₽", "Для собственника по специальной программе"],
        ["Сдать коммерческое помещение", "50%", "Разовая комиссия от месячной арендной платы"],
        ["Снять жильё или помещение", "50%", "Разовая комиссия от месячной арендной платы"],
      ],
    ],
    [
      "Юрист",
      [
        ["Консультация по телефону", "1 200 ₽"],
        ["Встреча с юристом", "от 5 000 ₽", "С письменными рекомендациями"],
        ["Подготовка документа", "от 3 000 ₽", "Зависит от сложности"],
        ["Договор купли-продажи", "5 000 ₽", "Простой проект договора"],
        ["Юридическое заключение", "от 30 000 ₽", "Проверка документов и письменный разбор"],
      ],
    ],
    [
      "Другие услуги",
      [
        ["Фотосъёмка, видео и 3D-тур", "от 5 500 ₽"],
        ["Помощь с ипотекой", "от 5 000 ₽", "Выбор программы и подача заявки"],
        ["Приватизация", "от 25 000 ₽", "Зависит от сложности работ"],
        ["Подбор страховки", "0 ₽"],
        ["Подбор подрядчика для ремонта", "0 ₽"],
        ["Подбор строительной бригады", "0 ₽"],
      ],
    ],
  ];
  function showPrices(start) {
    document.title = "Прайс на услуги | Квартиры Санкт-Петербурга";
    main.innerHTML = `<section id="pricesPage"><a class="gold" href="#home">← Все услуги</a>
 <div class="panorama"><div><h1>Стоимость <em>услуг</em></h1><p>Выберите раздел или найдите услугу по названию.</p></div>${cathedral}










</div>
 <input id="findRate" type="search" aria-label="Поиск по всем услугам" placeholder="Поиск по всем услугам">
 <div class="tabs" role="group" aria-label="Разделы прайса">${rates.map(([title], i) => '<button data-tab="' + i + '">' + title + "</button>").join("")}</div>
 <div id="rateList" aria-live="polite"></div>
 <p class="notice">Информация об услугах и ценах не является публичной офертой (п. 2 ст. 437 ГК РФ).</p>
 <div class="row"><a class="gold" href="tel:+78122004600">Уточнить по телефону</a><a href="${combo}" target="_blank" rel="noopener" class="gold">Собрать комбо-тариф →</a></div></section>`;
    addForm("Прайс");
    const search = $("findRate"),
      list = $("rateList"),
      tabs = [...main.querySelectorAll("[data-tab]")];
    const field = document.createElement("input");
    field.type = "hidden";
    field.name = "service";
    main.querySelector("form").append(field);
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Убрать выбор";
    reset.hidden = true;
    reset.className = "clearRate";
    $("recap").after(reset);
    reset.onclick = () => {
      field.value = $("recap").textContent = $("out").textContent = "";
      reset.hidden = true;
    };
    const norm = (s) => s.toLowerCase().replaceAll("ё", "е").trim();
    let selected = start === 5 ? 3 : start;
    if (start === 5) search.value = "сопровождение";
    function draw() {
      const q = norm(search.value);
      tabs.forEach((b, i) => b.setAttribute("aria-pressed", !q && i === selected));
      list.innerHTML =
        rates
          .map(([title, items], i) => {
            if (!q && i !== selected) return "";
            let lines = items
              .map(([name, price, note = ""], j) => {
                if (q && !norm(title + " " + name + " " + note).includes(q)) return "";
                return `<div class="rate"><div><strong>${name}</strong>${note ? "<span>" + note + "</span>" : ""}</div><b>${price}</b><button data-r="${i}:${j}" aria-label="Оставить заявку — ${name}">Оставить заявку</button></div>`;
              })
              .join("");
            return lines ? "<h2>" + title + '</h2><div class="rates">' + lines + "</div>" : "";
          })
          .join("") ||
        '<p>Услуга не найдена. Попробуйте другое название или <a class="gold" href="tel:+78122004600">позвоните нам</a>.</p>';
      list.querySelectorAll("button").forEach(
        (b) =>
          (b.onclick = () => {
            const [i, j] = b.dataset.r.split(":");
            reset.hidden = false;
            field.value = $("recap").textContent = rates[i][0] + " · " + rates[i][1][j][0];
            $("out").textContent = "";
            $("request").scrollIntoView();
            $("person").focus({ preventScroll: true });
          }),
      );
    }
    tabs.forEach(
      (b, i) =>
        (b.onclick = () => {
          selected = i;
          search.value = "";
          draw();
        }),
    );
    search.oninput = draw;
    draw();
  }

  function paintCity() {
    render();
    const catalogue = main.querySelector(".catalog"),
      crumb = main.querySelector(".crumb");
    if (!catalogue && !crumb) return;
    let wrap = document.createElement("div"),
      label = document.createElement("span");
    if (catalogue) {
      wrap.className = "cityTitle";
      label.append(catalogue.querySelector("small"), catalogue.querySelector("h1"));
      label.querySelector("h1").innerHTML = "Услуги <em>агентства</em>";
      catalogue.prepend(wrap);
    } else {
      wrap = crumb;
      wrap.classList.add("cityTitle");
      label.append(...wrap.childNodes);
      if (label.lastChild.nodeType === 3)
        label.lastChild.textContent = label.lastChild.textContent.replace("　/　", " · ");
    }
    wrap.append(label);
    const draw =
      catalogue || ["take", "give", "plus", "business", "guests", "both"].includes(location.hash.slice(1))
        ? bridges
        : cathedral;

    wrap.insertAdjacentHTML("beforeend", draw);
    if (catalogue) {
      wrap.insertAdjacentHTML(
        "afterend",
        `<div class="mainFilm"><div class="filmIntro"><h2>Давайте решим ваш <em>квартирный вопрос вместе</em></h2><a href="#request" class="btn">Оставить заявку</a></div>
  <div class="filmFrame"><video id="mainFilm" playsinline controls preload="none" aria-label="Как мы решаем квартирный вопрос. Продажа и покупка" poster="assets/agency-film.webp" src="https://kvartiry-peterburg.ru/wp-content/uploads/2025/11/%D0%BD%D0%B0-%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D1%83%D1%8E-%D1%81%D1%82%D1%80.mp4"></video><button class="watchFilm" aria-label="Смотреть видео о продаже и покупке, 1 минута 32 секунды"><span>▶</span><b>1:32</b></button></div></div>`,
      );
      const film = $("mainFilm"),
        watch = catalogue.querySelector(".watchFilm");
      film.controls = false;
      film.onplay = () => {
        watch.hidden = true;
        film.controls = true;
      };
      watch.onclick = async () => {
        film.controls = true;
        watch.hidden = true;
        try {
          await film.play();
        } catch {
          const link = node("a", "Открыть видео ↗", "filmFallback");
          link.href = film.src;
          link.target = "_blank";
          link.rel = "noopener";
          watch.after(link);
        }
      };
      catalogue.querySelector(".filmIntro a").onclick = (e) => {
        e.preventDefault();
        film.pause();
        $("request").scrollIntoView();
      };
    }
  }

  function route() {
    const callback = $("callback");
    if (callback.open) {
      callback.close();
      callback.querySelector("form")?.remove();
    }
    $("consent").close();
    paintCity();
    const nav = $("service-breadcrumbs").content.firstElementChild.cloneNode(true);
    const list = nav.querySelector("ol");
    const home = main.querySelector(".catalog");
    if (!home) {
      const part = node("li");
      const link = node("a", "Услуги агентства");
      link.href = "#home";
      part.append(link);
      list.append(part);
    }
    const last = node("li", home ? "Услуги агентства" : D[location.hash.slice(1)]?.name || "Все цены");
    last.setAttribute("aria-current", "page");
    list.append(last);
    $("agency-crumbs").replaceChildren(nav);
  }
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-request],a[data-scroll-top],a[data-go]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute("data-scroll-top")) window.scrollTo({ top: 0 });
    else $(link.dataset.go || "request").scrollIntoView();
  });
  window.addEventListener("hashchange", route);
  route();
})();
