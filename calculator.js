document.addEventListener("DOMContentLoaded", () => {
    const basePriceInput = document.getElementById("basePrice");
    const nightsInput = document.getElementById("nights");
    const depositPercentInput = document.getElementById("depositPercent");
    const topTermCheckbox = document.getElementById("topTerm");

    const rentElem = document.getElementById("checkinPrice");
    const depositElem = document.getElementById("deposit");
    const commissionElem = document.getElementById("commission");
    const totalElem = document.getElementById("total");
    const resetBtn = document.getElementById("resetBtn");

    let basePercent = 0;
    let commissionValue = 0;
    let calculatedRent = 0;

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

    function calculateBase() {
        const base = Number(basePriceInput.value);
        const nights = Number(nightsInput.value);
        const top = topTermCheckbox.checked;

        if (!base || !nights) {
            rentElem.textContent = "";
            depositElem.textContent = "";
            commissionElem.textContent = "";
            totalElem.textContent = "";
            return;
        }

        const { percent, commission } = getBasePercent(nights, top);
        basePercent = percent;
        commissionValue = commission;

        const adjustedPrice = base * (1 + basePercent / 100);
        calculatedRent = (adjustedPrice / 30) * nights;

        // выводим первоначальные значения
        rentElem.textContent = Math.round(calculatedRent);
        depositElem.textContent = Math.round(calculatedRent);
        commissionElem.textContent = commissionValue;
        totalElem.textContent = Math.round(calculatedRent + commissionValue);
    }

    function applyDepositReduction() {
        let depositPercent = Number(depositPercentInput.value);

        if (!depositPercent) return; // 0% - ничего не делаем
        if (depositPercent < 1) depositPercent = 1;
        if (depositPercent > 50) depositPercent = 50;

        const base = Number(basePriceInput.value);
        const nights = Number(nightsInput.value);

        // уменьшаем залог на введенный процент
        const actualDepositPercent = 100 - depositPercent;

        // каждые -10% залога → +5% к базовой надбавке
        const extraPercent = Math.floor(depositPercent / 10) * 5;

        const finalPercent = basePercent + extraPercent;

        const adjustedPrice = base * (1 + finalPercent / 100);
        const newRent = (adjustedPrice / 30) * nights;

        rentElem.textContent = Math.round(newRent);

        // залог = аренда * actualDepositPercent / 100
        depositElem.textContent = Math.round(newRent * (actualDepositPercent / 100));

        totalElem.textContent = Math.round(newRent + commissionValue);
    }

    function calculate() {
        calculateBase();
        applyDepositReduction();
    }

    basePriceInput.addEventListener("input", calculate);
    nightsInput.addEventListener("input", calculate);
    depositPercentInput.addEventListener("input", calculate);
    topTermCheckbox.addEventListener("change", calculate);

    resetBtn.addEventListener("click", () => {
        basePriceInput.value = "";
        nightsInput.value = "";
        depositPercentInput.value = "";
        topTermCheckbox.checked = false;

        rentElem.textContent = "";
        depositElem.textContent = "";
        commissionElem.textContent = "";
        totalElem.textContent = "";
    });

    calculate();
});

