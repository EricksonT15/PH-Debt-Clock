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




// Historical National Government Debt
// Source: Bureau of the Treasury
// Values are in Philippine pesos

const debtHistoryLabels = [
    "Jan 2026",
    "Feb 2026",
    "Mar 2026",
    "Apr 2026",
    "May 2026",
    "Jun 2026"
];

const debtHistoryValues = [
    18133962570000,
    18159698300000,
    18488134300000,
    18470595300000,
    18546711300000,
    19065689300000
];

const debtChartCanvas =
    document.getElementById("debt-chart");

const debtChart = new Chart(debtChartCanvas, {
    type: "line",

    data: {
        labels: debtHistoryLabels,

        datasets: [
            {
                label: "National Government Debt",

                data: debtHistoryValues,

                borderWidth: 3,

                tension: 0.25
            }
        ]
    },

    options: {
        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                labels: {
                    color: "#c8d4e3"
                }
            },

            tooltip: {
                callbacks: {
                    label: function(context) {

                        const value = context.raw;

                        return formatPeso(value);
                    }
                }
            }
        },

        scales: {
            x: {
                ticks: {
                    color: "#8fa4bf"
                },

                grid: {
                    color: "rgba(143, 164, 191, 0.10)"
                }
            },

            y: {
                ticks: {
                    color: "#8fa4bf",
                    maxTicksLimit: 6,

                    callback: function(value) {
                        return "₱" +
                            (value / 1_000_000_000_000).toFixed(1) +
                            "T";
                    }
                },

                grid: {
                    color: "rgba(143, 164, 191, 0.10)"
                }
            }
        }
    }    
        
});



// June 2026 debt composition
const domesticDebt = 12837836300000;
const externalDebt = 6227853000000;

const compositionCanvas =
    document.getElementById("composition-chart");

const compositionChart = new Chart(compositionCanvas, {
    type: "doughnut",

    data: {
        labels: [
            "Domestic Debt",
            "External Debt"
        ],

        datasets: [
            {
                data: [
                    domesticDebt,
                    externalDebt
                ]
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                labels: {
                    color: "#c8d4e3"
                }
            },

            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ": " +
                            formatPeso(context.raw);
                    }
                }
            }
        }
    }
});