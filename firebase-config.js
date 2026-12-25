// ============================================================
// בלה הפרה — חיבור ל-Firebase Firestore
// ============================================================
(function () {
  if (typeof firebase === "undefined") return;

  var firebaseConfig = {
    apiKey: "AIzaSyDTvGahXqBHbLg6-y_2JoqFgaysYZeUsOk",
    authDomain: "bella-apara.firebaseapp.com",
    projectId: "bella-apara",
    storageBucket: "bella-apara.firebasestorage.app",
    messagingSenderId: "1000183185323",
    appId: "1:1000183185323:web:a4b74e2a96f27514569cee",
    measurementId: "G-7ZMBC2QE3C"
  };

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  window.BELLA_DB = firebase.firestore();
  if (typeof firebase.auth === "function") {
    window.BELLA_AUTH = firebase.auth();
  }
})();
