"use strict";

// получаем элементики из хтмл
const loginForm = document.querySelector("#loginForm");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const rememberCheckbox = document.querySelector("#rememberMe");
const message = document.querySelector("#message");

// заранее заданные правильные данные 
const correctLogin = "student@example.com";
const correctPassword = "JavaScript8";

// регулярные сообщения для проверки 
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s()-]{10,20}$/;

// пароль мимнимум 8 символов с хотя бы одной буквой и цифрой 
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

// функция для проверки логина 
function validateLogin(login){
    return emailPattern.test(login) || phonePattern.test(login);
}

// функция для проверки пароля 
function validatePassword(password){
    return passwordPattern.test(password);
}

// функция для вывода сообщений
const showMessage = (text, color) => {
    message.textContent = text;
    message.style.color = color;
};

// функция для отображения сохраненных данных
function showSavedData() {
    const savedData = sessionStorage.getItem("userData");

    // если данные сохранены показываем их
    if (savedData) {
        const user = JSON.parse(savedData);
        let savedBlock = document.querySelector("#savedData");

        if (!savedBlock) {
            savedBlock = document.createElement("p");
            savedBlock.id = "savedData";
            loginForm.append(savedBlock);
        }

        savedBlock.textContent = `Сохраненный логин: ${user.login}. `+`Пароль: ${"*".repeat(user.password.length)}`;
    }
}

// обработчик события отправки формы 
loginForm.addEventListener("submit", (event) => {
    // не перезагружаем страницу
    event.preventDefault();

    //получаем значения полей 
    const login = loginInput.value.trim();
    const password = passwordInput.value;

    // проверяем логин
    if (!validateLogin(login)) {
        showMessage("Введите корректный email или номер телефона.", "gold");
        return;
    }

     // проверяем пароль
    if (!validatePassword(password)) {
        showMessage("Пароль должен содержать минимум 8 символов, буквы и цифры.", "gold");
        return;
    }

    //сравниваем введенные данные с правильными
    if (login == correctLogin && password == correctPassword) {
        showMessage("Вход выполнен успешно! Ура ура", "green");

        // созраняем данные, если пользователь выбрал ремембер ми
        if (rememberCheckbox.checked) {
            const userData = {
                login: login,
                password: password
            };

            sessionStorage.setItem("userData", JSON.stringify(userData));

            showSavedData();
        } else {
            sessionStorage.removeItem("userData");

            const savedBlock = document.querySelector("#savedData");

            if (savedBlock) {
                savedBlock.remove();
            }
        }
    } else {
        showMessage("Неверный логин или пароль. Попробуйте ещё раз.", "gold");
    }
});

// показываем сохраненные данные при загрузке стариницы 
showSavedData();