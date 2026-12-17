// ===== CHANGE THESE =====
var TELEGRAM_USERNAME = "BEAST_1K"; // Telegram username without @
var QR_IMAGE = "image/fam_qr_1024.png";          // put your QR image here
// ========================
(function () {
  var clock = document.getElementById("clock");
  function p(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var d = new Date();
    clock.textContent = p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);

  var img = document.getElementById("qr");
  img.src = QR_IMAGE;
  img.onerror = function () {
    var m = document.createElement("div");
    m.className = "miss";
    m.textContent = "Add your QR image at " + QR_IMAGE;
    img.replaceWith(m);
  };

  document.getElementById("proof").href = "https://t.me/" + encodeURIComponent(TELEGRAM_USERNAME.replace(/^@/, ""));
})();
