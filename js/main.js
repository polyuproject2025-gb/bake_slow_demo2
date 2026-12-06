/**
 * 慢焙甜室 Slow Bake Studio — 主互動腳本
 * 功能：
 * 1. 手機版選單開關
 * 2. 產品頁分類篩選
 * 3. 產品頁蛋糕尺寸切換（自動更新價錢與 WhatsApp 預填訊息）
 * 4. GTM / GA4 dataLayer 事件追蹤：whatsapp_click
 */

(function () {
  'use strict';

  // TODO: 上線前請將以下號碼改為實際 WhatsApp 電話（保留 852，不含 + 或空格）
  var WHATSAPP_NUMBER = '85265420000';

  // 確保 dataLayer 已初始化（即使尚未填入 GTM ID 亦不會報錯）
  window.dataLayer = window.dataLayer || [];

  /**
   * 1. 手機版導覽列開關
   */
  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /**
   * 2. 產品分類篩選（products.html）
   */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selectedCategory = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          var cardCategory = card.getAttribute('data-category');
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  /**
   * 3. 蛋糕尺寸切換（更新價錢及 WhatsApp 落單連結）
   */
  var sizeSelectors = document.querySelectorAll('.size-selector');

  sizeSelectors.forEach(function (selector) {
    var pills = selector.querySelectorAll('.size-pill');
    var card = selector.closest('.product-card');
    if (!card) return;

    var priceEl = card.querySelector('.product-price');
    var waBtn = card.querySelector('[data-whatsapp-link]');
    var productTitle = card.getAttribute('data-product-name') || '';

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');

        var size = pill.getAttribute('data-size') || '';
        var price = pill.getAttribute('data-price') || '';

        if (priceEl && price) {
          priceEl.textContent = 'HK$' + price;
        }

        if (waBtn) {
          waBtn.setAttribute('data-product-size', size);
          waBtn.setAttribute('data-product-price', price);

          var message =
            '你好慢焙甜室！我想預訂「' +
            productTitle +
            '」（' +
            size +
            '，HK$' +
            price +
            '），請問邊日可以取餅？';
          waBtn.setAttribute(
            'href',
            'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message)
          );
        }
      });
    });
  });

  /**
   * 4. GTM / GA4 dataLayer 事件追蹤：whatsapp_click
   * 只要點擊任何帶有 data-whatsapp-link 屬性的連結或按鈕，即推送事件到 dataLayer
   */
  document.addEventListener('click', function (event) {
    var waLink = event.target.closest('[data-whatsapp-link]');
    if (!waLink) return;

    var locationLabel = waLink.getAttribute('data-wa-location') || 'unknown';
    var productName = waLink.getAttribute('data-product-name') || '';
    var productSize = waLink.getAttribute('data-product-size') || '';
    var productPrice = waLink.getAttribute('data-product-price') || '';

    window.dataLayer.push({
      event: 'whatsapp_click',
      whatsapp_location: locationLabel,
      product_name: productName,
      product_size: productSize,
      product_price: productPrice ? Number(productPrice) : undefined,
      page_path: window.location.pathname,
      page_title: document.title
    });
  });
})();
