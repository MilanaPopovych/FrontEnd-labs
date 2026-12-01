const downloadBtn = document.getElementById("download-btn");
const statusMessage = document.getElementById("status-message");
const usersContainer = document.getElementById("users-container");

const API_URL = "https://randomuser.me/api/?results=5";

function renderUsers(users) {
    usersContainer.innerHTML = "";
    users.forEach((user) => {
        const card = document.createElement("article");
        card.className = "user-card";
        // Витягуємо поля: picture, cell, city, postcode, email
        const pictureUrl = user.picture.large;
        const cell = user.cell;
        const city = user.location.city;
        const postcode = user.location.postcode;
        const email = user.email;
        card.innerHTML = `
            <img src="${pictureUrl}" alt="Фото користувача (${city})">
            <div class="user-info">
                <p><strong>Cell:</strong> ${cell}</p>
                <p><strong>City:</strong> ${city}</p>
                <p><strong>Postcode:</strong> ${postcode}</p>
                <p><strong>E-mail:</strong> ${email}</p>
            </div>
        `;
        usersContainer.appendChild(card);
    });
}

function fetchUsersData() {
    downloadBtn.disabled = true;
    statusMessage.classList.remove("error");
    statusMessage.textContent = "Loading...";
    // Запит до зовнішнього API за допомогою fetch та обробка через ланцюжок Promise
    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP помилка! Статус: ${response.status}`);
            }
            return response.json(); // Повертає Promise з розпарсеним JSON
        })
        .then((data) => {
            renderUsers(data.results);
            statusMessage.textContent = "Success! :)";
        })
        .catch((error) => {
            console.error("Помилка отримання даних:", error);
            statusMessage.classList.add("error");
            statusMessage.textContent = "Помилка завантаження даних :(";
        })
        .finally(() => {
            downloadBtn.disabled = false;
        });
}
downloadBtn.addEventListener("click", fetchUsersData);