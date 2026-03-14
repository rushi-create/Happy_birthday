function startSurprise() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("mainContent").classList.remove("hidden");
  document.getElementById("music").play();
}

function openGift() {
  document.getElementById("giftMessage").classList.remove("hidden");
}
