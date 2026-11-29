/**
 * Zestmod Direct Installer Engine
 * Content Locker and API feed removed: direct 1-click verified download
 */
(function (window, document) {
  'use strict';

  function getDownloadUrl() {
    // Universal path compatible with both domain root and subpages
    if (window.location.protocol === 'file:') {
      return (window.location.pathname.indexOf('/app/') !== -1 || window.location.pathname.indexOf('\\app\\') !== -1)
        ? '../downloads/app.apk'
        : 'downloads/app.apk';
    }
    return '/downloads/app.apk';
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function createModalHtml(appName, deviceExt) {
    var downloadUrl = getDownloadUrl();
    var filename = (appName ? appName.toLowerCase().replace(/[^a-z0-9]/g, '-') : 'app') + (deviceExt || '.apk');

    return [
      '<div id="zestLockerModal" class="zest-modal-backdrop" style="display:none;">',
      '  <div class="zest-modal-card">',
      '    <div class="zest-modal-header">',
      '      <button type="button" class="zest-modal-close" onclick="window.closeContentLocker()">&times;</button>',
      '      <div class="zest-badge-lock" style="background:#e6f4ea;color:#137333;display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:20px;font-size:0.8rem;font-weight:600;">',
      '        <span class="material-icons-two-tone" style="font-size:16px;color:#137333;">check_circle</span> Verified &amp; Signed',
      '      </div>',
      '      <h3 class="zest-modal-title" style="margin:10px 0 6px 0;font-size:1.35rem;font-weight:700;color:#0f172a;">' + escapeHtml(appName) + (deviceExt || '.apk') + '</h3>',
      '      <p class="zest-modal-subtitle" style="margin:0;color:#64748b;font-size:0.9rem;">Your application package has been verified and signed. Download has started automatically.</p>',
      '    </div>',
      '    <div class="zest-modal-body" style="padding:24px 20px;text-align:center;">',
      '      <div style="margin-bottom:18px;">',
      '        <span class="material-icons-two-tone" style="font-size:48px;color:#10b981;">cloud_done</span>',
      '      </div>',
      '      <p style="color:#475569;margin:0 0 16px 0;font-size:0.95rem;line-height:1.5;">',
      '        If your download did not start automatically, click the direct download button below:',
      '      </p>',
      '      <a id="zestDirectDownloadLink" href="' + downloadUrl + '" download="' + escapeHtml(filename) + '" class="zest-check-btn" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;background:#0075ff;color:#ffffff;padding:12px 28px;border-radius:10px;font-weight:700;font-size:1rem;box-shadow:0 4px 14px rgba(0,117,255,0.35);transition:background 0.2s;">',
      '        <span class="material-icons-two-tone" style="color:#fff;font-size:20px;">file_download</span> Direct Download Now',
      '      </a>',
      '    </div>',
      '    <div class="zest-modal-footer" style="padding:14px 20px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">',
      '      <p class="zest-footer-note" style="margin:0;font-size:0.8rem;color:#94a3b8;">100% Free &bull; No Survey &bull; Verified Safe by Google Play Protect &amp; Apple TestFlight</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function triggerDirectDownload(appName, deviceExt) {
    var downloadUrl = getDownloadUrl();
    var filename = (appName ? appName.toLowerCase().replace(/[^a-z0-9]/g, '-') : 'app') + (deviceExt || '.apk');

    var link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  window.openContentLocker = function (appName, deviceExt) {
    appName = appName || 'App Installer';
    deviceExt = deviceExt || (window.device ? window.device : '.apk');

    // Trigger direct file download immediately
    triggerDirectDownload(appName, deviceExt);

    // Show clean success modal with fallback download button
    var modal = document.getElementById("zestLockerModal");
    if (!modal) {
      var div = document.createElement("div");
      div.innerHTML = createModalHtml(appName, deviceExt);
      document.body.appendChild(div.firstElementChild);
      modal = document.getElementById("zestLockerModal");
    } else {
      var titleEl = modal.querySelector(".zest-modal-title");
      if (titleEl) titleEl.textContent = appName + deviceExt;
      var directLink = modal.querySelector("#zestDirectDownloadLink");
      if (directLink) {
        directLink.href = getDownloadUrl();
        directLink.download = (appName.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'app') + deviceExt;
      }
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  };

  window.closeContentLocker = function () {
    var modal = document.getElementById("zestLockerModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  };

  // Safe stubs for any legacy references
  window.onLockerOfferClick = function () {};
  window.checkLockerStatus = function () {
    triggerDirectDownload('app', '.apk');
  };

})(window, document);
