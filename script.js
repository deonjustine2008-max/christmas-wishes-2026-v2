
/* =====================================
   CHRISTMAS WISHES 2026
   Main JavaScript
===================================== */

// Get HTML elements
const recipient = document.getElementById("recipient");
const template = document.getElementById("template");
const custom = document.getElementById("custom");
const sender = document.getElementById("sender");

const cardRecipient = document.getElementById("cardRecipient");
const cardMessage = document.getElementById("cardMessage");
const cardSender = document.getElementById("cardSender");

const updateButton = document.getElementById("updateCard");
const downloadButton = document.getElementById("downloadCard");
const card = document.getElementById("card");


/* =====================================
   UPDATE GREETING CARD
===================================== */

function updateCard() {
  const name = recipient.value.trim();
  const selectedGreeting = template.value;
  const personalMessage = custom.value.trim();
  const senderName = sender.value.trim();

  cardRecipient.textContent = name
    ? "To " + name
    : "To Someone Special";

  cardMessage.textContent = personalMessage || selectedGreeting;

  cardSender.textContent = senderName
    ? "With warm wishes, " + senderName
    : "With warm wishes";
}


/* =====================================
   LIVE PREVIEW
===================================== */

updateButton.addEventListener("click", updateCard);

[recipient, template, custom, sender].forEach(element => {
  element.addEventListener("input", updateCard);
  element.addEventListener("change", updateCard);
});


/* =====================================
   DOWNLOAD CARD AS PNG
===================================== */

downloadButton.addEventListener("click", async () => {

  if (typeof html2canvas === "undefined") {
    alert("Card download library is unavailable. Check your internet connection.");
    return;
  }

  try {
    updateCard();

    downloadButton.disabled = true;
    downloadButton.textContent = "Preparing your card...";

    const canvas = await html2canvas(card, {
      scale: 2,
      backgroundColor: null,
      useCORS: true
    });

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.download = "Christmas-Wishes-2026.png";
    link.href = image;

    document.body.appendChild(link);
    link.click();
    link.remove();

  } catch (error) {
    console.error("Card download error:", error);
    alert("Unable to download your card. Please try again.");

  } finally {
    downloadButton.disabled = false;
    downloadButton.textContent = "Download Card as PNG";
  }

});


/* =====================================
   CURRENT YEAR / FOOTER
===================================== */

const footerYear = document.getElementById("footerYear");

if (footerYear) {
  footerYear.textContent = "2026";
}


/* =====================================
   INITIALIZE WEBSITE
===================================== */

updateCard();

console.log("Christmas Wishes 2026 loaded successfully!");
