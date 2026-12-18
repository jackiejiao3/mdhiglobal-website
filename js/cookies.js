(function () {
  'use strict';
  const settings = document.getElementById('cookie-settings');
  const banner = document.createElement('section');
  banner.id = 'cookie-preferences';
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.innerHTML = `
    <div>
      <h2 id="cookie-title" tabindex="-1">Cookie Preferences</h2>
      <p>With your consent, we use analytics cookies to measure traffic and improve website performance. Learn more in our <a href="privacy.html">Privacy Policy</a>.</p>
    </div>
    <div class="cookie-actions">
      <button type="button" value="granted">Accept</button>
      <button type="button" value="denied">Reject</button>
    </div>`;
  banner.hidden = ['granted', 'denied'].includes(readAnalyticsChoice());
  document.body.appendChild(banner);

  function choose(value) {
    gtag('consent', 'update', {analytics_storage: value || 'denied'});
    try {
      if (value) localStorage.setItem('mdhiAnalytics', value);
      else localStorage.removeItem('mdhiAnalytics');
    } catch (error) {
      // Storage is blocked. The choice still applies to this page.
    }
    banner.hidden = Boolean(value);
  }

  settings.addEventListener('click', function (event) {
    event.preventDefault();
    choose(null);
    banner.querySelector('h2').focus();
  });
  banner.querySelectorAll('button').forEach(function (button) {
    button.addEventListener('click', function () {
      choose(button.value);
      settings.focus({preventScroll: true});
    });
  });
}());
