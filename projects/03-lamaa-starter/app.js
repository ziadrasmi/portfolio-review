const carType = document.querySelector("#car-type");
const message = document.querySelector("#quote-message");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

const carTypes = {
  sedan: "سيدان",
  hatchback: "هاتشباك",
  suv: "SUV"
};

function updateMessage() {
  const selectedType = carType.value;

  copyStatus.textContent = "";

  if (!selectedType) {
    message.value = "";
    copyButton.disabled = true;
    return;
  }

  if (selectedType === "unknown") {
    message.value =
      "مساء الخير يا لَمعة، عايز أعرف سعر التلميع الخارجي " +
      "ومش متأكد من فئة عربيتي. ممكن أبعتلكم الموديل وصورة؟";
  } else {
    message.value =
      `مساء الخير يا لَمعة، معايا عربية ${carTypes[selectedType]} ` +
      "وعايز أعرف سعر التلميع الخارجي. محتاجين مني صور إيه؟";
  }

  copyButton.disabled = false;
}

carType.addEventListener("change", updateMessage);

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = "تم نسخ الرسالة بنجاح.";
  } catch {
    message.focus();
    message.select();

    copyStatus.textContent =
      "تقدر تنسخ النص المحدد يدويًا.";
  }
});