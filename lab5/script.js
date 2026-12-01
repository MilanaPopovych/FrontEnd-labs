// Завдання 1: валідація форми за допомогою регулярних виразів
function validateForm(form) {
    const outputContent = document.getElementById("output-content");
    const fieldsConfig = [
        {
            element: form.pib,
            label: "ПІБ",
            /* ПІБ: прізвище з великої літери (мін. 2 символи), 
            пробіл та два ініціали з крапками */
            regex: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z'’-]+\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/
        },
        {
            element: form.group,
            label: "Група",
            // Група: дві великі літери, дефіс і дві цифри
            regex: /^[А-ЯІЇЄҐA-Z]{2}-\d{2}$/
        },
        {
            element: form.phone,
            label: "Телефон",
            /* код оператора у круглих дужках 
            та групи цифр через дефіс */
            regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
        },
        {
            element: form["id-card"],
            label: "ID-card",
            // дві великі літери, пробіл, символ № та 6 цифр
            regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
        },
        {
            element: form.faculty,
            label: "Факультет",
            // рівно 4 великі літери
            regex: /^[А-ЯІЇЄҐA-Z]{4}$/
        }
    ];
    let isAllValid = true;
    const validatedData = [];
    for (let i = 0; i < fieldsConfig.length; i++) {
        const field = fieldsConfig[i];
        const groupEl = field.element.parentElement;
        const value = field.element.value.trim();
        if (field.regex.test(value)) {
            groupEl.classList.remove("invalid");
            validatedData.push({ label: field.label, value: value });
        } else {
            groupEl.classList.add("invalid");
            isAllValid = false;
        }
    }
    if (isAllValid) {
        // Виведення даних на поточній сторінці
        let htmlResult = "";
        for (let i = 0; i < validatedData.length; i++) {
            htmlResult += `<p><strong>${validatedData[i].label}:</strong> ${validatedData[i].value}</p>`;
        }
        outputContent.innerHTML = htmlResult;
        // Виведення введеної інформації в окремому вікні
        const popupWindow = window.open("", "ValidatedDataWindow", "width=420,height=340");
        if (popupWindow) {
            popupWindow.document.write(`
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані</title>
                    <style>
                        body { font-family: "Times New Roman", serif; padding: 24px; line-height: 1.6; }
                        h2 { margin-top: 0; }
                        p { font-size: 18px; margin: 8px 0; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
                    ${htmlResult}
                </body>
                </html>
            `);
            popupWindow.document.close();
        }
    } else {
        outputContent.innerHTML = '<p class="placeholder-text">Виправте виділені червоним поля</p>';
    }
    // Повертаємо false, щоб сторінка не перезавантажувалася після перевірки
    return false;
}

// Завдання 2: Таблиця 6x6 (Варіант 7)
const VARIANT_NUMBER = 7;
// Генерація випадкового кольору
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
// Обробник наведення курсору миші (onmouseover)
function handleMouseOver(cell) {
    cell.style.backgroundColor = getRandomColor();
}
// Обробник одинарного кліку (onclick)
function handleCellClick(cell) {
    const colorPicker = document.getElementById("color-picker");
    cell.style.backgroundColor = colorPicker.value;
}
// Обробник подвійного кліку (ondblclick) зафарбовує рядки через один, починаючи з обраного
function handleCellDblClick(startRowIdx) {
    const table = document.getElementById("grid-table");
    const colorPicker = document.getElementById("color-picker");
    const chosenColor = colorPicker.value;
    const allRows = table.getElementsByTagName("tr");

    for (let r = startRowIdx; r < allRows.length; r += 2) {
        const rowCells = allRows[r].getElementsByTagName("td");
        for (let c = 0; c < rowCells.length; c++) {
            rowCells[c].style.backgroundColor = chosenColor;
        }
    }
}
// Ініціалізація таблиці 6x6 при завантаженні сторінки (onload)
function initTable() {
    const table = document.getElementById("grid-table");
    let counter = 1;
    for (let rowIdx = 0; rowIdx < 6; rowIdx++) {
        const tr = document.createElement("tr");
        for (let colIdx = 0; colIdx < 6; colIdx++) {
            const td = document.createElement("td");
            td.innerHTML = counter;
            if (counter === VARIANT_NUMBER) {
                td.className = "variant-cell";
                // Призначення подій через властивості HTML DOM
                td.onmouseover = function () {
                    handleMouseOver(this);
                };
                td.onclick = function () {
                    handleCellClick(this);
                };
                td.ondblclick = function () {
                    handleCellDblClick(rowIdx);
                };
            }
            tr.appendChild(td);
            counter++;
        }
        table.appendChild(tr);
    }
}