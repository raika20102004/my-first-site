const translations = {
    ky: {
        'hero-title': 'Органикалык айыл чарба – Кыргызстандын келечеги',
        'hero-subtitle': 'Биз таза продукцияны өндүрүүчүлөрдү бириктирип, стандарттарды өнүктүрөбүз жана экспортко колдоо көрсөтөбүз.',
        'btn-member': 'Ассоциациянын мүчөсү болуу',
        'btn-catalog': 'Продукция каталогу',
        // ... все остальные тексты
    },
    ru: {
        'hero-title': 'Органическое сельское хозяйство — будущее Кыргызстана',
        'hero-subtitle': 'Мы объединяем производителей чистой продукции, развиваем стандарты и поддерживаем экспорт.',
        'btn-member': 'Стать членом ассоциации',
        'btn-catalog': 'Каталог продукции',
        // ...
    },
    en: {
        'hero-title': 'Organic agriculture is the future of Kyrgyzstan',
        'hero-subtitle': 'We unite clean producers, develop standards and support exports.',
        'btn-member': 'Become a member',
        'btn-catalog': 'Product catalog',
        // ...
    }
};
function changeLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    // подсветка активной кнопки
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}
document.querySelectorAll('.btn-small').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Функция регистрации будет доступна после входа в личный кабинет.');
        // или перенаправление: window.location.href = '/register?course=...'
    });
});
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Сообщение отправлено (демо-режим).');
});