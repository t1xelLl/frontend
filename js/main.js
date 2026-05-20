(function() {
    'use strict';

    function setActiveMenuItem() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const menuItems = document.querySelectorAll('nav a');

        menuItems.forEach(item => {
            if (item.getAttribute('href') === currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    window.addEventListener('load', function() {

        const loadTime = performance.now()



        const pageName = window.location.pathname.split('/').pop() || 'index.html';

        const timeInSeconds = (loadTime / 1000).toFixed(3);
        const timeText = timeInSeconds + 's';

        setActiveMenuItem();

        const footer = document.querySelector('footer');
        if (footer) {
            const statsElement = document.createElement('div');
            statsElement.textContent = `Страница "${pageName}" загружена за ${timeText}`;
            statsElement.style.marginTop = '80px';
            statsElement.style.textAlign = 'center';
            statsElement.style.color = '#bdc3c7';
            statsElement.style.fontSize = '14px';
            footer.appendChild(statsElement);
        }

        console.log(`Страница "${pageName}" загружена за ${timeText}`);
    });
})();