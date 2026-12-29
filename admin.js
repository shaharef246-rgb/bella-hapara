// ============================================================
// בלה הפרה — ממשק ניהול: תגובות, מוצרים, קישורים וקונספירציות
// ============================================================
(function () {
  "use strict";

  var auth = window.BELLA_AUTH;
  var db = window.BELLA_DB;
  var data = window.BELLA_DATA || { products: [], comments: [], defaultLinks: [], defaultConspiracies: [] };

  var loginBox = document.getElementById("admin-login-box");
  var loginForm = document.getElementById("admin-login-form");
  var emailEl = document.getElementById("admin-email");
  var passEl = document.getElementById("admin-password");
  var loginStatus = document.getElementById("admin-login-status");

  var adminPanel = document.getElementById("admin-panel");
  var userLabel = document.getElementById("admin-user-label");
  var statusEl = document.getElementById("admin-status");
  var refreshBtn = document.getElementById("admin-refresh-btn");
  var logoutBtn = document.getElementById("admin-logout-btn");

  // Comments elements
  var pendingCountEl = document.getElementById("pending-count");
  var approvedCountEl = document.getElementById("approved-count");
  var staticCountEl = document.getElementById("static-count");
  var pendingListEl = document.getElementById("pending-list");
  var approvedListEl = document.getElementById("approved-list");
  var staticListEl = document.getElementById("static-list");
  var addCommentForm = document.getElementById("admin-add-comment-form");
  var commentTargetSelect = document.getElementById("admin-comment-target");

  // Products elements
  var addProductForm = document.getElementById("admin-add-product-form");
  var prodFileEl = document.getElementById("prod-image-file");
  var prodUrlEl = document.getElementById("prod-image-url");
  var prodPreviewWrap = document.getElementById("prod-image-preview-wrap");
  var prodPreviewImg = document.getElementById("prod-image-preview");
  var customProductsCountEl = document.getElementById("custom-products-count");
  var customProductsListEl = document.getElementById("custom-products-list");
  var pendingImageDataUrl = "";
  var customProducts = [];

  // Suggestions elements
  var suggestionsTabCountEl = document.getElementById("suggestions-tab-count");
  var suggestionsCountEl = document.getElementById("suggestions-count");
  var suggestionsListEl = document.getElementById("suggestions-list");
  var productSuggestions = [];

  // Links elements
  var addLinkForm = document.getElementById("admin-add-link-form");
  var linkPosEl = document.getElementById("link-pos");
  var linksCountEl = document.getElementById("links-count");
  var linksListEl = document.getElementById("links-list");
  var currentLinks = [];

  // Conspiracies elements
  var addConspiracyForm = document.getElementById("admin-add-conspiracy-form");
  var conspPosEl = document.getElementById("consp-pos");
  var conspiraciesCountEl = document.getElementById("conspiracies-count");
  var conspiraciesListEl = document.getElementById("conspiracies-list");
  var currentConspiracies = []; // ordered list of { id, title, number?, body?, isCustom? }

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function allProducts() {
    return (data.products || []).concat(customProducts);
  }

  function productNameFor(item) {
    if (!item.productId) return "החנות (עמוד קישורים)";
    var list = allProducts();
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === item.productId) return list[i].name;
    }
    return item.productId;
  }

  function starsText(rating) {
    var score = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
    return "★".repeat(score) + "☆".repeat(5 - score);
  }

  function formatDate(iso) {
    if (!iso) return "";
    try { return new Date(iso).toLocaleString("he-IL"); } catch (e) { return String(iso); }
  }

  function randomMathStock() {
    var options = [
      "-3.14159", "√-7", "2e + i", "-11.42", "π² / 3", "4i - 1",
      "-e^2", "0.0019i", "-φ", "ln(-3)", "√5 - 2i", "-99.99"
    ];
    return "מצב מלאי: " + options[Math.floor(Math.random() * options.length)];
  }

  // ---------- טאבים ----------
  document.addEventListener("click", function (event) {
    var tabBtn = event.target.closest(".admin-tab-btn");
    if (!tabBtn) return;
    var tab = tabBtn.getAttribute("data-admin-tab");
    document.querySelectorAll(".admin-tab-btn").forEach(function (b) {
      var active = b === tabBtn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".admin-tab-panel").forEach(function (p) {
      p.hidden = p.id !== "admin-tab-" + tab;
    });
  });

  // ---------- דחיסת תמונה מהמחשב ----------
  function compressImageFile(file) {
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
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          var out = canvas.toDataURL("image/webp", 0.82);
          if (out.indexOf("data:image/webp") !== 0) {
            out = canvas.toDataURL("image/jpeg", 0.82);
          }
          resolve(out);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (prodFileEl) {
    prodFileEl.addEventListener("change", function () {
      var file = prodFileEl.files && prodFileEl.files[0];
      if (!file) {
        pendingImageDataUrl = "";
        prodPreviewWrap.hidden = true;
        return;
      }
      setStatus("מעבד תמונה...");
      compressImageFile(file)
        .then(function (dataUrl) {
          pendingImageDataUrl = dataUrl;
          prodPreviewImg.src = dataUrl;
          prodPreviewWrap.hidden = false;
          setStatus("התמונה מוכנה.");
        })
        .catch(function (err) {
          alert(err.message);
          pendingImageDataUrl = "";
          prodPreviewWrap.hidden = true;
        });
    });
  }

  // ---------- טעינת כל הנתונים ----------
  function populateCommentTargets() {
    if (!commentTargetSelect) return;
    var currentVal = commentTargetSelect.value;
    var html = '<option value="__shop__">החנות (עמוד קישורים)</option>';
    allProducts().forEach(function (p) {
      html += '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>";
    });
    commentTargetSelect.innerHTML = html;
    if (currentVal) commentTargetSelect.value = currentVal;
  }

  function renderCommentItems(items, mode) {
    if (!items.length) {
      var emptyMsg = mode === "pending"
        ? "אין תגובות שממתינות לאישור."
        : mode === "approved"
        ? "אין תגובות מאושרות מגולשים."
        : "אין תגובות שלך.";
      return '<p class="no-comments">' + emptyMsg + "</p>";
    }
    return items
      .map(function (c) {
        var sourceAttr = c._static ? ' data-source="static"' : ' data-source="firestore"';
        var approveBtn = mode === "pending"
          ? '<button type="button" class="admin-btn-approve" data-action="approve" data-id="' + esc(c.id) + '">אשר פרסום</button>'
          : "";
        return (
          '<article class="admin-comment-item" data-id="' + esc(c.id) + '">' +
          '<div class="admin-comment-top">' +
          '<div>' +
          '<span class="admin-product-tag">' + esc(productNameFor(c)) + "</span>" +
          '<strong class="admin-author">' + esc(c.author || "אנונימי") + "</strong>" +
          '<span class="admin-stars" aria-label="דירוג ' + esc(c.rating) + '">' + starsText(c.rating) + "</span>" +
          "</div>" +
          '<span class="admin-date">' + esc(formatDate(c.createdAt)) + "</span>" +
          "</div>" +
          '<p class="admin-comment-text">' + esc(String(c.text || "").replace(/_/g, "-")) + "</p>" +
          '<div class="admin-comment-actions">' +
          approveBtn +
          '<button type="button" class="admin-btn-edit" data-action="edit" data-id="' + esc(c.id) + '"' + sourceAttr + '>ערוך</button>' +
          '<button type="button" class="admin-btn-delete" data-action="delete" data-id="' + esc(c.id) + '"' + sourceAttr + '>מחק</button>' +
          "</div>" +
          '<form class="admin-edit-form" data-id="' + esc(c.id) + '"' + sourceAttr + ' hidden>' +
          '<label>שם / כינוי <input type="text" name="author" value="' + esc(c.author || "אנונימי") + '" required></label>' +
          '<label>דירוג (1-5) <input type="number" name="rating" min="1" max="5" value="' + esc(Math.max(1, Math.min(5, Math.round(Number(c.rating) || 5)))) + '" required></label>' +
          '<label>תוכן התגובה <textarea name="text" rows="2" required>' + esc(c.text || "") + '</textarea></label>' +
          '<div class="admin-comment-actions">' +
          '<button type="submit" class="admin-btn-approve">שמור שינויים</button>' +
          '<button type="button" class="admin-btn-cancel" data-action="cancel-edit" data-id="' + esc(c.id) + '">ביטול</button>' +
          "</div>" +
          "</form>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCustomProducts() {
    customProductsCountEl.textContent = String(customProducts.length);
    if (!customProducts.length) {
      customProductsListEl.innerHTML = '<p class="no-comments">עדיין לא הוספת מוצרים מהניהול.</p>';
      return;
    }
    customProductsListEl.innerHTML = customProducts
      .map(function (p) {
        return (
          '<article class="admin-comment-item">' +
          '<div class="admin-comment-top">' +
          '<div><span class="admin-product-tag">' + esc(p.category || "כללי") + "</span>" +
          "<strong>" + esc(p.name) + "</strong></div>" +
          '<span class="admin-date">' + esc(p.priceLabel) + "</span>" +
          "</div>" +
          (p.image ? '<img src="' + esc(p.image) + '" alt="" style="max-height:80px;border-radius:6px;margin-bottom:0.4rem;">' : "") +
          '<p class="admin-comment-text">' + esc(p.description) + "</p>" +
          '<div class="admin-comment-actions">' +
          '<button type="button" class="admin-btn-edit" data-prod-action="edit" data-id="' + esc(p.id) + '">ערוך</button>' +
          '<button type="button" class="admin-btn-delete" data-prod-action="delete" data-id="' + esc(p.id) + '">מחק מוצר</button>' +
          "</div>" +
          '<form class="admin-prod-edit-form admin-edit-form" data-id="' + esc(p.id) + '" hidden>' +
          '<label>שם <input type="text" name="name" value="' + esc(p.name) + '" required></label>' +
          '<label>קטגוריה <input type="text" name="category" value="' + esc(p.category || "") + '" required></label>' +
          '<label>מחיר <input type="text" name="priceLabel" value="' + esc(p.priceLabel || "") + '" required></label>' +
          '<label>מצב מלאי <input type="text" name="stockLabel" value="' + esc(p.stockLabel || "") + '" required></label>' +
          '<label>תיאור <textarea name="description" rows="2" required>' + esc(p.description || "") + '</textarea></label>' +
          '<div class="admin-comment-actions">' +
          '<button type="submit" class="admin-btn-approve">שמור</button>' +
          '<button type="button" class="admin-btn-cancel" data-prod-action="cancel-edit">ביטול</button>' +
          "</div>" +
          "</form>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSuggestions() {
    if (suggestionsTabCountEl) suggestionsTabCountEl.textContent = String(productSuggestions.length);
    if (suggestionsCountEl) suggestionsCountEl.textContent = String(productSuggestions.length);
    if (!suggestionsListEl) return;
    if (!productSuggestions.length) {
      suggestionsListEl.innerHTML = '<p class="no-comments">אין כרגע הצעות למוצרים חדשים.</p>';
      return;
    }
    suggestionsListEl.innerHTML = productSuggestions
      .map(function (s) {
        return (
          '<article class="admin-comment-item">' +
          '<div class="admin-comment-top">' +
          '<div><span class="admin-product-tag">הצעה חדשה</span><strong>' + esc(s.name) + "</strong></div>" +
          '<span class="admin-date">' + esc(formatDate(s.createdAt)) + "</span>" +
          "</div>" +
          (s.image ? '<img src="' + esc(s.image) + '" alt="" style="max-height:90px;border-radius:6px;margin-bottom:0.45rem;">' : "") +
          '<p class="admin-comment-text">' + esc(s.description || "(ללא תיאור)") + "</p>" +
          '<p class="admin-note" style="margin-bottom:0.5rem;">מחיר מוצע: ' + esc(s.price || "לא צוין") + "</p>" +
          '<form class="admin-suggestion-form admin-form-grid" data-id="' + esc(s.id) + '">' +
          '<label>שם המוצר <input type="text" name="name" value="' + esc(s.name || "") + '" required></label>' +
          '<label>קטגוריה <input type="text" name="category" list="prod-categories-list" value="כללי" required></label>' +
          '<label>מחיר <input type="text" name="price" value="' + esc(s.price || "") + '" required placeholder="למשל: 3² שקל"></label>' +
          '<label>מצב מלאי (אופציונלי — ריק = רנדומלי) <input type="text" name="stock" placeholder="למשל: -π / 2"></label>' +
          '<label>קישור תמונה / Data URL <input type="text" name="image" value="' + esc(s.image || "") + '" placeholder="https://... או להעלות קובץ למטה"></label>' +
          '<label>העלאת תמונה חלופית <input type="file" name="imageFile" accept="image/*"></label>' +
          '<label class="admin-full-width">תיאור המוצר <textarea name="description" rows="2" required placeholder="תיאור המוצר...">' + esc(s.description || "") + "</textarea></label>" +
          '<div class="admin-comment-actions admin-full-width">' +
          '<button type="submit" class="admin-btn-approve">אשר והוסף כמוצר</button>' +
          '<button type="button" class="admin-btn-delete" data-suggest-action="delete" data-id="' + esc(s.id) + '">מחק הצעה</button>' +
          "</div>" +
          "</form>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderLinks() {
    linksCountEl.textContent = String(currentLinks.length);
    if (linkPosEl) linkPosEl.max = String(currentLinks.length + 1);
    if (!currentLinks.length) {
      linksListEl.innerHTML = '<p class="no-comments">אין קישורים ברשימה.</p>';
      return;
    }
    linksListEl.innerHTML = currentLinks
      .map(function (item, idx) {
        var titleText = item.label ? item.label + " (" + item.url + ")" : item.url;
        return (
          '<article class="admin-comment-item">' +
          '<div class="admin-comment-top">' +
          '<div><span class="admin-product-tag">#' + (idx + 1) + "</span>" +
          '<strong style="direction:ltr;unicode-bidi:isolate;">' + esc(titleText) + "</strong></div>" +
          "</div>" +
          (item.note ? '<p class="admin-comment-text">' + esc(item.note) + "</p>" : "") +
          '<div class="admin-comment-actions admin-order-actions">' +
          '<button type="button" data-link-action="up" data-idx="' + idx + '"' + (idx === 0 ? " disabled" : "") + '>↑ למעלה</button>' +
          '<button type="button" data-link-action="down" data-idx="' + idx + '"' + (idx === currentLinks.length - 1 ? " disabled" : "") + '>↓ למטה</button>' +
          '<input type="number" class="admin-pos-input" min="1" max="' + currentLinks.length + '" value="' + (idx + 1) + '" aria-label="מיקום">' +
          '<button type="button" data-link-action="move" data-idx="' + idx + '">הזז</button>' +
          '<button type="button" class="admin-btn-delete" data-link-action="delete" data-idx="' + idx + '">מחק</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderConspiracies() {
    conspiraciesCountEl.textContent = String(currentConspiracies.length);
    if (conspPosEl) conspPosEl.max = String(currentConspiracies.length + 1);
    conspiraciesListEl.innerHTML = currentConspiracies
      .map(function (c, idx) {
        var customBadge = c.isCustom ? '<span class="admin-product-tag">חדשה</span>' : "";
        var delBtn = c.isCustom
          ? '<button type="button" class="admin-btn-delete" data-consp-action="delete" data-idx="' + idx + '">מחק</button>'
          : "";
        return (
          '<article class="admin-comment-item">' +
          '<div class="admin-comment-top">' +
          '<div><span class="admin-product-tag">מיקום #' + (idx + 1) + "</span>" + customBadge +
          "<strong>" + esc(c.title) + "</strong></div>" +
          "</div>" +
          '<div class="admin-comment-actions admin-order-actions">' +
          '<button type="button" data-consp-action="up" data-idx="' + idx + '"' + (idx === 0 ? " disabled" : "") + '>↑ למעלה</button>' +
          '<button type="button" data-consp-action="down" data-idx="' + idx + '"' + (idx === currentConspiracies.length - 1 ? " disabled" : "") + '>↓ למטה</button>' +
          '<input type="number" class="admin-pos-input" min="1" max="' + currentConspiracies.length + '" value="' + (idx + 1) + '" aria-label="מיקום">' +
          '<button type="button" data-consp-action="move" data-idx="' + idx + '">הזז</button>' +
          delBtn +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function saveLinksConfig() {
    setStatus("שומר סדר קישורים...");
    return db.collection("site_config").doc("links").set({
      items: currentLinks,
      updatedAt: new Date().toISOString()
    }).then(function () {
      renderLinks();
      setStatus("הקישורים נשמרו!");
    }).catch(function (err) {
      console.error(err);
      setStatus("שגיאה בשמירת הקישורים (בדוק Firestore Rules עבור site_config).");
    });
  }

  function saveConspiraciesConfig() {
    setStatus("שומר תיאוריות...");
    var order = currentConspiracies.map(function (c) { return c.id; });
    var custom = currentConspiracies
      .filter(function (c) { return c.isCustom; })
      .map(function (c) {
        return { id: c.id, number: c.number, title: c.rawTitle, body: c.body };
      });
    return db.collection("site_config").doc("conspiracies").set({
      order: order,
      custom: custom,
      updatedAt: new Date().toISOString()
    }).then(function () {
      renderConspiracies();
      setStatus("התיאוריות נשמרו!");
    }).catch(function (err) {
      console.error(err);
      setStatus("שגיאה בשמירת התיאוריות (בדוק Firestore Rules עבור site_config).");
    });
  }

  function loadAll() {
    if (!db) {
      setStatus("שגיאה: Firestore לא מחובר.");
      return;
    }
    setStatus("טוען נתונים...");
    Promise.all([
      db.collection("comments").get(),
      db.collection("deleted_comments").get().catch(function () { return null; }),
      db.collection("edited_comments").get().catch(function () { return null; }),
      db.collection("custom_products").get().catch(function () { return null; }),
      db.collection("site_config").doc("links").get().catch(function () { return null; }),
      db.collection("site_config").doc("conspiracies").get().catch(function () { return null; }),
      db.collection("product_suggestions").get().catch(function () { return null; })
    ])
      .then(function (results) {
        var snapshot = results[0];
        var deletedSnap = results[1];
        var editedSnap = results[2];
        var customProdSnap = results[3];
        var linksDoc = results[4];
        var conspDoc = results[5];
        var suggestSnap = results[6];

        // Product suggestions
        productSuggestions = [];
        if (suggestSnap) {
          suggestSnap.forEach(function (doc) {
            var s = doc.data() || {};
            s.id = doc.id;
            productSuggestions.push(s);
          });
          productSuggestions.sort(function (a, b) {
            return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
          });
        }
        renderSuggestions();

        // Custom products
        customProducts = [];
        if (customProdSnap) {
          customProdSnap.forEach(function (doc) {
            var p = doc.data() || {};
            p.id = doc.id;
            customProducts.push(p);
          });
          customProducts.sort(function (a, b) {
            return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
          });
        }
        renderCustomProducts();
        populateCommentTargets();

        // Links
        if (linksDoc && linksDoc.exists && Array.isArray((linksDoc.data() || {}).items)) {
          currentLinks = linksDoc.data().items;
        } else {
          currentLinks = (data.defaultLinks || []).slice();
        }
        renderLinks();

        // Conspiracies
        var baseMap = {};
        (data.defaultConspiracies || []).forEach(function (c) {
          baseMap[c.id] = { id: c.id, title: c.title, isCustom: false };
        });
        var customMap = {};
        var savedOrder = [];
        if (conspDoc && conspDoc.exists) {
          var cData = conspDoc.data() || {};
          if (Array.isArray(cData.custom)) {
            cData.custom.forEach(function (c) {
              var numPrefix = c.number ? "תיאוריה " + c.number + " — " : "";
              customMap[c.id] = {
                id: c.id,
                number: c.number,
                rawTitle: c.title,
                title: numPrefix + (c.title || ""),
                body: c.body,
                isCustom: true
              };
            });
          }
          if (Array.isArray(cData.order)) savedOrder = cData.order;
        }
        var combined = [];
        var seen = {};
        savedOrder.forEach(function (id) {
          var item = customMap[id] || baseMap[id];
          if (item && !seen[id]) {
            combined.push(item);
            seen[id] = true;
          }
        });
        Object.keys(customMap).forEach(function (id) {
          if (!seen[id]) { combined.push(customMap[id]); seen[id] = true; }
        });
        (data.defaultConspiracies || []).forEach(function (c) {
          if (!seen[c.id]) { combined.push(baseMap[c.id]); seen[c.id] = true; }
        });
        currentConspiracies = combined;
        renderConspiracies();

        // Comments
        var deletedIds = {};
        if (deletedSnap) {
          deletedSnap.forEach(function (doc) { deletedIds[doc.id] = true; });
        }
        var editedMap = {};
        if (editedSnap) {
          editedSnap.forEach(function (doc) { editedMap[doc.id] = doc.data() || {}; });
        }

        var pending = [];
        var approved = [];
        snapshot.forEach(function (doc) {
          if (deletedIds[doc.id]) return;
          var item = doc.data() || {};
          item.id = doc.id;
          if (item.status === "approved") approved.push(item);
          else pending.push(item);
        });

        var mine = [];
        (data.comments || []).forEach(function (c) {
          if (c.status === "approved" && !deletedIds[c.id]) {
            var ed = editedMap[c.id];
            mine.push({
              id: c.id,
              productId: c.productId,
              target: c.target,
              author: ed && ed.author != null ? ed.author : c.author,
              rating: ed && ed.rating != null ? ed.rating : c.rating,
              text: ed && ed.text != null ? ed.text : c.text,
              status: c.status,
              createdAt: c.createdAt || "",
              _static: true
            });
          }
        });

        pending.sort(function (a, b) { return String(b.createdAt || "").localeCompare(String(a.createdAt || "")); });
        approved.sort(function (a, b) { return String(b.createdAt || "").localeCompare(String(a.createdAt || "")); });

        pendingCountEl.textContent = String(pending.length);
        approvedCountEl.textContent = String(approved.length);
        staticCountEl.textContent = String(mine.length);
        pendingListEl.innerHTML = renderCommentItems(pending, "pending");
        approvedListEl.innerHTML = renderCommentItems(approved, "approved");
        staticListEl.innerHTML = renderCommentItems(mine, "static");
        setStatus("עודכן.");
      })
      .catch(function (err) {
        console.error(err);
        setStatus("שגיאה בטעינת הנתונים — בדוק Firestore Rules.");
      });
  }

  // ---------- התחברות ----------
  if (!auth) {
    if (loginStatus) loginStatus.textContent = "שגיאה: Firebase Auth לא נטען.";
    return;
  }

  auth.onAuthStateChanged(function (user) {
    if (user) {
      loginBox.hidden = true;
      adminPanel.hidden = false;
      userLabel.textContent = "מחובר בתור: " + (user.email || user.uid);
      loadAll();
    } else {
      loginBox.hidden = false;
      adminPanel.hidden = true;
    }
  });

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (loginStatus) loginStatus.textContent = "מתחבר...";
      auth
        .signInWithEmailAndPassword(emailEl.value.trim(), passEl.value)
        .then(function () {
          if (loginStatus) loginStatus.textContent = "";
          loginForm.reset();
        })
        .catch(function (err) {
          console.error(err);
          if (loginStatus) {
            var code = err && err.code ? err.code : "";
            if (code === "auth/unauthorized-domain") {
              loginStatus.textContent = "הדומיין shaharef246-rgb.github.io לא מאושר ב-Firebase (Authentication → Settings → Authorized domains).";
            } else if (code === "auth/operation-not-allowed") {
              loginStatus.textContent = "ספק Email/Password אינו מופעל ב-Firebase Authentication.";
            } else {
              loginStatus.textContent = "אימייל או סיסמה שגויים (" + (code || "שגיאה לא ידועה") + ").";
            }
          }
        });
    });
  }

  if (logoutBtn) logoutBtn.addEventListener("click", function () { auth.signOut(); });
  if (refreshBtn) refreshBtn.addEventListener("click", loadAll);

  // ---------- הוספת תגובה מהניהול ----------
  if (addCommentForm) {
    addCommentForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var targetVal = commentTargetSelect.value;
      var author = document.getElementById("admin-comment-author").value.trim() || "אנונימי";
      var rating = Math.max(1, Math.min(5, Math.round(Number(document.getElementById("admin-comment-rating").value) || 5)));
      var text = document.getElementById("admin-comment-text").value.trim();
      if (!text) return;
      var payload = {
        author: author,
        rating: rating,
        text: text,
        status: "approved",
        createdAt: new Date().toISOString()
      };
      if (targetVal === "__shop__") payload.target = "shop";
      else payload.productId = targetVal;

      setStatus("מפרסם תגובה...");
      db.collection("comments").add(payload).then(function () {
        addCommentForm.reset();
        document.getElementById("admin-comment-rating").value = "5";
        loadAll();
      }).catch(function (err) {
        console.error(err);
        setStatus("שגיאה בפרסום התגובה.");
      });
    });
  }

  // ---------- הוספת מוצר מהניהול ----------
  if (addProductForm) {
    addProductForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("prod-name").value.trim();
      var category = document.getElementById("prod-category").value.trim() || "כללי";
      var priceRaw = document.getElementById("prod-price").value.trim();
      var stockRaw = document.getElementById("prod-stock").value.trim();
      var desc = document.getElementById("prod-desc").value.trim();
      var img = pendingImageDataUrl || (prodUrlEl ? prodUrlEl.value.trim() : "");
      if (!img) {
        alert("נא להעלות תמונה או להזין קישור URL לתמונה.");
        return;
      }
      var priceLabel = priceRaw.indexOf("מחיר:") === 0 ? priceRaw : "מחיר: " + priceRaw;
      var stockLabel = stockRaw
        ? (stockRaw.indexOf("מצב מלאי:") === 0 ? stockRaw : "מצב מלאי: " + stockRaw)
        : randomMathStock();

      setStatus("שומר מוצר חדש...");
      db.collection("custom_products").add({
        name: name,
        category: category,
        image: img,
        imageAlt: name,
        description: desc,
        priceLabel: priceLabel,
        stockLabel: stockLabel,
        draft: false,
        createdAt: new Date().toISOString()
      }).then(function () {
        addProductForm.reset();
        pendingImageDataUrl = "";
        prodPreviewWrap.hidden = true;
        loadAll();
      }).catch(function (err) {
        console.error(err);
        setStatus("שגיאה בשמירת המוצר (בדוק Firestore Rules עבור custom_products).");
      });
    });
  }

  // ---------- הוספת קישור מהניהול ----------
  if (addLinkForm) {
    addLinkForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var url = document.getElementById("link-url").value.trim();
      var label = document.getElementById("link-label").value.trim();
      var note = document.getElementById("link-note").value.trim();
      var pos = Math.max(1, Math.min(currentLinks.length + 1, Number(linkPosEl.value) || (currentLinks.length + 1)));
      if (!url) return;
      var newItem = {
        id: "link-" + Date.now(),
        url: url,
        label: label,
        note: note
      };
      currentLinks.splice(pos - 1, 0, newItem);
      addLinkForm.reset();
      saveLinksConfig();
    });
  }

  // ---------- הוספת קונספירציה מהניהול ----------
  if (addConspiracyForm) {
    addConspiracyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var num = document.getElementById("consp-number").value.trim();
      var rawTitle = document.getElementById("consp-title").value.trim();
      var body = document.getElementById("consp-body").value.trim();
      var pos = Math.max(1, Math.min(currentConspiracies.length + 1, Number(conspPosEl.value) || 1));
      if (!rawTitle || !body) return;
      var numPrefix = num ? "תיאוריה " + num + " — " : "";
      var newConsp = {
        id: "conspiracy-custom-" + Date.now(),
        number: num,
        rawTitle: rawTitle,
        title: numPrefix + rawTitle,
        body: body,
        isCustom: true
      };
      currentConspiracies.splice(pos - 1, 0, newConsp);
      addConspiracyForm.reset();
      saveConspiraciesConfig();
    });
  }

  // ---------- פעולות לחיצה (תגובות, מוצרים, קישורים, קונספירציות) ----------
  document.addEventListener("click", function (event) {
    // מחיקת הצעת מוצר
    var suggestDelBtn = event.target.closest('[data-suggest-action="delete"]');
    if (suggestDelBtn && db) {
      var sid = suggestDelBtn.getAttribute("data-id");
      if (!sid) return;
      suggestDelBtn.disabled = true;
      db.collection("product_suggestions").doc(sid).delete().then(loadAll).catch(function (err) {
        console.error(err);
        suggestDelBtn.disabled = false;
        setStatus("שגיאה במחיקת ההצעה.");
      });
      return;
    }

    // פעולות על קישורים
    var linkBtn = event.target.closest("[data-link-action]");
    if (linkBtn && db) {
      var lAction = linkBtn.getAttribute("data-link-action");
      var lIdx = Number(linkBtn.getAttribute("data-idx"));
      if (lAction === "up" && lIdx > 0) {
        var tmp = currentLinks[lIdx - 1];
        currentLinks[lIdx - 1] = currentLinks[lIdx];
        currentLinks[lIdx] = tmp;
        saveLinksConfig();
      } else if (lAction === "down" && lIdx < currentLinks.length - 1) {
        var tmp2 = currentLinks[lIdx + 1];
        currentLinks[lIdx + 1] = currentLinks[lIdx];
        currentLinks[lIdx] = tmp2;
        saveLinksConfig();
      } else if (lAction === "move") {
        var wrap = linkBtn.closest(".admin-order-actions");
        var targetPos = Number(wrap.querySelector(".admin-pos-input").value) - 1;
        targetPos = Math.max(0, Math.min(currentLinks.length - 1, targetPos));
        var moved = currentLinks.splice(lIdx, 1)[0];
        currentLinks.splice(targetPos, 0, moved);
        saveLinksConfig();
      } else if (lAction === "delete") {
        currentLinks.splice(lIdx, 1);
        saveLinksConfig();
      }
      return;
    }

    // פעולות על קונספירציות
    var conspBtn = event.target.closest("[data-consp-action]");
    if (conspBtn && db) {
      var cAction = conspBtn.getAttribute("data-consp-action");
      var cIdx = Number(conspBtn.getAttribute("data-idx"));
      if (cAction === "up" && cIdx > 0) {
        var ctmp = currentConspiracies[cIdx - 1];
        currentConspiracies[cIdx - 1] = currentConspiracies[cIdx];
        currentConspiracies[cIdx] = ctmp;
        saveConspiraciesConfig();
      } else if (cAction === "down" && cIdx < currentConspiracies.length - 1) {
        var ctmp2 = currentConspiracies[cIdx + 1];
        currentConspiracies[cIdx + 1] = currentConspiracies[cIdx];
        currentConspiracies[cIdx] = ctmp2;
        saveConspiraciesConfig();
      } else if (cAction === "move") {
        var cwrap = conspBtn.closest(".admin-order-actions");
        var cTargetPos = Number(cwrap.querySelector(".admin-pos-input").value) - 1;
        cTargetPos = Math.max(0, Math.min(currentConspiracies.length - 1, cTargetPos));
        var cmoved = currentConspiracies.splice(cIdx, 1)[0];
        currentConspiracies.splice(cTargetPos, 0, cmoved);
        saveConspiraciesConfig();
      } else if (cAction === "delete") {
        currentConspiracies.splice(cIdx, 1);
        saveConspiraciesConfig();
      }
      return;
    }

    // פעולות על מוצרים מותאמים
    var prodBtn = event.target.closest("[data-prod-action]");
    if (prodBtn && db) {
      var pAction = prodBtn.getAttribute("data-prod-action");
      var pid = prodBtn.getAttribute("data-id");
      if (pAction === "edit") {
        var pForm = prodBtn.closest(".admin-comment-item").querySelector(".admin-prod-edit-form");
        if (pForm) pForm.hidden = !pForm.hidden;
      } else if (pAction === "cancel-edit") {
        var pcForm = prodBtn.closest(".admin-prod-edit-form");
        if (pcForm) pcForm.hidden = true;
      } else if (pAction === "delete" && pid) {
        prodBtn.disabled = true;
        db.collection("custom_products").doc(pid).delete().then(loadAll).catch(function (err) {
          console.error(err);
          prodBtn.disabled = false;
          setStatus("שגיאה במחיקת המוצר.");
        });
      }
      return;
    }

    // פעולות על תגובות
    var btn = event.target.closest("[data-action]");
    if (!btn || !db) return;
    var action = btn.getAttribute("data-action");
    var id = btn.getAttribute("data-id");
    if (!id) return;

    if (action === "edit") {
      var card = btn.closest(".admin-comment-item");
      var form = card ? card.querySelector(".admin-edit-form") : null;
      if (form) form.hidden = !form.hidden;
      return;
    }
    if (action === "cancel-edit") {
      var cancelCard = btn.closest(".admin-comment-item");
      var cancelForm = cancelCard ? cancelCard.querySelector(".admin-edit-form") : null;
      if (cancelForm) cancelForm.hidden = true;
      return;
    }

    btn.disabled = true;
    if (action === "approve") {
      db.collection("comments").doc(id).update({ status: "approved" }).then(loadAll).catch(function (err) {
        console.error(err);
        btn.disabled = false;
        setStatus("שגיאה באישור התגובה.");
      });
    } else if (action === "delete") {
      var source = btn.getAttribute("data-source");
      var op = source === "static"
        ? db.collection("deleted_comments").doc(id).set({ id: id, deletedAt: new Date().toISOString() })
        : db.collection("comments").doc(id).delete();
      op.then(loadAll).catch(function (err) {
        console.error(err);
        btn.disabled = false;
        setStatus("שגיאה במחיקת התגובה.");
      });
    }
  });

  // ---------- שמירת עריכת תגובה / מוצר / אישור הצעת מוצר ----------
  document.addEventListener("submit", function (event) {
    var suggestForm = event.target.closest(".admin-suggestion-form");
    if (suggestForm && db) {
      event.preventDefault();
      var sid = suggestForm.getAttribute("data-id");
      var sName = suggestForm.querySelector('input[name="name"]').value.trim();
      var sCat = suggestForm.querySelector('input[name="category"]').value.trim() || "כללי";
      var sPriceRaw = suggestForm.querySelector('input[name="price"]').value.trim();
      var sStockRaw = suggestForm.querySelector('input[name="stock"]').value.trim();
      var sDesc = suggestForm.querySelector('textarea[name="description"]').value.trim();
      var sImageUrl = suggestForm.querySelector('input[name="image"]').value.trim();
      var sFileInput = suggestForm.querySelector('input[name="imageFile"]');
      var sFile = sFileInput && sFileInput.files && sFileInput.files[0];

      var submitBtn = suggestForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      setStatus("מאשר ומוסיף מוצר...");

      var imgPromise = sFile ? compressImageFile(sFile) : Promise.resolve(sImageUrl);
      imgPromise
        .then(function (finalImg) {
          if (!finalImg) {
            alert("נא להוסיף תמונה (קישור או קובץ) לפני האישור.");
            if (submitBtn) submitBtn.disabled = false;
            return null;
          }
          var priceLabel = sPriceRaw.indexOf("מחיר:") === 0 ? sPriceRaw : "מחיר: " + sPriceRaw;
          var stockLabel = sStockRaw
            ? (sStockRaw.indexOf("מצב מלאי:") === 0 ? sStockRaw : "מצב מלאי: " + sStockRaw)
            : randomMathStock();

          return db.collection("custom_products").add({
            name: sName,
            category: sCat,
            image: finalImg,
            imageAlt: sName,
            description: sDesc,
            priceLabel: priceLabel,
            stockLabel: stockLabel,
            draft: false,
            createdAt: new Date().toISOString()
          }).then(function () {
            return db.collection("product_suggestions").doc(sid).delete();
          }).then(loadAll);
        })
        .catch(function (err) {
          console.error(err);
          if (submitBtn) submitBtn.disabled = false;
          setStatus("שגיאה באישור ההצעה.");
        });
      return;
    }

    var prodEditForm = event.target.closest(".admin-prod-edit-form");
    if (prodEditForm && db) {
      event.preventDefault();
      var pid = prodEditForm.getAttribute("data-id");
      db.collection("custom_products").doc(pid).update({
        name: prodEditForm.querySelector('input[name="name"]').value.trim(),
        category: prodEditForm.querySelector('input[name="category"]').value.trim(),
        priceLabel: prodEditForm.querySelector('input[name="priceLabel"]').value.trim(),
        stockLabel: prodEditForm.querySelector('input[name="stockLabel"]').value.trim(),
        description: prodEditForm.querySelector('textarea[name="description"]').value.trim()
      }).then(loadAll).catch(function (err) {
        console.error(err);
        setStatus("שגיאה בעריכת המוצר.");
      });
      return;
    }

    var form = event.target.closest(".admin-edit-form");
    if (!form || !db) return;
    event.preventDefault();
    var id = form.getAttribute("data-id");
    var source = form.getAttribute("data-source");
    var author = form.querySelector('input[name="author"]').value.trim() || "אנונימי";
    var rating = Math.max(1, Math.min(5, Math.round(Number(form.querySelector('input[name="rating"]').value) || 5)));
    var text = form.querySelector('textarea[name="text"]').value.trim();
    if (!id || !text) return;

    var saveBtn = form.querySelector('button[type="submit"]');
    if (saveBtn) saveBtn.disabled = true;
    setStatus("שומר עריכה...");

    var op = source === "static"
      ? db.collection("edited_comments").doc(id).set({
          author: author,
          rating: rating,
          text: text,
          updatedAt: new Date().toISOString()
        })
      : db.collection("comments").doc(id).update({
          author: author,
          rating: rating,
          text: text
        });

    op.then(loadAll).catch(function (err) {
      console.error(err);
      if (saveBtn) saveBtn.disabled = false;
      setStatus("שגיאה בשמירת העריכה.");
    });
  });
})();
