"use strict";

// Цены модулей по пяти диапазонам стоимости объекта из /combo/.
const tariffCatalog = {
  sell: [
    { title: "План продажи и разбор документов", description: "Разберём документы на квартиру и составим порядок действий до выхода на сделку.", phase: 0, prices: [10000, 12000, 14000, 16000, 18000], pairedPrices: [10000, 15000, 20000, 25000, 30000], link: "https://kvartiry-peterburg.ru/combo/predvaritelnyj-algoritm-sdelki/" },
    { title: "Фотографии, видео и план квартиры", description: "Подготовим фотографии, видеоматериалы и планировку для объявления.", phase: 0, prices: [10000, 20000, 30000, 40000, 50000], link: "https://kvartiry-peterburg.ru/combo/foto-video-planirovka/" },
    { title: "Размещение рекламы", description: "Разместим объявление там, где покупатели ищут квартиры.", phase: 0, prices: [5000, 7500, 10000, 12500, 15000], pairedPrices: [5000, 7500, 10000, 15000, 17500], link: "https://kvartiry-peterburg.ru/combo/reklamnaya-kampaniya/" },
    { title: "Приём звонков покупателей", description: "Ответим на вопросы по объявлению и передадим вам заявки заинтересованных покупателей.", phase: 0, prices: [10000, 12500, 20000, 22500, 30000], link: "https://kvartiry-peterburg.ru/combo/koll-czentr-prodavcza/" },
    { title: "Показы с агентом", description: "Договоримся о времени, встретим покупателей и покажем им квартиру.", phase: 0, prices: [5000, 6500, 8000, 9500, 11000], link: "https://kvartiry-peterburg.ru/combo/pokazy-obekta-agentom/" },
    { title: "Переговоры с выездом", description: "Агент приедет на встречу и поможет согласовать условия с другой стороной.", phase: 0, prices: [10000, 11500, 13000, 14500, 16000], link: "https://kvartiry-peterburg.ru/combo/vyezdnye-peregovory/" },
    { title: "Личная консультация", description: "Разберите с экспертом конкретный вопрос по вашей продаже.", phase: 0, prices: [3900, 4500, 5500, 6500, 7500], link: "https://kvartiry-peterburg.ru/combo/individualnaya-konsultacziya/" },
    { title: "Бронирование и план сделки", description: "Зафиксируем условия бронирования и согласуем дальнейшие шаги с покупателем.", phase: 1, prices: [49500, 55000, 65000, 75000, 85000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-i-algoritm-sdelki/" },
    { title: "Подготовка сложной сделки", description: "Определим, в какой последовательности выполнить дополнительные условия сделки.", phase: 1, prices: [10000, 17500, 25000, 32500, 40000], pairedPrices: [10000, 175000, 25000, 32500, 40000], link: "https://kvartiry-peterburg.ru/combo/podgotovka-k-sdelke-s-dopolnitelnymi-parametrami/" },
    { title: "Бронирование с заключением юриста", description: "Зафиксируем бронирование и передадим письменные рекомендации юриста.", phase: 1, prices: [55000, 65000, 75000, 85000, 95000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-s-yuridicheskim-zaklyucheniem/" },
    { title: "Проверка проекта договора", description: "Прочитаем проект с позиции продавца и предложим правки до подписания.", phase: 1, prices: [3500, 4500, 5500, 6500, 7500], link: "https://kvartiry-peterburg.ru/combo/proverka-dogovora-kupli-prodazhi/" },
    { title: "Подписание, расчёты и регистрация", description: "Сопроводим подписание договора, передачу денег и подачу документов на регистрацию.", phase: 2, prices: [55000, 65000, 100000, 125000, 150000], link: "https://kvartiry-peterburg.ru/combo/sdelka-dogovor-finansovye-raschety-registracziya/" },
    { title: "Сопровождение сложных условий", description: "Поможем выполнить особые условия сторон в согласованном порядке.", phase: 2, prices: [5000, 6000, 7000, 8000, 9000], link: "https://kvartiry-peterburg.ru/combo/slozhnye-usloviya-sdelki/" },
    { title: "Передача квартиры по акту", description: "Согласуем передачу квартиры покупателю и оформим акт.", phase: 2, prices: [15000, 16000, 17000, 19000, 20000], link: "https://kvartiry-peterburg.ru/combo/akt-priema-peredachi/" },
  ],
  buy: [
    { title: "План покупки с экспертом", description: "Обсудим ваш бюджет и требования к квартире, составим план покупки.", phase: 0, prices: [10000, 12000, 14000, 16000, 18000], link: "https://kvartiry-peterburg.ru/combo/predvaritelnyj-algoritm-sdelki-2/" },
    { title: "Подбор подходящих объектов", description: "Отберём квартиры, которые подходят под ваши условия поиска.", phase: 0, prices: [7500, 8750, 10000, 11250, 12500], link: "https://kvartiry-peterburg.ru/combo/poisk-i-podbor-variantov/" },
    { title: "Организация самостоятельных просмотров", description: "Согласуем время с продавцами и составим маршрут для ваших просмотров.", phase: 0, prices: [10000, 11000, 12000, 13000, 14000], link: "https://kvartiry-peterburg.ru/combo/logistika-prosmotrov-bez-agenta/" },
    { title: "Экспресс-проверка документов", description: "Изучим предоставленные документы и укажем, какие вопросы стоит уточнить.", phase: 0, prices: [3000, 5000, 7000, 9000, 11000], link: "https://kvartiry-peterburg.ru/combo/ekspress-proverka-obekta/" },
    { title: "Просмотры вместе с агентом", description: "Осмотрим квартиру вместе и подскажем, на какие детали обратить внимание.", phase: 0, prices: [5000, 6500, 8000, 9500, 11000], link: "https://kvartiry-peterburg.ru/combo/soprovozhdenie-prosmotrov/" },
    { title: "Личная консультация", description: "Обсудите с экспертом конкретный вопрос о предстоящей покупке.", phase: 0, prices: [3900, 4500, 5100, 5700, 6300], link: "https://kvartiry-peterburg.ru/combo/individualnaya-konsultacziya/" },
    { title: "Бронирование и план сделки", description: "Закрепим договорённости с продавцом и распишем шаги до подписания.", phase: 1, prices: [49500, 55000, 65000, 75000, 85000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-i-algoritm-sdelki/" },
    { title: "Письменное юридическое заключение", description: "Изучим историю квартиры и её владельцев, изложим выводы и рекомендации в отчёте.", phase: 1, prices: [30000, 30000, 30000, 40000, 45000], link: "https://kvartiry-peterburg.ru/combo/yuridicheskaya-ekspertiza1/" },
    { title: "Помощь с одобрением ипотеки", description: "Поможем подготовить ипотечную заявку и пройти этап согласования с банком.", phase: 1, prices: [15000, 15500, 16000, 16500, 17000], link: "https://kvartiry-peterburg.ru/combo/odobrenie-ipoteki/" },
    { title: "Подготовка сложной сделки", description: "Разберём дополнительные условия покупки и порядок их выполнения.", phase: 1, prices: [10000, 17500, 25000, 32500, 40000], link: "https://kvartiry-peterburg.ru/combo/podgotovka-k-sdelke-s-dopolnitelnymi-parametrami/" },
    { title: "Переговоры с выездом", description: "Представим ваши интересы на встрече с продавцом и обсудим условия покупки.", phase: 1, prices: [10000, 11500, 13000, 14500, 16000], link: "https://kvartiry-peterburg.ru/combo/vyezdnye-peregovory/" },
    { title: "Подготовка и согласование договора", description: "Подготовим текст договора и согласуем с продавцом условия, важные для вас.", phase: 1, prices: [5000, 7500, 10000, 12500, 15000], link: "https://kvartiry-peterburg.ru/combo/proekt-dogovora-kupli-prodazhi/" },
    { title: "Подписание, расчёты и регистрация", description: "Поможем подписать договор, провести расчёты и подать документы на регистрацию.", phase: 2, prices: [55000, 65000, 75000, 85000, 95000], link: "https://kvartiry-peterburg.ru/combo/sdelka-dogovor-finansovye-raschety-registracziya/" },
    { title: "Сопровождение сложных условий", description: "Проведём вас через дополнительные этапы, предусмотренные условиями сделки.", phase: 2, prices: [4500, 5000, 6000, 7000, 8000], link: "https://kvartiry-peterburg.ru/combo/slozhnye-usloviya-sdelki/" },
    { title: "Приём квартиры по акту", description: "Поможем принять квартиру у продавца и зафиксировать передачу в акте.", phase: 2, prices: [15000, 16000, 17000, 19000, 20000], link: "https://kvartiry-peterburg.ru/combo/akt-priema-peredachi/" },
  ],
};

// Ставка в процентах и минимальная комиссия для каждого диапазона.
const exclusiveRates = {
  sell: [[3, 150000], [3, 300000], [2.6, 600000], [2.6, 780000], [2.6, 738000]],
  buy: [[3, 150000], [2.5, 300000], [2, 500000], [2, 525000], [2, 700000]],
  pairedSell: [[3, 150000], [3, 300000], [2.6, 600000], [2.6, 660000], [2.6, 738000]],
  pairedBuy: [[2.5, 130000], [2.5, 250000], [2, 500000], [1.8, 600000], [1.8, 600000]],
};
