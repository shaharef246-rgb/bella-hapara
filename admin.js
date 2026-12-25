// ============================================================
// בלה הפרה — ממשק ניהול ואישור תגובות (admin.html)
// ============================================================
(function () {
  "use strict";

  var auth = window.BELLA_AUTH;
  var db = window.BELLA_DB;
  var data = window.BELLA_DATA || { products: [] };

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

  var pendingCountEl = document.getElementById("pending-count");
  var approvedCountEl = document.getElementById("approved-count");
  var pendingListEl = document.getElementById("pending-list");
  var approvedListEl = document.getElementById("approved-list");

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function productNameFor(item) {
    if (!item.productId) return "החנות (עמוד קישורים)";
    for (var i = 0; i < data.products.length; i += 1) {
      if (data.products[i].id === item.productId) return data.products[i].name;
    }
    return item.productId;
  }

  function starsText(rating) {
    var score = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
    return "★".repeat(score) + "☆".repeat(5 - score);
  }

  function formatDate(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("he-IL");
    } catch (e) {
      return String(iso);
    }
  }

  function renderItems(items, isPending) {
    if (!items.length) {
      return '<p class="no-comments">' + (isPending ? "אין תגובות שממתינות לאישור." : "אין תגובות מאושרות ב-Firestore.") + "</p>";
    }
    return items
      .map(function (c) {
        var approveBtn = isPending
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
          '<p class="admin-comment-text">' + esc(c.text) + "</p>" +
          '<div class="admin-comment-actions">' +
          approveBtn +
          '<button type="button" class="admin-btn-delete" data-action="delete" data-id="' + esc(c.id) + '">מחק</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function loadComments() {
    if (!db) {
      if (statusEl) statusEl.textContent = "שגיאה: Firestore לא מחובר.";
      return;
    }
    if (statusEl) statusEl.textContent = "טוען תגובות...";
    db.collection("comments")
      .get()
      .then(function (snapshot) {
        var pending = [];
        var approved = [];
        snapshot.forEach(function (doc) {
          var item = doc.data() || {};
          item.id = doc.id;
          if (item.status === "approved") {
            approved.push(item);
          } else {
            pending.push(item);
          }
        });
        pending.sort(function (a, b) {
          return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
        });
        approved.sort(function (a, b) {
          return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
        });

        pendingCountEl.textContent = String(pending.length);
        approvedCountEl.textContent = String(approved.length);
        pendingListEl.innerHTML = renderItems(pending, true);
        approvedListEl.innerHTML = renderItems(approved, false);
        if (statusEl) statusEl.textContent = "עודכן.";
      })
      .catch(function (err) {
        console.error(err);
        if (statusEl) {
          statusEl.textContent = "שגיאה בטעינת תגובות — בדוק הרשאות (Rules) ב-Firestore.";
        }
      });
  }

  if (!auth) {
    if (loginStatus) loginStatus.textContent = "שגיאה: Firebase Auth לא נטען.";
    return;
  }

  auth.onAuthStateChanged(function (user) {
    if (user) {
      loginBox.hidden = true;
      adminPanel.hidden = false;
      userLabel.textContent = "מחובר בתור: " + (user.email || user.uid);
      loadComments();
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

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      auth.signOut();
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener("click", loadComments);
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-action]");
    if (!btn || !db) return;
    var action = btn.getAttribute("data-action");
    var id = btn.getAttribute("data-id");
    if (!id) return;

    btn.disabled = true;
    if (action === "approve") {
      db.collection("comments")
        .doc(id)
        .update({ status: "approved" })
        .then(loadComments)
        .catch(function (err) {
          console.error(err);
          btn.disabled = false;
          if (statusEl) statusEl.textContent = "שגיאה באישור התגובה (בדוק Firestore Rules).";
        });
    } else if (action === "delete") {
      db.collection("comments")
        .doc(id)
        .delete()
        .then(loadComments)
        .catch(function (err) {
          console.error(err);
          btn.disabled = false;
          if (statusEl) statusEl.textContent = "שגיאה במחיקת התגובה (בדוק Firestore Rules).";
        });
    }
  });
})();
