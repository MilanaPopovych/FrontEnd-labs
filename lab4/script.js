// Завдання 1 - зміна фону та кольору тексту порядкових елементів
const bodyElements = Array.from(document.body.querySelectorAll("*"))
    .filter(el => el.tagName !== "SCRIPT");

if (bodyElements.length >= 9) {
    // Призначення id 8-му елементу (інд.7)
    bodyElements[7].id = "target-eighth";
    const eighthElement = document.getElementById("target-eighth");
    // Пошук 9 елемента (інд.8) через querySelector()
    bodyElements[8].setAttribute("target-ninth", "true");
    const ninthElement = document.querySelector('[target-ninth="true"]');
    // Обробники кліків для зміни кольору фону та тексту
    eighthElement.addEventListener("click", () => {
        eighthElement.classList.toggle("active-first");
    });
    ninthElement.addEventListener("click", () => {
        ninthElement.classList.toggle("active-second");
    });
}

// Завдання 2 - функціональні кнопки для зображення
const imageContainer = document.getElementById("image-container");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");
const IMAGE_SRC = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Valencia%2C_Ciudad_de_las_Ciencias_y_de_las_Artes.jpg/1280px-Valencia%2C_Ciudad_de_las_Ciencias_y_de_las_Artes.jpg";
const IMAGE_ALT = "Музей 'Місто мистецтв і наук' у Валенсії, Іспанія";
const LINK_HREF = "https://www.visitvalencia.com/";
const STEP = 60;       // крок зміни ширини в пікселях
const MIN_WIDTH = 180; // мінімальна ширина зображення
const MAX_WIDTH = 760; // максимальна ширина зображення

// Додати зображення після видалення
btnAdd.addEventListener("click", () => {
    let img = document.getElementById("city-image");
    if (!img) {
        const link = document.createElement("a");
        link.href = LINK_HREF;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.id = "city-link";

        img = document.createElement("img");
        img.id = "city-image";
        img.src = IMAGE_SRC;
        img.alt = IMAGE_ALT;
        img.style.width = "600px";

        link.appendChild(img);
        imageContainer.appendChild(link);
    }
});
// Збільшити зображення
btnZoomIn.addEventListener("click", () => {
    const img = document.getElementById("city-image");
    if (img) {
        const currentWidth = img.getBoundingClientRect().width;
        if (currentWidth + STEP <= MAX_WIDTH) {
            img.style.width = `${currentWidth + STEP}px`;
        }
    }
});
// Зменшити зображення
btnZoomOut.addEventListener("click", () => {
    const img = document.getElementById("city-image");
    if (img) {
        const currentWidth = img.getBoundingClientRect().width;
        if (currentWidth - STEP >= MIN_WIDTH) {
            img.style.width = `${currentWidth - STEP}px`;
        }
    }
});
// Видалити зображення
btnRemove.addEventListener("click", () => {
    const link = document.getElementById("city-link");
    const img = document.getElementById("city-image");
    if (link) {
        link.remove();
    } else if (img) {
        img.remove();
    }
});