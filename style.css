const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

// Відкриття та закриття мобільного меню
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
function changeText() {
    document.getElementById("demo").innerText =
        "Текст успішно змінено за допомогою JavaScript!";
}

// Зміна кольору
function changeColor() {
    document.getElementById("demo").style.color = "blue";
}

// Додавання нового елемента
function addElement() {
    let newText = document.createElement("p");
    newText.innerText = "Цей елемент створений за допомогою JavaScript!";
    document.getElementById("newElement").appendChild(newText);
}
