// PH Debt Clock
// V0.2

// Official source values
const nationalDebt = 19065689300000;
const population = 112729484;

// Official debt reference date
const debtReferenceDate = new Date("2026-06-30T23:59:59+08:00");

// Estimated debt increase based on Jan-Jun 2026 trend
const estimatedIncreasePerSecond = 71892;


// Formatting
function formatPeso(value) {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        maximumFractionDigits: 0
    }).format(value);
}

function formatNumber(value) {
    return new Intl.NumberFormat("en-PH").format(value);
}



document.getElementById("increase-per-second").textContent =
    `+${formatPeso(estimatedIncreasePerSecond)} / second`;




// Official debt per citizen
const debtPerCitizen = nationalDebt / population;


// Display official values
document.getElementById("national-debt").textContent =
    formatPeso(nationalDebt);

document.getElementById("population").textContent =
    formatNumber(population);

document.getElementById("debt-per-citizen").textContent =
    formatPeso(debtPerCitizen);


// Calculate estimated live debt
function updateLiveDebt() {

    const now = new Date();

    const elapsedMilliseconds =
        now.getTime() - debtReferenceDate.getTime();

    const elapsedSeconds =
        Math.max(0, elapsedMilliseconds / 1000);

    const estimatedLiveDebt =
        nationalDebt +
        (elapsedSeconds * estimatedIncreasePerSecond);

    document.getElementById("live-debt").textContent =
        formatPeso(estimatedLiveDebt);
}


// Update immediately
updateLiveDebt();

// Update every second
setInterval(updateLiveDebt, 1000);