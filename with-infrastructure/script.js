"use strict";
// 2. Получаем и типизируем DOM-элементы
const loginForm = document.querySelector("#loginForm");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const rememberCheckbox = document.querySelector("#rememberMe");
const message = document.querySelector("#message");
// Заранее заданные правильные данные
const correctLogin = "student@example.com";
const correctPassword = "JavaScript8";
// Регулярные выражения для проверки
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s()-]{10,20}$/;
// Пароль минимум 8 символов с хотя бы одной буквой и цифрой
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
// Функция для проверки логина
function validateLogin(login) {
    return emailPattern.test(login) || phonePattern.test(login);
}
// Функция для проверки пароля
function validatePassword(password) {
    return passwordPattern.test(password);
}
// Функция для вывода сообщений
const showMessage = (text, color) => {
    if (!message)
        return;
    message.textContent = text;
    message.style.color = color;
};
// Функция для отображения сохраненных данных
function showSavedData() {
    const savedData = sessionStorage.getItem("userData");
    // Если данные сохранены, показываем их
    if (savedData && loginForm) {
        const user = JSON.parse(savedData);
        let savedBlock = document.querySelector("#savedData");
        if (!savedBlock) {
            savedBlock = document.createElement("p");
            savedBlock.id = "savedData";
            loginForm.append(savedBlock);
        }
        savedBlock.textContent = `Сохраненный логин: ${user.login}. Пароль: ${"*".repeat(user.password.length)}`;
    }
}
// Обработчик события отправки формы
if (loginForm && loginInput && passwordInput && rememberCheckbox) {
    loginForm.addEventListener("submit", (event) => {
        // Не перезагружаем страницу
        event.preventDefault();
        // Получаем значения полей
        const login = loginInput.value.trim();
        const password = passwordInput.value;
        // Проверяем логин
        if (!validateLogin(login)) {
            showMessage("Введите корректный email или номер телефона.", "gold");
            return;
        }
        // Проверяем пароль
        if (!validatePassword(password)) {
            showMessage("Пароль должен содержать минимум 8 символов, буквы и цифры.", "gold");
            return;
        }
        // Сравниваем введенные данные с правильными
        if (login === correctLogin && password === correctPassword) {
            showMessage("Вход выполнен успешно! Ура ура", "green");
            // Сохраняем данные, если пользователь выбрал Remember Me
            if (rememberCheckbox.checked) {
                const userData = {
                    login,
                    password,
                };
                sessionStorage.setItem("userData", JSON.stringify(userData));
                showSavedData();
            }
            else {
                sessionStorage.removeItem("userData");
                const savedBlock = document.querySelector("#savedData");
                if (savedBlock) {
                    savedBlock.remove();
                }
            }
        }
        else {
            showMessage("Неверный логин или пароль. Попробуйте ещё раз.", "gold");
        }
    });
}
