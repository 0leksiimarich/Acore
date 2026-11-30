/* Реклама Google AdSense. ВИМКНЕНО, поки в config.js не вказано ADSENSE_CLIENT.
 * Акаунт AdSense відкриває дорослий власник (18+). Після схвалення Google:
 *   1) у config.js вписати ADSENSE_CLIENT: "ca-pub-XXXXXXXXXXXXXXXX";
 *   2) у кожному слоті (data-slot) вказати ID рекламного блоку з AdSense;
 *   3) додати сторінку «Політика конфіденційності» і «Умови» (Google це вимагає).
 */
(function () {
    'use strict';
    const CFG = window.ACORE_CONFIG || {};
    const client = (CFG.ADSENSE_CLIENT || '').trim();
    if (!client) return;   // реклама вимкнена

    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    document.head.appendChild(s);

    // Слоти: <div class="ad-slot" data-slot="1234567890"></div> у потрібному місці сторінки
    document.querySelectorAll('.ad-slot[data-slot]').forEach(box => {
        const ins = document.createElement('ins');
        ins.className = 'adsbygoogle';
        ins.style.display = 'block';
        ins.setAttribute('data-ad-client', client);
        ins.setAttribute('data-ad-slot', box.getAttribute('data-slot'));
        ins.setAttribute('data-ad-format', 'auto');
        ins.setAttribute('data-full-width-responsive', 'true');
        box.appendChild(ins);
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* блокувальник реклами */ }
    });
})();
