// PIXEL STUDIO: navigation, demos and local request draft

const demoLinks = {
  cafe: "../SimpleCafe/index.html",
  pc: "../Другое/index.html",
  drive: "../DriverPro/index.html"
};

// Smooth scrolling with sticky-header offset.
// Works for links to sections and to the order form.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // Select the service when a service card is clicked.
    const serviceName = link.dataset.service;
    if (serviceName) {
      const serviceSelect = document.querySelector("#client-service");
      if (serviceSelect) serviceSelect.value = serviceName;
    }
  });
});

// Demo links. Keep both the visual card and text link functional.
document.querySelectorAll(".demo-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const projectPath = demoLinks[link.dataset.demo];

    if (!projectPath) {
      alert("Для этого проекта пока не указан путь.");
      return;
    }

    window.location.href = projectPath;
  });
});

// Prepare a request draft locally. Nothing is sent or stored.
const form = document.querySelector("#order-form");
const resultBox = document.querySelector("#request-result");
const requestText = document.querySelector("#request-text");
const copyButton = document.querySelector("#copy-request");
const copyStatus = document.querySelector("#copy-status");

if (form && resultBox && requestText) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#client-name").value.trim();
    const business = document.querySelector("#client-business").value.trim();
    const service = document.querySelector("#client-service").value;
    const description = document.querySelector("#client-description").value.trim();

    if (!name || !service) {
      alert("Пожалуйста, заполни имя и выбери тип сайта.");
      return;
    }

    requestText.value =
`Заявка PIXEL STUDIO

Имя/ник: ${name}
Проект: ${business || "Не указано"}
Услуга: ${service}

Описание:
${description || "Не указано"}

Ориентировочная стоимость зависит от объёма проекта.`;

    resultBox.hidden = false;
    copyStatus.textContent = "";
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

if (copyButton && requestText && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(requestText.value);
      copyStatus.textContent = "Текст скопирован.";
    } catch {
      requestText.focus();
      requestText.select();
      copyStatus.textContent = "Выдели текст и скопируй его сочетанием Ctrl + C.";
    }
  });
}
