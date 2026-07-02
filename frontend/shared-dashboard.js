// shared-dashboard.js
// Common behaviour used by every module page (APM, Metrics, Infrastructure,
// AI Observability, Settings, Datadog Integration, Realtime, Alerts, Monitors,
// Dashboards, Integrations, Reports).

(function () {
  var user = sessionStorage.getItem('user') || 'admin';
  var role = sessionStorage.getItem('role') || 'admin';
  var initial = user.charAt(0).toUpperCase();
  var fullName = user.charAt(0).toUpperCase() + user.slice(1) + ' User';

  // Populate every avatar / name placeholder on the page
  document.querySelectorAll('[data-user-avatar]').forEach(function (el) {
    el.textContent = initial;
  });
  document.querySelectorAll('[data-user-name]').forEach(function (el) {
    el.textContent = fullName;
  });
  document.querySelectorAll('[data-user-role]').forEach(function (el) {
    el.textContent = role.charAt(0).toUpperCase() + role.slice(1);
  });

  // Turn any <div class="chart" data-bars="10,20,30"></div> into bar charts
  document.querySelectorAll('.chart[data-bars]').forEach(function (chart) {
    var values = chart.getAttribute('data-bars').split(',').map(Number);
    var max = Math.max.apply(null, values.concat([1]));
    values.forEach(function (v) {
      var bar = document.createElement('div');
      var pct = Math.max(4, Math.round((v / max) * 100));
      bar.className = 'bar';
      bar.style.height = pct + '%';
      bar.title = v;
      chart.appendChild(bar);
    });
  });

  // Global logout used by every module page's sidebar.
  // shared-dashboard.js is only ever loaded from a module subfolder
  // (e.g. frontend/apm/index.html), one level below login.html.
  window.logout = function () {
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('role');
    window.location.href = '../login.html';
  };
})();
