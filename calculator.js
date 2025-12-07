document.addEventListener("DOMContentLoaded", () => {
  const basePriceInput = document.getElementById("basePrice");
  const nightsInput = document.getElementById("nights");
  const depositPercentInput = document.getElementById("depositPercent");
  const topTermCheckbox = document.getElementById("topTerm");
  const existingClientCheckbox = document.getElementById("existingClient"); // новый чекбокс

  const rentElem = document.getElementById("checkinPrice");
  const depositElem = document.getElementById("deposit");
  const commissionElem = document.getElementById("commission");
  const totalElem = document.getElementById("total");
  const resetBtn = document.getElementById("resetBtn");

  depositPercentInput.min = "0";
  depositPercentInput.max = "50";
  depositPercentInput.step = "10";
  if (depositPercentInput.value === "") depositPercentInput.value = "0";

  let basePercent = 0;
  let commissionValue = 0;
  let initialRent = 0;
  let initialDeposit = 0;

  function getBasePercent(nights, top) {
    if (!top) {
      if (nights <= 3) return { percent: 150, commission: 1000 };
      if (nights <= 7) return { percent: 100, commission: 1500 };
      if (nights <= 14) return { percent: 80, commission: 2000 };
      return { percent: 50, commission: 3000 };
    } else {
      if (nights <= 3) return { percent: 300, commission: 1000 };
      if (nights <= 7) return { percent: 150, commission: 1500 };
      if (nights <= 14) return { percent: 100, commission: 2000 };
      return { percent: 80, commission: 3000 };
    }
  }

  function clearOutputs() {
    rentElem.textContent = "";
    depositElem.textContent = "";
    commissionElem.textContent = "";
    totalElem.textContent = "";
  }

  function calculateBaseSync() {
    const base = Number(basePriceInput.value);
    const nights = Number(nightsInput.value);
    const top = topTermCheckbox.checked;

    if (!base || !nights || nights <= 0) {
      clearOutputs();
      return false;
    }

    const { percent, commission } = getBasePercent(nights, top);
    basePercent = percent;

    // если существующий клиент — комиссия = 0
    commissionValue = existingClientCheckbox.checked ? 0 : commission;

    const adjustedPrice = base * (1 + basePercent / 100);
    initialRent = (adjustedPrice / 30) * nights;
    initialDeposit = initialRent;

    rentElem.textContent = Math.round(initialRent);
    depositElem.textContent = Math.round(initialDeposit);
    commissionElem.textContent = Math.round(commissionValue);
    totalElem.textContent = Math.round(initialRent + initialDeposit + commissionValue);

    return true;
  }

  async function applyDepositReductionAsync() {
    await new Promise((resolve) => setTimeout(resolve, 20));

    if (!initialRent || !initialDeposit) return;

    let depositPercent = Number(depositPercentInput.value);
    if (Number.isNaN(depositPercent)) depositPercent = 0;
    depositPercent = Math.round(depositPercent / 10) * 10;
    depositPercent = Math.min(Math.max(depositPercent, 0), 50);
    depositPercentInput.value = String(depositPercent);

    if (depositPercent === 0) {
      rentElem.textContent = Math.round(initialRent);
      depositElem.textContent = Math.round(initialDeposit);
      commissionElem.textContent = Math.round(commissionValue);
      totalElem.textContent = Math.round(initialRent + initialDeposit + commissionValue);
      return;
    }

    const extraPercent = Math.floor(depositPercent / 10) * 5;
    const finalPercent = basePercent + extraPercent;

    const base = Number(basePriceInput.value);
    const nights = Number(nightsInput.value);
    const newRent = ((base * (1 + finalPercent / 100)) / 30) * nights;
    const reducedDeposit = initialDeposit * (1 - depositPercent / 100);

    rentElem.textContent = Math.round(newRent);
    depositElem.textContent = Math.round(reducedDeposit);
    commissionElem.textContent = Math.round(commissionValue);
    totalElem.textContent = Math.round(newRent + reducedDeposit + commissionValue);
  }

  async function calculate() {
    const ok = calculateBaseSync();
    if (!ok) return;
    await applyDepositReductionAsync();
  }

  // События
  basePriceInput.addEventListener("input", calculate);
  nightsInput.addEventListener("input", calculate);
  depositPercentInput.addEventListener("input", calculate);
  topTermCheckbox.addEventListener("change", calculate);
  existingClientCheckbox.addEventListener("change", calculate);

  resetBtn.addEventListener("click", () => {
    basePriceInput.value = "";
    nightsInput.value = "";
    depositPercentInput.value = "0";
    topTermCheckbox.checked = false;
    existingClientCheckbox.checked = false;

    basePercent = 0;
    commissionValue = 0;
    initialRent = 0;
    initialDeposit = 0;

    clearOutputs();
  });

  // Первичный расчет
  calculate();
});
