// IIFE (функция, которая вызывает себя сразу): применяем сохранённую тему
// как можно раньше, до отрисовки страницы, чтобы не мигало светлым фоном.
(function initTheme() {
  const theme = localStorage.getItem("theme");
  if (theme) {
    setTheme(theme);
  }
})();

// Ждём, пока браузер построит DOM: только тогда кнопки точно существуют.
document.addEventListener("DOMContentLoaded", () => {
  // Узнаём текущую тему по классу theme-* на <html> (его мог поставить код выше).
  const currentTheme = [...document.documentElement.classList]
    .find((cn) => cn.startsWith("theme-"))
    ?.replace("theme-", "");
  // Spread (...) превращает NodeList из querySelectorAll в обычный массив:
  // у массива есть forEach, find и другие удобные методы.
  const themeButtons = [
    ...document.querySelectorAll(".header__theme-menu-button"),
  ];
  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Имя темы зашито в класс кнопки: header__theme-menu-button_type_light.
      // Находим такой класс, режем по «_type_» и берём вторую часть.
      const chosenTheme = [...button.classList]
        .find((cn) => cn.includes("_type_"))
        .split("_type_")[1];
      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

function setTheme(theme) {
  // Сначала стираем все классы у <html>, потом вешаем ровно один theme-*:
  // так не останется двух тем одновременно.
  document.documentElement.className = "";
  document.documentElement.classList.add(`theme-${theme}`);
  // Запоминаем выбор в localStorage, чтобы тема пережила перезагрузку.
  localStorage.setItem("theme", theme);
}

function setActiveButton(buttonsArray, theme) {
  // Снимаем активность и блокировку со всех кнопок...
  buttonsArray.forEach((button) => {
    button.classList.remove("header__theme-menu-button_active");
    button.removeAttribute("disabled");
  });
  // ...и находим кнопку нужной темы.
  const target = buttonsArray.find((button) =>
    button.classList.contains(`header__theme-menu-button_type_${theme}`),
  );
  if (target) {
    target.classList.add("header__theme-menu-button_active");
    target.setAttribute("disabled", true);
  } else {
    // Если темы нет (режим «Авто»), подсвечиваем кнопку «Авто».
    const autoButton = document.querySelector(
      ".header__theme-menu-button_type_auto",
    );
    autoButton.classList.add("header__theme-menu-button_active");
    autoButton.setAttribute("disabled", true);
  }
}
