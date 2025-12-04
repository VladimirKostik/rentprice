// Получаем элементы
const nightsInput = document.getElementById("nights");
const basePriceInput = document.getElementById("basePrice");
const topTermCheckbox = document.getElementById("topTerm");

const checkinPriceOutput = document.getElementById("checkinPrice");
const commissionOutput = document.getElementById("commission");

// Функция расчёта
function calculate() {
  const nights = Number(nightsInput.value);
  const basePrice = Number(basePriceInput.value);
  const topTerm = topTermCheckbox.checked;

  if (!nights || !basePrice) {
    checkinPriceOutput.textContent = "";
    commissionOutput.textContent = "";
    return;
  }

  let priceMultiplier = 0; // коэффициент увеличения цены
  let commission = 0;

  if (!topTerm) {
    if (nights >= 1 && nights <= 3) {
      priceMultiplier = 1.5;
      commission = 1000;
    } else if (nights >= 4 && nights <= 7) {
      priceMultiplier = 1.0;
      commission = 1500;
    } else if (nights >= 8 && nights <= 14) {
      priceMultiplier = 0.8;
      commission = 2000;
    } else if (nights >= 15 && nights <= 30) {
      priceMultiplier = 0.5;
      commission = 3000;
    } else {
      priceMultiplier = 0;
      commission = 0;
    }
  } else { // topTerm = true
    if (nights >= 1 && nights <= 3) {
      priceMultiplier = 3.0;
      commission = 1000;
    } else if (nights >= 4 && nights <= 7) {
      priceMultiplier = 1.5;
      commission = 1500;
    } else if (nights >= 8 && nights <= 14) {
      priceMultiplier = 1.0;
      commission = 2000;
    } else if (nights >= 15 && nights <= 30) {
      priceMultiplier = 0.8;
      commission = 3000;
    } else {
      priceMultiplier = 0;
      commission = 0;
    }
  }

  const totalPrice = basePrice + (basePrice * priceMultiplier);

  checkinPriceOutput.textContent = totalPrice.toFixed(2);
  commissionOutput.textContent = commission.toFixed(2);
}

// Ставим слушатели событий
nightsInput.addEventListener("input", calculate);
basePriceInput.addEventListener("input", calculate);
topTermCheckbox.addEventListener("change", calculate);
