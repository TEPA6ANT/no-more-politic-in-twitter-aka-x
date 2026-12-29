// ==UserScript==
// @name         Удалить вкладку "Что происходит" и кнопку "Обзор"
// @namespace    http://tampermonkey.net/
// @version      0.28
// @description  Удаляет вкладку "Что происходит" и кнопку "Обзор" из X/Twitter
// @author       TEPA6ANT and Perplexity AI
// @match        https://twitter.com/*
// @match        https://x.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Функция для удаления элемента
    /*function removeWhatHappensTab() {
        const headings = document.querySelectorAll('h1, h2'); // Находим все заголовки
        headings.forEach(heading => {
            if (heading.innerText.includes("Что происходит")) { // Проверяем текст заголовка
                const section = heading.closest('section'); // Находим ближайший родительский элемент section
                if (section) {
                    section.style.display = 'none'; // Скрываем элемент
                }
            }
        });
    }*/

    //Они обновили дизайн (06.12.2026) , Вернули старый дизайн (07.12.2026)
    /*function removeWhatHappensTab_old() {
        // Находим ссылку на /explore/tabs/for-you
        const forYouLink = document.querySelector('a[href="/explore/tabs/for-you"]');
        if (forYouLink) {
            // Находим ближайший родительский <section>
            const section = forYouLink.closest('section');
            if (section) {
                section.style.display = 'none';
            }
        }
    }*/

    //Старый дизайн (дизайн для ниших), работает только в некоторых регионах (Россия)
    //[Где-то в 20-28 декабря 2026 года] Илон изменил структуру HTML, но внешне ничего не изменилось
    function removeWhatHappensTab_old() { //Илон опять что-то сделал
        const sidebar = document.querySelector('[data-testid="sidebarColumn"]') || document;
        const sections = sidebar.querySelectorAll('section[role="region"][aria-labelledby]');

        for (const section of sections) {
            if (section.dataset.tmHidden === '1') continue;

            // лента с aria-label -> div -> несколько div-элементов
            const feed = section.querySelector(':scope > div[aria-label] > div');
            if (!feed || feed.children.length < 5) continue;

            // подписки на людей — не трогаем
            if (section.querySelector('[data-testid="UserCell"]')) continue;

            // скрываем обёртку, чтобы пропал и заголовок «Что происходит»
            const target = section.parentElement || section;
            target.style.display = 'none';
            section.dataset.tmHidden = '1';
        }
    }

    //Новый дизайн (дизайн для богатых) (реально, красивый дизайн, как по мне), работает только в некоторых регионах (Гренландия)
    function removeWhatHappensTab() {
        // Находим ссылку на /explore/tabs/for-you
        const sections = document.querySelectorAll('section');
        for (const section of sections) {
            // Уже скрыт — пропускаем
            if (section.dataset.tmHidden === '1') continue;

            // Структурный признак №1: прямой потомок div > h2
            const header = section.querySelector(':scope > div > h2');
            if (!header) continue;

            // Структурный признак №2: вложенная section с ul > li (тренды)
            const list = section.querySelector(':scope > div > section ul');
            if (!list) continue;

            const items = list.querySelectorAll(':scope > li');
            if (items.length === 0) continue;

            section.style.display = 'none';
            section.dataset.tmHidden = '1';
        }
    }


    function removeExploreButton() {
        // Находим все ссылки, ведущие на /explore
        const exploreLinks = document.querySelectorAll('a[href="/explore"]');
        exploreLinks.forEach(link => {
            link.style.display = 'none';
        });
    }

    function removeElements() {
        removeWhatHappensTab_old(); //удалим как вернут новый
        removeWhatHappensTab();
        removeExploreButton();
    }

     // Создаем наблюдатель за изменениями в DOM
    const observer = new MutationObserver(removeElements);

    // Настройки наблюдателя
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Запускаем функцию при первой загрузке страницы
    removeElements()
})();
