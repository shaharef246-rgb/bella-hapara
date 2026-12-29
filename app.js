// ============================================================
// בלה הפרה — לוגיקת האתר (בצד הדפדפן בלבד)
// כרגע התגובות אינן נשמרות בשרת — הטופס מחזיר תשובה מוזרה ומנקה את השדות.
// בעתיד, כשייחובר בסיס נתונים (כמו Firestore), הפונקציה extractCommentPayload
// כבר מכינה את מבנה הנתונים המלא (כולל rating בין 1 ל-5, productId / target).
// ============================================================

(function () {
  "use strict";

  var data = window.BELLA_DATA || { products: [], comments: [] };

  // לעריכה: תשובות הטופס. הוסף/שנה בחופשיות.
  var COMMENT_RESPONSES = [
    "הדירוג לא עבר את וועדת המידרוג.",
    "לא אכפת לנו מדעתך.",
    "תודה, אבל לא אכפת לנו מדעתך.",
    "תודה על המשוב. בלה קראה את הדירוג ושמרה אותו בזיכרון קצר מועד.",
    "המשוב נשלח לבלה, שמהנהנת באדיבות ובאכזריות.",
    "התקבל. המשוב נארז ונזרק מהחלון האחורי בעדינות.",
    "וועדת הכוכבים החליטה שכל הכוכבים שסימנת שייכים עכשיו לחנות.",
    "הטופס התקבל בהצלחה יתרה ונשכח מיד.",
    "המערכת בדקה את התגובה וקבעה שמדובר בחרטוט מוסמך.",
    "תגובתך הועברה לטיפול של הדינוזאור מהפוסטר.",
    "נרשם ביומן החנות, שנסגר לפני שהספקת לסיים להקליד.",
    "משוב מצוין. התעלמנו ממנו ברצינות רבה."
  ];

  // לעריכה: סירובי כפתור "הוסף לעגלה" — מתחלפים לסירוגין בין נימוס לאכזריות.
  var POLITE_REFUSALS = [
    "המוצר סירב בנימוס. בפעם הבאה הוא יסרב באכזריות.",
    "סליחה מראש: אי אפשר להוסיף לעגלה. אין עגלה, אין מכירה, יש רק בלה. תודה על ההבנה.",
    "זה לא עגלה - זה מחשב.",
    "המוצר משחק מחבואים כרגע. נסה שוב בעדינות.",
    "תודה שבחרת בנו! המוצר מודה לך ומסרב להצטרף לעגלה.",
    "מצטערים, המוצר בדיוק יצא לקפה עם בעלת החנות.",
    "נבדק באדיבות: אין מדפים, אין משלוח, ואין כוונה למכור.",
    "המוצר ביישן היום. אפשר לנסות רק להסתכל עליו מרחוק."
  ];
  var CRUEL_REFUSALS = [
    "לא. העגלה מלאה בכלום, ואתה לא מקבל שום דבר.",
    "שגיאה: החנות לא מוכרת כלום. תתמודד. בהצלחה רבה.",
    "המוצר דורש עורך דין לייצוג.",
    "העגלה התפרקה - הגזמתה.",
    "נחסמת רגשית מלהוסיף את המוצר הזה.",
    "אל תיגע במוצר. הוא לא רוצה ללכת איתך הביתה.",
    "ביקשת יפה? לא משנה. התשובה עדיין לא.",
    "המחסן ריק, העגלה דמיונית, והבקשה נדחתה בקור רוח."
  ];

  // לעריכה: תשובות לניסיון מעבר לקופה ("מעבר לקופה").
  var CHECKOUT_RESPONSES = [
    "הקופאי בהפסקה.",
    "אופס, אין לי כוח לקבל את ההזמנה.",
    "לא היום, אולי תצליח להזמין מחר.",
    "אני שונא אותך באופן אישי.",
    "מה לא מובן בזה שאני לא רוצה שתבצע את ההזמנה?",
    "אי אפשר לבצע הזמנה עם עגלה ריקה, ואתה עגלה ריקה.",
    "הקופה יצאה להרצאה על חרטוט ותחזור כשיתחשק לה.",
    "ההזמנה בוטלה עוד לפני שלחצת. מתנצלים על היעילות.",
    "התשלום נדחה כי אין תשלום. נסה לא לשלם שוב.",
    "הקופאי הסתכל עליך, סגר את התריס וכיבה את האור.",
    "מספר הזמנה 0000: השליח יצא לכיוון ההפוך.",
    "הקופה מוסרת שתיקח נשימה עמוקה ותוותר כבר עכשיו.",
    "מערכת ההזמנות יצאה לחופשה בלי תאריך חזרה.",
    "אי אפשר לעבור לקופה. אין קופה. יש רק את הכפתור הזה."
  ];

  // בוחר אקראי חכם: מקטין משמעותית את הסיכוי שאותה תגובה תופיע ב-5 הלחיצות הבאות
  function createRecentPicker(arr, cooldown) {
    var recent = []; // מהישן לחדש (אינדקסים)
    var limit = cooldown || 5;
    return function () {
      if (!arr.length) return "";
      if (arr.length === 1) return arr[0];

      var weights = [];
      var total = 0;
      for (var i = 0; i < arr.length; i += 1) {
        var pos = recent.lastIndexOf(i);
        var w = 1;
        if (pos !== -1) {
          var stepsAgo = recent.length - pos; // 1 = ממש בלחיצה הקודמת
          if (stepsAgo === 1) {
            w = 0; // לא חוזר על עצמו פעמיים ברצף
          } else if (stepsAgo <= limit) {
            w = 0.04 * (stepsAgo - 1); // סיכוי נמוך משמעותית ב-5 הלחיצות הבאות
          }
        }
        weights.push(w);
        total += w;
      }

      var chosen = 0;
      if (total <= 0) {
        chosen = Math.floor(Math.random() * arr.length);
      } else {
        var r = Math.random() * total;
        var acc = 0;
        for (var j = 0; j < weights.length; j += 1) {
          acc += weights[j];
          if (r <= acc) {
            chosen = j;
            break;
          }
        }
      }

      recent.push(chosen);
      if (recent.length > limit) {
        recent.shift();
      }
      return arr[chosen];
    };
  }

  var pickPoliteRefusal = createRecentPicker(POLITE_REFUSALS, 5);
  var pickCruelRefusal = createRecentPicker(CRUEL_REFUSALS, 5);
  var pickCheckoutResponse = createRecentPicker(CHECKOUT_RESPONSES, 5);
  var pickCommentResponse = createRecentPicker(COMMENT_RESPONSES, 5);

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeRating(value) {
    var num = Math.round(Number(value));
    if (!isFinite(num) || num < 1) return 1;
    if (num > 5) return 5;
    return num;
  }

  function renderStars(rating) {
    var score = normalizeRating(rating);
    var starsHtml = "";
    for (var i = 1; i <= 5; i += 1) {
      if (i <= score) {
        starsHtml += '<span class="star is-filled" aria-hidden="true">★</span>';
      } else {
        starsHtml += '<span class="star" aria-hidden="true">☆</span>';
      }
    }
    return (
      '<span class="comment-stars" aria-label="דירוג: ' +
      score +
      ' מתוך 5 כוכבים" title="' +
      score +
      ' מתוך 5 כוכבים">' +
      starsHtml +
      "</span>"
    );
  }

  function commentsFor(productId) {
    return data.comments.filter(function (c) {
      return c.productId === productId && c.status === "approved";
    });
  }

  function shopComments() {
    return data.comments.filter(function (c) {
      return c.target === "shop" && c.status === "approved";
    });
  }

  function renderCommentItems(items) {
    return items
      .map(function (c) {
        var rating = c.rating == null ? 5 : c.rating;
        return (
          '<li class="comment">' +
          '<div class="comment-header">' +
          '<p class="comment-author">' + esc(c.author) + "</p>" +
          renderStars(rating) +
          "</div>" +
          '<p class="comment-text">' + esc(String(c.text || "").replace(/_/g, "-")) + "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  var CHEVRON_SVG =
    '<svg class="chevron-icon" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">' +
    '<path d="M5 7.5L10 12.5L15 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  function commentListHtml(comments) {
    if (!comments.length) {
      return '<p class="no-comments">אין תגובות. גם זה סוג של תגובה.</p>';
    }
    return (
      '<div class="comments-window">' +
      '<ul class="comment-list">' + renderCommentItems(comments) + "</ul>" +
      "</div>"
    );
  }

  function starPickerHtml(groupKey) {
    var safeKey = esc(groupKey);
    var inputs = "";
    for (var score = 5; score >= 1; score -= 1) {
      var id = "rating-" + safeKey + "-" + score;
      inputs +=
        '<input type="radio" id="' + id + '" name="rating-' + safeKey + '" value="' + score + '"' +
        (score === 5 ? " required" : "") + ">" +
        '<label for="' + id + '" title="' + score + ' כוכבים" aria-label="' + score + ' כוכבים">★</label>';
    }
    return (
      '<fieldset class="star-picker">' +
      "<legend>דירוג בכוכבים:</legend>" +
      '<div class="star-picker-stars">' + inputs + "</div>" +
      "</fieldset>"
    );
  }

  function commentFormHtml(meta) {
    var key = meta.productId ? "product-" + meta.productId : "shop";
    var attrs = meta.productId
      ? ' data-product-id="' + esc(meta.productId) + '"'
      : ' data-target="' + esc(meta.target || "shop") + '"';
    return (
      '<form class="fake-comment-form"' + attrs + ">" +
      starPickerHtml(key) +
      "<label>שם / כינוי (אופציונלי)" +
      '<input type="text" name="author" maxlength="60" placeholder="אנונימי">' +
      "</label>" +
      "<label>אם הזמנת נשמח למשוב" +
      '<textarea name="commentText" rows="3" required placeholder="כתוב כאן את המשוב שלך..."></textarea>' +
      "</label>" +
      '<button type="submit">שלח תגובה</button>' +
      '<p class="form-response" role="status" aria-live="polite"></p>' +
      "</form>"
    );
  }

  // הכנת מבנה הנתונים לשמירה ב-Firestore
  function extractCommentPayload(form) {
    var checkedStar = form.querySelector('input[type="radio"]:checked');
    var authorInput = form.querySelector('input[name="author"]');
    var textarea = form.querySelector("textarea");
    var productId = form.getAttribute("data-product-id");
    var target = form.getAttribute("data-target");
    var author = authorInput ? authorInput.value.trim() : "";
    var payload = {
      author: author || "אנונימי",
      rating: checkedStar ? normalizeRating(checkedStar.value) : null,
      text: textarea ? textarea.value.trim() : "",
      status: "pending",
      createdAt: new Date().toISOString()
    };
    if (productId) {
      payload.productId = productId;
    } else {
      payload.target = target || "shop";
    }
    return payload;
  }

  // ---------- מוצרים (עמוד ראשי: קטלוג, חיפוש וסינון קטגוריות) ----------
  var productsEl = document.getElementById("products");
  var searchEl = document.getElementById("product-search");
  var filtersEl = document.getElementById("category-filters");
  var countEl = document.getElementById("products-count");
  var activeCategory = "הכול";
  var searchQuery = "";

  function renderProducts() {
    if (!productsEl) return;
    var filtered = data.products.filter(function (p) {
      var catOk = activeCategory === "הכול" || (p.category || "כללי") === activeCategory;
      var q = searchQuery.trim().toLowerCase();
      var searchOk = !q ||
        String(p.name || "").toLowerCase().indexOf(q) !== -1 ||
        String(p.description || "").toLowerCase().indexOf(q) !== -1 ||
        String(p.category || "").toLowerCase().indexOf(q) !== -1;
      return catOk && searchOk;
    });

    if (countEl) {
      countEl.textContent = "מציג " + filtered.length + " מתוך " + data.products.length + " מוצרים";
    }

    if (!filtered.length) {
      productsEl.innerHTML = '<p class="no-comments">לא נמצאו מוצרים תואמים. החנות עדיין לא מוכרת כלום.</p>';
      return;
    }

    productsEl.innerHTML = filtered
      .map(function (p) {
        var categoryHtml = p.category
          ? '<span class="product-category-badge">' + esc(p.category) + "</span>"
          : "";
        return (
          '<article class="product-card" id="product-' + esc(p.id) + '">' +
          '<div class="product-image-wrap">' +
          categoryHtml +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" loading="lazy">' +
          "</div>" +
          '<div class="product-body">' +
          "<h3>" + esc(p.name) + "</h3>" +
          '<div class="product-meta-box">' +
          '<p class="product-price">' + esc(p.priceLabel) + "</p>" +
          '<p class="product-stock">' + esc(p.stockLabel) + "</p>" +
          "</div>" +
          '<button type="button" class="add-to-cart" data-product-id="' + esc(p.id) + '"><span aria-hidden="true">🛒</span> הוסף לעגלה</button>' +
          '<p class="cart-response" role="status" aria-live="polite"></p>' +
          '<div class="product-toggle-bar">' +
          '<button type="button" class="product-tab-btn" data-panel="desc" aria-expanded="false">תיאור המוצר</button>' +
          '<button type="button" class="product-tab-btn" data-panel="comments" aria-expanded="false">תגובות</button>' +
          "</div>" +
          '<div class="product-panel product-panel-desc" hidden>' +
          '<p class="product-desc">' + esc(p.description) + "</p>" +
          "</div>" +
          '<section class="product-comments product-panel product-panel-comments" hidden>' +
          "<h4>תגובות על המוצר</h4>" +
          commentListHtml(commentsFor(p.id)) +
          commentFormHtml({ productId: p.id }) +
          "</section>" +
          "</div></article>"
        );
      })
      .join("");
  }

  function renderCategoryFilters() {
    if (!filtersEl) return;
    var categories = ["הכול"];
    data.products.forEach(function (p) {
      var cat = p.category || "כללי";
      if (categories.indexOf(cat) === -1) categories.push(cat);
    });
    filtersEl.innerHTML = categories
      .map(function (cat) {
        var isActive = cat === activeCategory;
        return (
          '<button type="button" class="filter-chip' + (isActive ? " is-active" : "") +
          '" data-category="' + esc(cat) + '" aria-pressed="' + (isActive ? "true" : "false") + '">' +
          esc(cat) +
          "</button>"
        );
      })
      .join("");
  }

  if (productsEl) {
    renderCategoryFilters();
    renderProducts();

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        searchQuery = searchEl.value || "";
        renderProducts();
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", function (event) {
        var chip = event.target.closest(".filter-chip");
        if (!chip) return;
        activeCategory = chip.getAttribute("data-category") || "הכול";
        renderCategoryFilters();
        renderProducts();
      });
    }
  }

  // ---------- תגובות כלליות על החנות (עמוד קישורים) ----------
  var shopCommentsEl = document.getElementById("shop-comments");
  if (shopCommentsEl) {
    shopCommentsEl.innerHTML =
      commentListHtml(shopComments()) + commentFormHtml({ target: "shop" });
  }

  // ---------- הצגה/הסתרה של תיאור המוצר ותגובות בכרטיס מוצר (פתיחה של אחד סוגרת את השני) ----------
  document.addEventListener("click", function (event) {
    var tabBtn = event.target.closest(".product-tab-btn");
    if (!tabBtn) return;
    var card = tabBtn.closest(".product-card");
    if (!card) return;
    var panelName = tabBtn.getAttribute("data-panel");
    var descPanel = card.querySelector(".product-panel-desc");
    var commentsPanel = card.querySelector(".product-panel-comments");
    var descBtn = card.querySelector('.product-tab-btn[data-panel="desc"]');
    var commentsBtn = card.querySelector('.product-tab-btn[data-panel="comments"]');
    var targetPanel = panelName === "desc" ? descPanel : commentsPanel;
    if (!targetPanel) return;

    var willOpen = targetPanel.hidden;

    if (descPanel) descPanel.hidden = true;
    if (commentsPanel) commentsPanel.hidden = true;
    if (descBtn) {
      descBtn.setAttribute("aria-expanded", "false");
      descBtn.classList.remove("is-active");
    }
    if (commentsBtn) {
      commentsBtn.setAttribute("aria-expanded", "false");
      commentsBtn.classList.remove("is-active");
    }

    if (willOpen) {
      targetPanel.hidden = false;
      tabBtn.setAttribute("aria-expanded", "true");
      tabBtn.classList.add("is-active");
    }
  });

  // ---------- הצגה/הסתרה של עוד תגובות (חלון תגובות מתרחב) ----------
  document.addEventListener("click", function (event) {
    var toggleBtn = event.target.closest(".toggle-comments-btn");
    if (!toggleBtn) return;
    var wrap = toggleBtn.closest(".comments-window");
    var extraList = wrap ? wrap.querySelector(".comment-list-extra") : null;
    if (!extraList) return;
    var isHidden = extraList.hidden;
    extraList.hidden = !isHidden;
    toggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
    var labelEl = toggleBtn.querySelector(".toggle-comments-label");
    var extraCount = toggleBtn.getAttribute("data-extra-count") || "";
    if (labelEl) {
      labelEl.textContent = isHidden ? "הסתר תגובות" : "הצג עוד " + extraCount + " תגובות";
    }
  });

  // ---------- כפתור "מעבר לקופה" ----------
  var fakeCheckoutBtn = document.getElementById("fake-checkout-btn");
  var fakeCheckoutMsg = document.getElementById("fake-checkout-msg");
  if (fakeCheckoutBtn && fakeCheckoutMsg) {
    fakeCheckoutBtn.addEventListener("click", function () {
      fakeCheckoutMsg.textContent = pickCheckoutResponse();
    });
  }

  // ---------- סל קניות + כפתור עגלה שמסרב 15 פעמים ובפעם ה-16 מוסיף ----------
  var cartItems = [];
  var cartCountEl = document.querySelector(".cart-widget-count");
  var cartTotalEl = document.querySelector(".cart-widget-total");

  function findProductById(id) {
    for (var i = 0; i < data.products.length; i += 1) {
      if (data.products[i].id === id) return data.products[i];
    }
    return null;
  }

  function updateCartWidget() {
    if (cartCountEl) {
      cartCountEl.textContent =
        cartItems.length === 1
          ? "פריט 1 בסל"
          : cartItems.length + " פריטים בסל";
    }
    if (cartTotalEl) {
      if (cartItems.length === 0) {
        cartTotalEl.hidden = true;
        cartTotalEl.textContent = "";
      } else if (cartItems.length === 1) {
        var priceText = String(cartItems[0].priceLabel || "").replace(/^מחיר:\s*/, "");
        cartTotalEl.hidden = false;
        cartTotalEl.textContent = "מחיר: " + priceText;
      } else {
        cartTotalEl.hidden = false;
        cartTotalEl.textContent =
          "אין לי כוח לחשב כמה זה עולה אז תשלם 3000 שקל על כל מוצר";
      }
    }
  }

  function showPurchasePopup() {
    var existing = document.getElementById("purchase-popup-overlay");
    if (!existing) {
      existing = document.createElement("div");
      existing.id = "purchase-popup-overlay";
      existing.className = "purchase-popup-overlay";
      existing.setAttribute("role", "dialog");
      existing.setAttribute("aria-modal", "true");
      existing.innerHTML =
        '<div class="purchase-popup-box">' +
        '<p class="purchase-popup-text">המוצר נקנה ונכנס לעגלה נקץ</p>' +
        '<button type="button" class="purchase-popup-close">בסדר</button>' +
        "</div>";
      document.body.appendChild(existing);
      existing.addEventListener("click", function (ev) {
        if (ev.target === existing || ev.target.closest(".purchase-popup-close")) {
          existing.hidden = true;
        }
      });
    }
    existing.hidden = false;
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".add-to-cart");
    if (!btn) return;
    var count = Number(btn.getAttribute("data-refusal-count") || "0");
    var card = btn.closest(".product-card");
    var out = card ? card.querySelector(".cart-response") : null;

    if (count >= 15) {
      var prodId = btn.getAttribute("data-product-id");
      var product = findProductById(prodId);
      if (product) {
        cartItems.push(product);
        updateCartWidget();
      }
      if (out) out.textContent = "עייפת אותי, קח ותעזוב אותי כבר";
      btn.setAttribute("data-refusal-count", "0");
      showPurchasePopup();
      return;
    }

    var isCruel = count % 2 === 1;
    var msg = isCruel ? pickCruelRefusal() : pickPoliteRefusal();
    btn.setAttribute("data-refusal-count", String(count + 1));
    if (out) out.textContent = msg;
  });

  // ---------- טעינת תגובות שמורות מ-Firestore ----------
  function refreshCommentSections(targetProductId) {
    if (targetProductId) {
      var card = document.getElementById("product-" + targetProductId);
      if (card) {
        var section = card.querySelector(".product-comments");
        if (section) {
          section.innerHTML =
            "<h4>תגובות על המוצר</h4>" +
            commentListHtml(commentsFor(targetProductId)) +
            commentFormHtml({ productId: targetProductId });
        }
      }
      return;
    }

    // רענון כל התגובות בעמוד (לשמור על מצב פתוח/סגור של הפאנלים)
    if (productsEl) {
      data.products.forEach(function (p) {
        refreshCommentSections(p.id);
      });
    }
    if (shopCommentsEl) {
      shopCommentsEl.innerHTML =
        commentListHtml(shopComments()) + commentFormHtml({ target: "shop" });
    }
  }

  if (window.BELLA_DB) {
    // טעינת מוצרים מותאמים אישית שנוספו מהניהול
    if (productsEl) {
      window.BELLA_DB.collection("custom_products")
        .get()
        .then(function (snap) {
          var custom = [];
          snap.forEach(function (doc) {
            var p = doc.data() || {};
            p.id = doc.id;
            custom.push(p);
          });
          if (custom.length) {
            custom.sort(function (a, b) {
              return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
            });
            data.products = data.products.concat(custom);
            renderCategoryFilters();
            renderProducts();
          }
        })
        .catch(function (err) {
          console.warn("Custom products load error:", err);
        });
    }

    // טעינת קישורים מסודרים מהניהול (עמוד קישורים)
    var weirdLinksList = document.getElementById("weird-links-list");
    if (weirdLinksList) {
      window.BELLA_DB.collection("site_config")
        .doc("links")
        .get()
        .then(function (doc) {
          if (!doc.exists) return;
          var cfg = doc.data() || {};
          var items = Array.isArray(cfg.items) ? cfg.items : [];
          if (!items.length) return;
          weirdLinksList.innerHTML = items
            .map(function (item) {
              var url = esc(item.url || "");
              if (item.label) {
                var note = item.note ? " " + esc(item.note) : "";
                return (
                  '<li><a href="' + url + '" target="_blank" rel="noopener noreferrer">' +
                  esc(item.label) + "</a>" + note + "</li>"
                );
              }
              return (
                '<li><a class="raw-weird-link" href="' + url +
                '" target="_blank" rel="noopener noreferrer">' + url + "</a></li>"
              );
            })
            .join("");
        })
        .catch(function (err) {
          console.warn("Links config load error:", err);
        });
    }

    // טעינת תיאוריות קונספירציה נוספות וסידורן (עמוד במה מאמינים)
    var windowsWrap = document.querySelector(".windows");
    if (windowsWrap) {
      window.BELLA_DB.collection("site_config")
        .doc("conspiracies")
        .get()
        .then(function (doc) {
          if (!doc.exists) return;
          var cfg = doc.data() || {};
          var customList = Array.isArray(cfg.custom) ? cfg.custom : [];
          var orderList = Array.isArray(cfg.order) ? cfg.order : [];

          customList.forEach(function (c) {
            if (!c || !c.id) return;
            var titleId = c.id + "-title";
            if (document.getElementById(titleId)) return;
            var numPrefix = c.number ? "תיאוריה " + c.number + " — " : "";
            var fullTitle = numPrefix + (c.title || "");
            var sec = document.createElement("section");
            sec.className = "window";
            sec.setAttribute("aria-labelledby", titleId);
            var paras = String(c.body || "")
              .split(/\n+/)
              .map(function (line) { return line.trim(); })
              .filter(Boolean)
              .map(function (line) { return "<p>" + esc(line) + "</p>"; })
              .join("");
            sec.innerHTML =
              '<div class="window-title">' +
              '<span id="' + esc(titleId) + '" class="window-title-text">' + esc(fullTitle) + "</span>" +
              '<div class="window-controls">' +
              '<button type="button" class="win-btn win-minimize" aria-expanded="true" aria-label="מזער חלון ' + esc(fullTitle) + '">_</button>' +
              '<button type="button" class="win-btn win-close" aria-label="סגור חלון ' + esc(fullTitle) + '">×</button>' +
              "</div></div>" +
              '<div class="window-body">' + paras + "</div>";
            windowsWrap.appendChild(sec);
          });

          if (orderList.length) {
            orderList.forEach(function (cid) {
              var el = windowsWrap.querySelector('.window[aria-labelledby="' + cid + '-title"]');
              if (el) windowsWrap.appendChild(el);
            });
          }
        })
        .catch(function (err) {
          console.warn("Conspiracies config load error:", err);
        });
    }

    Promise.all([
      window.BELLA_DB.collection("comments").where("status", "==", "approved").get(),
      window.BELLA_DB.collection("deleted_comments").get().catch(function () { return null; }),
      window.BELLA_DB.collection("edited_comments").get().catch(function () { return null; })
    ])
      .then(function (results) {
        var snapshot = results[0];
        var deletedSnap = results[1];
        var editedSnap = results[2];

        var deletedIds = {};
        if (deletedSnap) {
          deletedSnap.forEach(function (doc) {
            deletedIds[doc.id] = true;
          });
        }

        var editedMap = {};
        if (editedSnap) {
          editedSnap.forEach(function (doc) {
            editedMap[doc.id] = doc.data() || {};
          });
        }

        var changed = false;
        if (Object.keys(deletedIds).length) {
          data.comments = data.comments.filter(function (c) {
            return !deletedIds[c.id];
          });
          changed = true;
        }

        if (Object.keys(editedMap).length) {
          data.comments.forEach(function (c) {
            if (editedMap[c.id]) {
              var ed = editedMap[c.id];
              if (ed.author != null) c.author = ed.author;
              if (ed.rating != null) c.rating = ed.rating;
              if (ed.text != null) c.text = ed.text;
              changed = true;
            }
          });
        }

        var loaded = [];
        snapshot.forEach(function (doc) {
          if (deletedIds[doc.id]) return;
          var item = doc.data() || {};
          item.id = doc.id;
          loaded.push(item);
        });
        loaded.sort(function (a, b) {
          return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
        });
        if (loaded.length) {
          data.comments = data.comments.concat(loaded);
          changed = true;
        }
        if (changed) {
          refreshCommentSections();
        }
      })
      .catch(function (err) {
        console.warn("Firestore load error:", err);
      });
  }

  // ---------- מעבר נסתר לממשק הניהול בלחיצה על האות "ש" ----------
  var secretTrigger = document.getElementById("secret-admin-trigger");
  if (secretTrigger) {
    secretTrigger.addEventListener("click", function () {
      window.location.href = "admin.html";
    });
  }

  // ---------- טופס הצעת מוצר חדש מגולשים (נשמר ל-product_suggestions ב-Firestore) ----------
  var suggestToggleBtn = document.getElementById("suggest-product-toggle");
  var suggestPanel = document.getElementById("suggest-product-panel");
  var suggestForm = document.getElementById("suggest-product-form");
  var suggestFileEl = document.getElementById("suggest-image-file");
  var suggestUrlEl = document.getElementById("suggest-image-url");
  var suggestPreviewWrap = document.getElementById("suggest-image-preview-wrap");
  var suggestPreviewImg = document.getElementById("suggest-image-preview");
  var suggestStatusEl = document.getElementById("suggest-status");
  var suggestImageDataUrl = "";

  function compressSuggestionImage(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("שגיאה בקריאת הקובץ")); };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () { reject(new Error("הקובץ אינו תמונה תקינה")); };
        img.onload = function () {
          var maxDim = 800;
          var w = img.width;
          var h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          var out = canvas.toDataURL("image/webp", 0.82);
          if (out.indexOf("data:image/webp") !== 0) out = canvas.toDataURL("image/jpeg", 0.82);
          resolve(out);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (suggestToggleBtn && suggestPanel) {
    suggestToggleBtn.addEventListener("click", function () {
      var isHidden = suggestPanel.hidden;
      suggestPanel.hidden = !isHidden;
      suggestToggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });
  }

  if (suggestFileEl) {
    suggestFileEl.addEventListener("change", function () {
      var file = suggestFileEl.files && suggestFileEl.files[0];
      if (!file) {
        suggestImageDataUrl = "";
        if (suggestPreviewWrap) suggestPreviewWrap.hidden = true;
        return;
      }
      compressSuggestionImage(file)
        .then(function (dataUrl) {
          suggestImageDataUrl = dataUrl;
          if (suggestPreviewImg) suggestPreviewImg.src = dataUrl;
          if (suggestPreviewWrap) suggestPreviewWrap.hidden = false;
        })
        .catch(function (err) {
          if (suggestStatusEl) suggestStatusEl.textContent = err.message;
          suggestImageDataUrl = "";
        });
    });
  }

  if (suggestForm) {
    suggestForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("suggest-name").value.trim();
      if (!name) return;
      var desc = document.getElementById("suggest-desc").value.trim();
      var price = document.getElementById("suggest-price").value.trim();
      var image = suggestImageDataUrl || (suggestUrlEl ? suggestUrlEl.value.trim() : "");
      var submitBtn = suggestForm.querySelector('button[type="submit"]');

      if (!window.BELLA_DB) {
        if (suggestStatusEl) suggestStatusEl.textContent = "שגיאה: בסיס הנתונים לא מחובר.";
        return;
      }
      if (submitBtn) submitBtn.disabled = true;
      if (suggestStatusEl) suggestStatusEl.textContent = "שולח הצעה לבלה...";

      window.BELLA_DB.collection("product_suggestions")
        .add({
          name: name,
          description: desc,
          price: price,
          image: image,
          status: "pending",
          createdAt: new Date().toISOString()
        })
        .then(function () {
          suggestForm.reset();
          suggestImageDataUrl = "";
          if (suggestPreviewWrap) suggestPreviewWrap.hidden = true;
          if (submitBtn) submitBtn.disabled = false;
          if (suggestStatusEl) {
            suggestStatusEl.textContent = "ההצעה נשלחה לבלה! צוות החדשנות החדשני יבחן אותה מתישהו.";
          }
        })
        .catch(function (err) {
          console.error("Suggestion save error:", err);
          if (submitBtn) submitBtn.disabled = false;
          if (suggestStatusEl) suggestStatusEl.textContent = "שגיאה בשליחת ההצעה (בדוק Firestore Rules עבור product_suggestions).";
        });
    });
  }

  // ---------- טופס תגובה עם דירוג כוכבים (שמירה ב-Firestore) ----------
  document.addEventListener("submit", function (event) {
    var form = event.target.closest(".fake-comment-form");
    if (!form) return;
    event.preventDefault();
    var out = form.querySelector(".form-response");
    var submitBtn = form.querySelector('button[type="submit"]');
    var payload = extractCommentPayload(form);
    if (!payload.rating) {
      if (out) out.textContent = "נא לסמן דירוג כוכבים (1 עד 5).";
      return;
    }
    if (!payload.text) {
      if (out) out.textContent = "נא לכתוב תגובה.";
      return;
    }

    if (!window.BELLA_DB) {
      form.reset();
      if (out) out.textContent = pickCommentResponse();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (out) out.textContent = "שולח תגובה...";

    window.BELLA_DB.collection("comments")
      .add(payload)
      .then(function () {
        form.reset();
        if (submitBtn) submitBtn.disabled = false;
        if (out) {
          out.textContent =
            pickCommentResponse() +
            ' התגובה נשלחה לבדיקה ע"י בלה וסביר להניח שתפורסם מתי שיהיה לה כוח לבדוק.';
        }
      })
      .catch(function (err) {
        console.error("Firestore save error:", err);
        if (submitBtn) submitBtn.disabled = false;
        if (out) out.textContent = "שגיאה בשמירת התגובה (בדוק שה-Firestore מופעל במצב test mode).";
      });
  });

  // ---------- החלף את בלה (החלפה בין שתי התמונות) ----------
  var coffeeBtn = document.getElementById("coffee-toggle");
  var coffeeImg = document.getElementById("coffee-img");
  if (coffeeBtn && coffeeImg) {
    var images = [
      {
        src: "assets/bella-on-coffee.jpg",
        alt: "בלה הפרה הזעירה יושבת על קצף של ספל קפה"
      },
      {
        src: "assets/bella-at-the-cafe.jpg",
        alt: "בלה הפרה יושבת בבית קפה עם ספל, ספר וסיגריה"
      }
    ];
    var current = 0;
    coffeeBtn.addEventListener("click", function () {
      current = (current + 1) % images.length;
      coffeeImg.src = images[current].src;
      coffeeImg.alt = images[current].alt;
      coffeeBtn.setAttribute("aria-pressed", current === 1 ? "true" : "false");
    });
  }

  // ---------- חלונות קונספירציה (עמוד במה מאמינים): מזעור, סגירה ופתיחה מחדש ----------
  var windowsContainer = document.querySelector(".windows");
  var trayEl = document.getElementById("window-tray");
  var trayListEl = document.getElementById("window-tray-list");
  var restoreAllBtn = document.getElementById("restore-all-windows");
  var topZ = 10;

  function bringToFront(win) {
    topZ += 1;
    win.style.zIndex = String(topZ);
  }

  function updateWindowTray() {
    if (!windowsContainer || !trayEl || !trayListEl) return;
    var closedWindows = windowsContainer.querySelectorAll(".window[hidden]");
    trayListEl.innerHTML = "";
    if (!closedWindows.length) {
      trayEl.hidden = true;
      return;
    }
    trayEl.hidden = false;
    closedWindows.forEach(function (win) {
      var titleEl = win.querySelector(".window-title-text");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "window-restore-btn";
      btn.textContent = "פתח מחדש: " + (titleEl ? titleEl.textContent : "חלון");
      btn.addEventListener("click", function () {
        win.hidden = false;
        win.classList.remove("is-minimized");
        var minBtn = win.querySelector(".win-minimize");
        if (minBtn) minBtn.setAttribute("aria-expanded", "true");
        bringToFront(win);
        updateWindowTray();
      });
      trayListEl.appendChild(btn);
    });
  }

  if (windowsContainer) {
    windowsContainer.addEventListener("mousedown", function (event) {
      var win = event.target.closest(".window");
      if (win) bringToFront(win);
    });

    windowsContainer.addEventListener("focusin", function (event) {
      var win = event.target.closest(".window");
      if (win) bringToFront(win);
    });

    windowsContainer.addEventListener("click", function (event) {
      var minBtn = event.target.closest(".win-minimize");
      if (minBtn) {
        var winMin = minBtn.closest(".window");
        if (!winMin) return;
        var minimized = winMin.classList.toggle("is-minimized");
        minBtn.setAttribute("aria-expanded", minimized ? "false" : "true");
        return;
      }
      var closeBtn = event.target.closest(".win-close");
      if (closeBtn) {
        var winClose = closeBtn.closest(".window");
        if (!winClose) return;
        winClose.hidden = true;
        updateWindowTray();
        if (restoreAllBtn && !trayEl.hidden) {
          restoreAllBtn.focus({ preventScroll: true });
        }
      }
    });

    if (restoreAllBtn) {
      restoreAllBtn.addEventListener("click", function () {
        windowsContainer.querySelectorAll(".window").forEach(function (win) {
          win.hidden = false;
          win.classList.remove("is-minimized");
          var minBtn = win.querySelector(".win-minimize");
          if (minBtn) minBtn.setAttribute("aria-expanded", "true");
        });
        updateWindowTray();
      });
    }
  }
})();
