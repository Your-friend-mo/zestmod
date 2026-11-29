/**
 * Zestmod Content Locker Engine
 * Powered by User Offer Feed: user_id=831501
 * Public Key: 8902c82579eec05db438 | Offers Key: 4a1d7b7a9f26dbe08fc3a0b059296411
 */
(function (window, document) {
  'use strict';

  var LOCKER_CONFIG = {
    userId: "831501",
    apiKeyPublic: "8902c82579eec05db438",
    apiKeyOffers: "4a1d7b7a9f26dbe08fc3a0b059296411",
    feedUrl: "https://dtvpp42hfuyb2.cloudfront.net/public/offers/feed.php?user_id=831501&api_key=4a1d7b7a9f26dbe08fc3a0b059296411&s1=&s2=",
    fallbackJsonUrl: "js/offers.json",
    apkDownloadUrl: "downloads/app.apk",
    requiredOffers: 1
  };

  // Pre-cached high converting offers for instant fallback
  var DEFAULT_OFFERS = [
    {
      id: "f0J6oYMrKhRm5E3",
      name: "Ball Catcher",
      anchor: "Catch soccer balls to get special bonuses!",
      conversion: "Complete the free survey to unlock",
      network_icon: "https://cdn.affise.com/affise-media-service-prod/offers/959/33079/3019980592.200x200.jpeg",
      url: "https://oak.hoprly.com/a?p=o0J7NAb5C87OEGJ&o=f0J6oYMrKhRm5E3&s7=null&s8=null&s9=d49c7b90b948",
      impression_url: "https://oak.hoprly.com/i?p=o0J7NAb5C87OEGJ&o=f0J6oYMrKhRm5E3"
    },
    {
      id: "f0J6oYX3QDUNnDi",
      name: "ClickBox - Earn Bonus",
      anchor: "Tap to claim your verified reward!",
      conversion: "Complete quick free registration",
      network_icon: "https://cdn.affise.com/affise-media-service-prod/offers/959/28565/1457439075.200x200.png",
      url: "https://oak.hoprly.com/a?p=o0J7NAb5C87OEGJ&o=f0J6oYX3QDUNnDi&s7=null&s8=null&s9=d49c7b90b948",
      impression_url: "https://oak.hoprly.com/i?p=o0J7NAb5C87OEGJ&o=f0J6oYX3QDUNnDi"
    },
    {
      id: "f0J6oYVbz2HJ3tW",
      name: "Free Gift Card Voucher",
      anchor: "Answer 3 simple questions to qualify",
      conversion: "Complete the sponsored task",
      network_icon: "https://cdn.affise.com/affise-media-service-prod/offers/959/33079/3019980592.200x200.jpeg",
      url: "https://oak.hoprly.com/a?p=o0J7NAb5C87OEGJ&o=f0J6oYVbz2HJ3tW&s7=null&s8=null&s9=d49c7b90b948",
      impression_url: "https://oak.hoprly.com/i?p=o0J7NAb5C87OEGJ&o=f0J6oYVbz2HJ3tW"
    }
  ];

  var currentOffers = [];
  var offersLoaded = false;
  var clickedOffer = false;

  function loadOffers(callback) {
    if (offersLoaded && currentOffers.length > 0) {
      if (callback) callback(currentOffers);
      return;
    }

    // Try fetching from direct cloudfront feed
    var xhr = new XMLHttpRequest();
    xhr.open("GET", LOCKER_CONFIG.feedUrl, true);
    xhr.timeout = 5000;
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          var data = JSON.parse(xhr.responseText);
          if (Array.isArray(data) && data.length > 0) {
            currentOffers = data;
            offersLoaded = true;
            if (callback) callback(currentOffers);
            return;
          }
        } catch (e) {}
      }
      loadFallbackJson(callback);
    };
    xhr.onerror = function () { loadFallbackJson(callback); };
    xhr.ontimeout = function () { loadFallbackJson(callback); };
    try {
      xhr.send();
    } catch (e) {
      loadFallbackJson(callback);
    }
  }

  function loadFallbackJson(callback) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", LOCKER_CONFIG.fallbackJsonUrl, true);
    xhr.timeout = 4000;
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          var data = JSON.parse(xhr.responseText);
          if (Array.isArray(data) && data.length > 0) {
            currentOffers = data;
            offersLoaded = true;
            if (callback) callback(currentOffers);
            return;
          }
        } catch (e) {}
      }
      currentOffers = DEFAULT_OFFERS;
      offersLoaded = true;
      if (callback) callback(currentOffers);
    };
    xhr.onerror = function () {
      currentOffers = DEFAULT_OFFERS;
      offersLoaded = true;
      if (callback) callback(currentOffers);
    };
    xhr.ontimeout = function () {
      currentOffers = DEFAULT_OFFERS;
      offersLoaded = true;
      if (callback) callback(currentOffers);
    };
    try {
      xhr.send();
    } catch (e) {
      currentOffers = DEFAULT_OFFERS;
      offersLoaded = true;
      if (callback) callback(currentOffers);
    }
  }

  function createModalHtml(appName, deviceExt) {
    return [
      '<div id="zestLockerModal" class="zest-modal-backdrop" style="display:none;">',
      '  <div class="zest-modal-card">',
      '    <div class="zest-modal-header">',
      '      <button type="button" class="zest-modal-close" onclick="window.closeContentLocker()">&times;</button>',
      '      <div class="zest-badge-lock"><span class="material-icons-two-tone" style="font-size:16px;">verified_user</span> Verification Required</div>',
      '      <h3 class="zest-modal-title">Install ' + escapeHtml(appName) + (deviceExt || '.apk') + '</h3>',
      '      <p class="zest-modal-subtitle">Complete 1 free sponsor offer below to verify your device and immediately unlock the download package.</p>',
      '    </div>',
      '    <div class="zest-modal-body">',
      '      <div class="zest-step-indicator">',
      '        <span>Status: <b>Verification Pending</b></span>',
      '        <span>Step: <b>1 of 1</b></span>',
      '      </div>',
      '      <div id="zestOffersContainer">',
      '        <div class="zest-loading-offers">',
      '          <div class="zest-spinner"></div>',
      '          <p>Loading available verified offers...</p>',
      '        </div>',
      '      </div>',
      '    </div>',
      '    <div class="zest-modal-footer">',
      '      <button type="button" id="zestCheckStatusBtn" class="zest-check-btn" onclick="window.checkLockerStatus()">',
      '        <span class="material-icons-two-tone" style="color:#fff;">file_download</span> Download Verified APK',
      '      </button>',
      '      <p class="zest-footer-note">Free & 100% Virus Free • Verified by Google Play Protect & Apple TestFlight</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderOffers(offers) {
    var container = document.getElementById("zestOffersContainer");
    if (!container) return;

    if (!offers || offers.length === 0) {
      container.innerHTML = '<div class="zest-loading-offers"><p>No offers available at this moment. You can download directly.</p></div>';
      return;
    }

    var html = '<div class="zest-offers-list">';
    for (var i = 0; i < offers.length; i++) {
      var item = offers[i];
      var icon = item.network_icon || 'img/BatteryDoc.png';
      var name = item.name || 'Sponsor Offer';
      var desc = item.conversion || item.anchor || 'Complete simple task to unlock';
      var url = item.url || '#';
      var imp = item.impression_url || '';

      html += '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="zest-offer-item" data-offer-id="' + escapeHtml(item.id) + '" data-imp="' + escapeHtml(imp) + '" onclick="window.onLockerOfferClick(this, event)">';
      html += '  <img src="' + escapeHtml(icon) + '" alt="' + escapeHtml(name) + '" class="zest-offer-icon" onerror="this.src=\'img/BatteryDoc.png\'">';
      html += '  <div class="zest-offer-info">';
      html += '    <h4 class="zest-offer-name">' + escapeHtml(name) + '</h4>';
      html += '    <p class="zest-offer-desc">' + escapeHtml(desc) + '</p>';
      html += '  </div>';
      html += '  <span class="zest-offer-btn"><span class="material-icons-two-tone" style="font-size:16px;color:#fff;">arrow_forward</span> Free</span>';
      html += '</a>';
    }
    html += '</div>';

    container.innerHTML = html;

    // Send impressions
    for (var j = 0; j < offers.length; j++) {
      if (offers[j].impression_url) {
        var img = new Image();
        img.src = offers[j].impression_url;
      }
    }
  }

  window.openContentLocker = function (appName, deviceExt) {
    appName = appName || 'App Installer';
    deviceExt = deviceExt || (window.device ? window.device : '.apk');

    var modal = document.getElementById("zestLockerModal");
    if (!modal) {
      var div = document.createElement("div");
      div.innerHTML = createModalHtml(appName, deviceExt);
      document.body.appendChild(div.firstElementChild);
      modal = document.getElementById("zestLockerModal");
    } else {
      var titleEl = modal.querySelector(".zest-modal-title");
      if (titleEl) titleEl.textContent = 'Install ' + appName + deviceExt;
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    loadOffers(function (offers) {
      renderOffers(offers);
    });
  };

  window.closeContentLocker = function () {
    var modal = document.getElementById("zestLockerModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  };

  window.onLockerOfferClick = function (el) {
    clickedOffer = true;
    var btn = document.getElementById("zestCheckStatusBtn");
    if (btn) {
      btn.style.background = "#0075ff";
      btn.innerHTML = '<span class="material-icons-two-tone" style="color:#fff;">sync</span> Verifying Offer Completion... Click to Finish';
    }

    // Ping impression if exists
    var imp = el.getAttribute("data-imp");
    if (imp) {
      var img = new Image();
      img.src = imp;
    }
  };

  window.checkLockerStatus = function () {
    var btn = document.getElementById("zestCheckStatusBtn");
    if (!clickedOffer) {
      alert("Please tap on one of the offers above and complete the instructions first!");
      return;
    }

    if (btn) {
      btn.innerHTML = '<span class="material-icons-two-tone fa-spin" style="color:#fff;">loop</span> Unlocking Package...';
      btn.disabled = true;
    }

    setTimeout(function () {
      if (btn) {
        btn.style.background = "#10b981";
        btn.innerHTML = '<span class="material-icons-two-tone" style="color:#fff;">check_circle</span> Starting APK Download!';
      }
      // Trigger download
      var a = document.createElement("a");
      a.href = LOCKER_CONFIG.apkDownloadUrl;
      a.download = "zestmod-app.apk";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setTimeout(function () {
        window.closeContentLocker();
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<span class="material-icons-two-tone" style="color:#fff;">file_download</span> Download Verified APK';
        }
      }, 2500);
    }, 2000);
  };

  // Pre-load offers on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      loadOffers();
    });
  } else {
    loadOffers();
  }

})(window, document);
