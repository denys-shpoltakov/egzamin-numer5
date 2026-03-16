// przyciski
const osoboweBtn = document.getElementById("osoboweBtn");
const kontaktowaBtn = document.getElementById("kontaktowaBtn");
const haslowaBtn = document.getElementById("haslowaBtn");

// sekcji
const osoboweSekcja = document.getElementById("osobowe");
const kontaktoweSekcja = document.getElementById("kontaktowe");
const haslowaSekcja = document.getElementById("haslo");

// inputy
const inputPassword = document.getElementById("password");
const inputPasswordRepeat = document.getElementById("password_repeat");

osoboweBtn.addEventListener("click", function () {
  // узнать, почему оно пропускает с пустыми полями
  osoboweSekcja.style.display = "none";
  kontaktoweSekcja.style.display = "flex";
});

kontaktowaBtn.addEventListener("click", function () {
  // узнать, почему оно пропускает с пустыми полями
  kontaktoweSekcja.style.display = "none";
  haslowaSekcja.style.display = "flex";
});

haslowaBtn.addEventListener("click", function () {
  // а здесь вообще не работает
  if (inputPassword !== inputPasswordRepeat) {
    alert("Podane hasła różnią się");
  } else {
    // rejestracja skończona
  }
});
