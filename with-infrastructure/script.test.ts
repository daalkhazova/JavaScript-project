import { describe, it, expect, beforeEach, vi } from 'vitest';
import { validateLogin, validatePassword } from './script';

describe('Проверка валидации логина и пароля', () => {
    it('пропускает корректный email', () => {
        expect(validateLogin('student@example.com')).toBe(true);
        expect(validateLogin('daria.ivanova@mail.ru')).toBe(true);
    });

    it('пропускает корректный номер телефона', () => {
        expect(validateLogin('+7 999 123-45-67')).toBe(true);
        expect(validateLogin('89123456789')).toBe(true);
    });

    it('отклоняет неправильный логин', () => {
        expect(validateLogin('prosto_text')).toBe(false);
        expect(validateLogin('12345')).toBe(false);
        expect(validateLogin('')).toBe(false);
    });

    it('пропускает надежный пароль (от 8 символов, буквы и цифры)', () => {
        expect(validatePassword('JavaScript8')).toBe(true);
        expect(validatePassword('pass1234')).toBe(true);
    });

    it('отклоняет слабый или короткий пароль', () => {
        expect(validatePassword('12345')).toBe(false);       // слишком короткий
        expect(validatePassword('abcdefgh')).toBe(false);    // нет цифр
        expect(validatePassword('12345678')).toBe(false);    // нет букв
    });
});

describe('Проверка работы формы входа (DOM и sessionStorage)', () => {
    beforeEach(async () => {
        // Очищаем память перед каждым тестом и сбрасываем модули
        sessionStorage.clear();
        vi.resetModules();

        // Создаем нужную HTML-разметку для скрипта
        document.body.innerHTML = `
            <form id="loginForm">
                <input id="login" type="text" />
                <input id="password" type="password" />
                <input id="rememberMe" type="checkbox" />
                <button type="submit">Войти</button>
            </form>
            <div id="message"></div>
        `;

        // Подключаем скрипт заново, чтобы он нашел свежие элементы на странице
        await import('./script');
    });

    it('выводит сообщение об успешном входе при правильных данных', () => {
        const form = document.querySelector<HTMLFormElement>('#loginForm')!;
        const loginInput = document.querySelector<HTMLInputElement>('#login')!;
        const passwordInput = document.querySelector<HTMLInputElement>('#password')!;
        const message = document.querySelector<HTMLElement>('#message')!;

        loginInput.value = 'student@example.com';
        passwordInput.value = 'JavaScript8';

        form.dispatchEvent(new Event('submit'));

        expect(message.textContent).toBe('Вход выполнен успешно! Ура ура');
        expect(message.style.color).toBe('green');
    });

    it('показывает ошибку, если логин или пароль неверные', () => {
        const form = document.querySelector<HTMLFormElement>('#loginForm')!;
        const loginInput = document.querySelector<HTMLInputElement>('#login')!;
        const passwordInput = document.querySelector<HTMLInputElement>('#password')!;
        const message = document.querySelector<HTMLElement>('#message')!;

        loginInput.value = 'wrong@example.com';
        passwordInput.value = 'JavaScript8';

        form.dispatchEvent(new Event('submit'));

        expect(message.textContent).toBe('Неверный логин или пароль. Попробуйте ещё раз.');
        expect(message.style.color).toBe('gold');
    });

    it('сохраняет данные в sessionStorage, если отмечена галочка Remember Me', () => {
        const form = document.querySelector<HTMLFormElement>('#loginForm')!;
        const loginInput = document.querySelector<HTMLInputElement>('#login')!;
        const passwordInput = document.querySelector<HTMLInputElement>('#password')!;
        const rememberCheckbox = document.querySelector<HTMLInputElement>('#rememberMe')!;

        loginInput.value = 'student@example.com';
        passwordInput.value = 'JavaScript8';
        rememberCheckbox.checked = true;

        form.dispatchEvent(new Event('submit'));

        const saved = sessionStorage.getItem('userData');
        expect(saved).not.toBeNull();
        expect(JSON.parse(saved!)).toEqual({
            login: 'student@example.com',
            password: 'JavaScript8',
        });

        const savedBlock = document.querySelector('#savedData');
        expect(savedBlock?.textContent).toBe('Сохраненный логин: student@example.com. Пароль: ***********');
    });
});
