document.addEventListener('DOMContentLoaded', () => {
    // Элементы страниц
    const loginForm = document.getElementById('login-form');
    const loginPage = document.getElementById('login-page');
    const ratingPage = document.getElementById('rating-page');

    // Элементы модального окна
    const menuBtn = document.getElementById('menu-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const createRatingForm = document.getElementById('create-rating-form');

    // 1. Переход со страницы логина на страницу рейтингов
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы
        loginPage.classList.add('hidden');
        ratingPage.classList.remove('hidden');
    });

    // 2. Открытие модального окна по кнопке меню (бургер/кнопка сбоку)
    menuBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('hidden');
    });

    // 3. Закрытие модального окна при клике на крестик
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
    });

    // 4. Закрытие модального окна при клике на серый фон вокруг него
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.add('hidden');
        }
    });

    // 5. Обработка отправки формы в модальном окне
    createRatingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Рейтинг успешно создан!');
        modalOverlay.classList.add('hidden');
        createRatingForm.reset(); // Сброс полей формы
    });
});