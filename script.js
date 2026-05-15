const tipButton = document.getElementById("tipButton");
const tipText = document.getElementById("tipText");

tipButton.addEventListener("click", function () {
    tipText.textContent = "A good supply chain dashboard should clearly show inventory risk, the supplier lead time, and out stock risk.";
});