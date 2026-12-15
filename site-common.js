"use strict";

const $ = id => document.getElementById(id);

function node(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function tariffPhoneValid(value) {
  return /^[+\d\s()-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, ""));
}

function bindMail(form, getReport, subject = "Заявка на сопровождение сделки", validPhone = tariffPhoneValid) {
  const phone = form.elements.phone;
  phone.addEventListener("input", () => phone.setCustomValidity(""));
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validPhone(phone.value)) {
      phone.setCustomValidity(validPhone === tariffPhoneValid ? "Проверьте номер телефона с кодом города или оператора." : "Проверьте номер телефона");
      phone.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const report = getReport();
    const body = [report, fd.get("task"), "Имя: " + fd.get("name"), "Телефон: " + phone.value, fd.get("comment")].filter(Boolean).join("\n");
    const link = node("a", "Открыть письмо ещё раз");
    link.href = "mailto:info@kvartiry-peterburg.ru?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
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
