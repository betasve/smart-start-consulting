// Cookie-free visit statistics with GoatCounter (see the privacy policy).
// GoatCounter sets no cookies and stores no personal data, so it runs without cookie consent
// and also counts the visitors who reject or ignore the cookie banner.
// It counts page views, the ad a visit came from, and leads (via window.countEvent).
(function () {
    var ENDPOINT = 'https://smartstartconsulting.goatcounter.com/count';

    var queue = [];
    var ready = false;

    function send(name) {
        window.goatcounter.count({ path: name, title: name, event: true });
    }

    // Used by tracking.js and site.js, e.g. countEvent('generate_lead')
    window.countEvent = function (name) {
        if (ready) send(name);
        else queue.push(name);
    };

    // Visits from an ad: count which ad, e.g. "ad/2026-11-free-audit-en-bg/proof"
    var params = new URLSearchParams(location.search);
    if (params.get('utm_content')) {
        window.countEvent('ad/' + (params.get('utm_campaign') || 'unknown') + '/' + params.get('utm_content'));
    }

    window.goatcounter = window.goatcounter || {};
    window.goatcounter.endpoint = ENDPOINT;

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.setAttribute('data-goatcounter', ENDPOINT);
    script.onload = function () {
        ready = true;
        queue.forEach(send);
        queue = [];
    };
    document.head.appendChild(script);
})();
