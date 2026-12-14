/* SHAMZE MALL – Google Analytics (property "SHAMZE MALL", stream G-54X5V23FPM).
   Loaded as a plain <script> in the <head> of every mall page.
   - page_view: automatic, one per store page (walking through a door loads the next page)
   - mall_enter: the visitor clicked the start overlay and began walking
   - product_click: a product was opened in a new tab (window.open from the store pages)
   Sends nothing outside shamze.com, so local testing does not pollute the reports. */
(function () {
  var ID = 'G-54X5V23FPM';
  if (!/(^|\.)shamze\.com$/.test(location.hostname)) return;

  var store = (location.pathname.match(/\/(lobby|electronics|books|toys|clothes)\//) || [])[1] || 'other';
  var arrived = false;
  try {
    var s = JSON.parse(sessionStorage.getItem('shamze.mall.walk') || 'null');
    arrived = !!(s && Date.now() - s.t < 15000);
  } catch (e) { }

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', ID, { mall_store: store, arrival: arrived ? 'walked_in' : 'direct' });

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(tag);

  var entered = false;
  document.addEventListener('click', function (e) {
    if (entered || !e.target.closest || !e.target.closest('#overlay')) return;
    entered = true;
    gtag('event', 'mall_enter', { mall_store: store });
  }, true);

  var open = window.open;
  window.open = function (url) {
    try {
      var u = new URL(url, location.href);
      var target = u.searchParams.get('link') || u.searchParams.get('query') || u.href;
      gtag('event', 'product_click', {
        mall_store: store,
        link_domain: u.hostname,
        product: String(target).slice(0, 100),
        transport_type: 'beacon'
      });
    } catch (e) { }
    return open.apply(window, arguments);
  };
})();
