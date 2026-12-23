const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

// Відкриття та закриття меню
menuButton.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕ Закрити меню" : "☰ Меню";
});

// Закриття меню після натискання на посилання
mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰ Меню";
    });
});

// Зміна тексту
document.getElementById("change-text").addEventListener("click", function () {
    document.getElementById("demo-text").textContent =
        "Текст успішно змінено за допомогою JavaScript!";
});

// Зміна кольору
document.getElementById("change-color").addEventListener("click", function () {
    document.getElementById("demo-text").style.color = "blue";
});

// Додавання нового елемента
document.getElementById("add-element").addEventListener("click", function () {
    const newText = document.createElement("p");

    newText.textContent =
        "Цей елемент створений за допомогою JavaScript!";

    document.getElementById("new-element").appendChild(newText);
});
