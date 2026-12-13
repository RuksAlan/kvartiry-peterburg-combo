"use strict";

// Цены модулей по пяти диапазонам стоимости объекта из /combo/.
const tariffCatalog = {
  sell: [
    { title: "Анализ документов и предварительный алгоритм сделки", description: "Анализ документов, предварительный план продажи и рекомендации.", phase: 0, prices: [10000, 12000, 14000, 16000, 18000], pairedPrices: [10000, 15000, 20000, 25000, 30000], link: "https://kvartiry-peterburg.ru/combo/predvaritelnyj-algoritm-sdelki/" },
    { title: "Фото, видео, планировка", description: "Материалы для представления объекта покупателям.", phase: 0, prices: [10000, 20000, 30000, 40000, 50000], link: "https://kvartiry-peterburg.ru/combo/foto-video-planirovka/" },
    { title: "Рекламная кампания", description: "Организация продвижения, обновление объявлений и аналитика. Расходы на размещение оплачиваются отдельно.", phase: 0, prices: [5000, 7500, 10000, 12500, 15000], pairedPrices: [5000, 7500, 10000, 15000, 17500], link: "https://kvartiry-peterburg.ru/combo/reklamnaya-kampaniya/" },
    { title: "Колл-центр продавца", description: "Обработка обращений и отбор заинтересованных покупателей.", phase: 0, prices: [10000, 12500, 20000, 22500, 30000], link: "https://kvartiry-peterburg.ru/combo/koll-czentr-prodavcza/" },
    { title: "Показы объекта агентом", description: "Участие агента в показах вместе с собственником.", phase: 0, prices: [5000, 6500, 8000, 9500, 11000], link: "https://kvartiry-peterburg.ru/combo/pokazy-obekta-agentom/" },
    { title: "Выездные переговоры", description: "Обсуждение условий и представление интересов продавца.", phase: 0, prices: [10000, 11500, 13000, 14500, 16000], link: "https://kvartiry-peterburg.ru/combo/vyezdnye-peregovory/" },
    { title: "Индивидуальная консультация", description: "Разбор конкретного вопроса о продаже.", phase: 0, prices: [3900, 4500, 5500, 6500, 7500], link: "https://kvartiry-peterburg.ru/combo/individualnaya-konsultacziya/" },
    { title: "Бронирование и алгоритм сделки", description: "Фиксация договорённостей и план дальнейших действий.", phase: 1, prices: [49500, 55000, 65000, 75000, 85000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-i-algoritm-sdelki/" },
    { title: "Подготовка к сделке с дополнительными параметрами", description: "Порядок действий при дополнительных условиях.", phase: 1, prices: [10000, 17500, 25000, 32500, 40000], pairedPrices: [10000, null, 25000, 32500, 40000], link: "https://kvartiry-peterburg.ru/combo/podgotovka-k-sdelke-s-dopolnitelnymi-parametrami/" },
    { title: "Бронирование с юридическим заключением", description: "Бронирование и письменные юридические рекомендации.", phase: 1, prices: [55000, 65000, 75000, 85000, 95000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-s-yuridicheskim-zaklyucheniem/" },
    { title: "Проверка договора купли-продажи", description: "Анализ договора в интересах продавца.", phase: 1, prices: [3500, 4500, 5500, 6500, 7500], link: "https://kvartiry-peterburg.ru/combo/proverka-dogovora-kupli-prodazhi/" },
    { title: "Сделка: договор, расчёты, регистрация", description: "Организация подписания, расчётов и подачи документов.", phase: 2, prices: [55000, 65000, 100000, 125000, 150000], link: "https://kvartiry-peterburg.ru/combo/sdelka-dogovor-finansovye-raschety-registracziya/" },
    { title: "Сложные условия сделки", description: "Сопровождение выполнения особых условий.", phase: 2, prices: [5000, 6000, 7000, 8000, 9000], link: "https://kvartiry-peterburg.ru/combo/slozhnye-usloviya-sdelki/" },
    { title: "Акт приёма-передачи объекта", description: "Документальное оформление передачи недвижимости.", phase: 2, prices: [15000, 16000, 17000, 19000, 20000], link: "https://kvartiry-peterburg.ru/combo/akt-priema-peredachi/" },
  ],
  buy: [
    { title: "Консультация с алгоритмом", description: "Стратегия покупки и последовательность действий.", phase: 0, prices: [10000, 12000, 14000, 16000, 18000], link: "https://kvartiry-peterburg.ru/combo/predvaritelnyj-algoritm-sdelki-2/" },
    { title: "Поиск и подбор вариантов", description: "Отбор объектов по вашим требованиям.", phase: 0, prices: [7500, 8750, 10000, 11250, 12500], link: "https://kvartiry-peterburg.ru/combo/poisk-i-podbor-variantov/" },
    { title: "Логистика просмотров без агента", description: "Организация маршрута и согласование встреч.", phase: 0, prices: [10000, 11000, 12000, 13000, 14000], link: "https://kvartiry-peterburg.ru/combo/logistika-prosmotrov-bez-agenta/" },
    { title: "Экспресс-проверка объекта", description: "Анализ только предоставленных документов.", phase: 0, prices: [3000, 5000, 7000, 9000, 11000], link: "https://kvartiry-peterburg.ru/combo/ekspress-proverka-obekta/" },
    { title: "Сопровождение просмотров", description: "Помощь агента при осмотре квартиры.", phase: 0, prices: [5000, 6500, 8000, 9500, 11000], link: "https://kvartiry-peterburg.ru/combo/soprovozhdenie-prosmotrov/" },
    { title: "Индивидуальная консультация", description: "Разбор конкретного вопроса о покупке.", phase: 0, prices: [3900, 4500, 5100, 5700, 6300], link: "https://kvartiry-peterburg.ru/combo/individualnaya-konsultacziya/" },
    { title: "Бронирование объекта и алгоритм сделки", description: "Согласование условий бронирования и плана покупки.", phase: 1, prices: [49500, 55000, 65000, 75000, 85000], link: "https://kvartiry-peterburg.ru/combo/bronirovanie-i-algoritm-sdelki/" },
    { title: "Юридическая экспертиза с заключением", description: "Юридический анализ объекта и собственников, письменное заключение и рекомендации.", phase: 1, prices: [30000, 30000, 30000, null, null], link: "https://kvartiry-peterburg.ru/combo/yuridicheskaya-ekspertiza1/" },
    { title: "Одобрение ипотеки", description: "Помощь с подготовкой ипотечной заявки.", phase: 1, prices: [15000, 15500, 16000, 16500, 17000], link: "https://kvartiry-peterburg.ru/combo/odobrenie-ipoteki/" },
    { title: "Подготовка с дополнительными параметрами", description: "План покупки с учётом сложных обстоятельств.", phase: 1, prices: [10000, 17500, 25000, 32500, 40000], link: "https://kvartiry-peterburg.ru/combo/podgotovka-k-sdelke-s-dopolnitelnymi-parametrami/" },
    { title: "Выездные переговоры", description: "Согласование условий в интересах покупателя.", phase: 1, prices: [10000, 11500, 13000, 14500, 16000], link: "https://kvartiry-peterburg.ru/combo/vyezdnye-peregovory/" },
    { title: "Проект договора купли-продажи и согласование с продавцом", description: "Подготовка проекта договора и обсуждение его условий.", phase: 1, prices: [5000, 7500, 10000, 12500, 15000], link: "https://kvartiry-peterburg.ru/combo/proekt-dogovora-kupli-prodazhi/" },
    { title: "Сделка: договор, расчёты, регистрация", description: "Организация подписания, расчётов и подачи документов.", phase: 2, prices: [55000, 65000, 75000, 85000, 95000], link: "https://kvartiry-peterburg.ru/combo/sdelka-dogovor-finansovye-raschety-registracziya/" },
    { title: "Сложные условия сделки", description: "Сопровождение дополнительных условий покупки.", phase: 2, prices: [4500, 5000, 6000, 7000, 8000], link: "https://kvartiry-peterburg.ru/combo/slozhnye-usloviya-sdelki/" },
    { title: "Акт приёма-передачи объекта", description: "Оформление приёмки недвижимости.", phase: 2, prices: [15000, 16000, 17000, 19000, 20000], link: "https://kvartiry-peterburg.ru/combo/akt-priema-peredachi/" },
  ],
};

// Ставка в процентах и минимальная комиссия для каждого диапазона.
const exclusiveRates = {
  sell: [[3, 150000], [3, 300000], [2.6, 600000], [2.6, 780000], [2.6, 738000]],
  buy: [[3, 150000], [2.5, 300000], [2, 500000], [2, 525000], [2, 700000]],
  pairedSell: [[3, 150000], [3, 300000], [2.6, 600000], [2.6, 660000], [2.6, 738000]],
  pairedBuy: [[2.5, 130000], [2.5, 250000], [2, 500000], [1.8, 600000], [1.8, 600000]],
};
