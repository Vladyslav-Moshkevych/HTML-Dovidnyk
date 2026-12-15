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