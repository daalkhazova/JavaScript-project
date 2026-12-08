// 1. Описание типов данных приложения
interface UserCredentials {
    login: string;
    password: string;
}

type MessageColor = "gold" | "green";

// 2. Получаем и типизируем DOM-элементы
const loginForm = document.querySelector<HTMLFormElement>("#loginForm");
const loginInput = document.querySelector<HTMLInputElement>("#login");
const passwordInput = document.querySelector<HTMLInputElement>("#password");
const rememberCheckbox = document.querySelector<HTMLInputElement>("#rememberMe");
const message = document.querySelector<HTMLElement>("#message");

// Заранее заданные правильные данные
const correctLogin: string = "student@example.com";
const correctPassword: string = "JavaScript8";

// Регулярные выражения для проверки
const emailPattern: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern: RegExp = /^\+?[0-9\s()-]{10,20}$/;

// Пароль минимум 8 символов с хотя бы одной буквой и цифрой
const passwordPattern: RegExp = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

// Функция для проверки логина
export function validateLogin(login: string): boolean {
    return emailPattern.test(login) || phonePattern.test(login);
}

// Функция для проверки пароля
export function validatePassword(password: string): boolean {
    return passwordPattern.test(password);
}

// Функция для вывода сообщений
const showMessage = (text: string, color: MessageColor): void => {
    if (!message) return;
    message.textContent = text;
    message.style.color = color;
};

// Функция для отображения сохраненных данных
function showSavedData(): void {
    const savedData = sessionStorage.getItem("userData");

    // Если данные сохранены, показываем их
    if (savedData && loginForm) {
        const user = JSON.parse(savedData) as UserCredentials;
        let savedBlock = document.querySelector<HTMLParagraphElement>("#savedData");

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
    loginForm.addEventListener("submit", (event: SubmitEvent): void => {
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
                const userData: UserCredentials = {
                    login,
                    password,
                };

                sessionStorage.setItem("userData", JSON.stringify(userData));
                showSavedData();
            } else {
                sessionStorage.removeItem("userData");

                const savedBlock = document.querySelector<HTMLElement>("#savedData");
                if (savedBlock) {
                    savedBlock.remove();
                }
            }
        } else {
            showMessage("Неверный логин или пароль. Попробуйте ещё раз.", "gold");
        }
    });
}