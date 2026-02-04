
  // Hel links
  const sendLink = document.querySelector(".send-link");
  const shareLink = document.querySelector(".share-link");

  // Hel sections
  const sendSection = document.getElementById("send");
  const shareSection = document.getElementById("share");

  // Marka Send Card la riixo
  sendLink.addEventListener("click", function (e) {
    e.preventDefault(); // jooji default jump
    sendSection.style.display = "block";
    shareSection.style.display = "none";
    alert("🎉 Card-ka si guul ah ayaa loo diray!");
  });

  // Marka Share la riixo
  shareLink.addEventListener("click", function (e) {
    e.preventDefault();
    shareSection.style.display = "block";
    sendSection.style.display = "none";
    alert("📢 Card-ka waa lala wadaagay baraha bulshada!");
  });

