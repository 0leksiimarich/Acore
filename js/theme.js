/* Застосування теми і стилю Acore. Перемикання — в налаштуваннях (settings.html).
 * Теми: dark / light. Стилі: material-you (за замовчуванням), material, classic.
 * Підключення у <head> після css/theme.css:
 * <script src="js/theme.js"></script>
 */
(function () {
    var t = localStorage.getItem('acore-theme') || 'dark';
    var st = localStorage.getItem('acore-style') || 'material-you';
    var h = document.documentElement;
    h.setAttribute('data-theme', t);
    h.setAttribute('data-style', st);
    function add(href) {
        var l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = href;
        document.head.appendChild(l);
    }
    if (t === 'light') add('css/theme-light.css');
    add('css/style-' + st + '.css');
})();
