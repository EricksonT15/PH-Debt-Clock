
// PH Debt Clock — V0.7
// Source: validated Bureau of the Treasury JSON
// Population: PSA, July 1, 2024 (not a live population estimate)

const population = 112729484;
let nationalDebt = 0;
let debtReferenceDate = null;
let estimatedIncreasePerSecond = 0;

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

function formatReportDate(date) {
    const [year, month, day] = date.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
    }).format(new Date(Date.UTC(year, month - 1, day)));
}

function formatMonth(monthString) {
    const [year, month] = monthString.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
        month: "long", timeZone: "UTC"
    }).format(new Date(Date.UTC(year, month - 1, 1)));
}

function signedRate(rate) {
    return `${rate >= 0 ? "+" : "−"}${formatPeso(Math.abs(rate))} / second`;
}

function reportTimestamp(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(`Invalid reporting date: ${date}`);
    }
    const timestamp = Date.parse(`${date}T23:59:59+08:00`);
    if (!Number.isFinite(timestamp)) {
        throw new Error(`Invalid reporting date: ${date}`);
    }
    return timestamp;
}

// Show placeholders until the official data has been checked.
document.getElementById("national-debt").textContent = "Loading...";
document.getElementById("live-debt").textContent = "Loading...";
document.getElementById("debt-per-citizen").textContent = "Loading...";
document.getElementById("increase-per-second").textContent = "Loading...";
document.getElementById("population").textContent = formatNumber(population);

// =========================================
// Mechanical debt counter (existing CSS)
// =========================================

const liveDebtElement = document.getElementById("live-debt");
const odometerWheels = [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let counterRunning = false;

function estimatedDebtNow() {
    const seconds = Math.max(
        0, (Date.now() - debtReferenceDate.getTime()) / 1000
    );
    return Math.max(0, nationalDebt + seconds * estimatedIncreasePerSecond);
}

function buildMechanicalOdometer(value) {
    liveDebtElement.replaceChildren();
    odometerWheels.length = 0;

    const currency = document.createElement("span");
    currency.className = "odometer-currency";
    currency.textContent = "₱";
    liveDebtElement.appendChild(currency);

    const formatted = Math.floor(value).toLocaleString("en-PH");

    for (const character of formatted) {
        if (!/\d/.test(character)) {
            const separator = document.createElement("span");
            separator.className = "odometer-separator";
            separator.textContent = character;
            liveDebtElement.appendChild(separator);
            continue;
        }

        const digitCell = document.createElement("span");
        digitCell.className = "odometer-digit";

        const wheel = document.createElement("span");
        wheel.className = "odometer-wheel";

        // Three copies keep the same wheel design used in V0.6.
        for (let repeat = 0; repeat < 3; repeat++) {
            for (let digit = 0; digit < 10; digit++) {
                const number = document.createElement("span");
                number.textContent = digit;
                wheel.appendChild(number);
            }
        }

        digitCell.appendChild(wheel);
        liveDebtElement.appendChild(digitCell);
        odometerWheels.push(wheel);
    }
}

function updateMechanicalOdometer(value, instant = false) {
    const numberOfDigits = String(Math.floor(value)).length;

    if (odometerWheels.length !== numberOfDigits) {
        buildMechanicalOdometer(value);
        instant = true;
    }

    odometerWheels.forEach((wheel, index) => {
        const placeFromRight = odometerWheels.length - 1 - index;
        const placeValue = 10 ** placeFromRight;
        const digit = Math.floor(value / placeValue) % 10;
        const duration = Math.max(
            0.08,
            0.32 - placeFromRight * 0.025
        );

        wheel.style.transition = instant
            ? "none"
            : `transform ${duration}s linear`;

        wheel.style.transform = `translateY(-${10 + digit}em)`;
    });
}

function animateMechanicalOdometer() {
    if (reducedMotion.matches) {
        liveDebtElement.textContent = formatPeso(estimatedDebtNow());
    } else {
        updateMechanicalOdometer(estimatedDebtNow());
    }

    requestAnimationFrame(animateMechanicalOdometer);
}

function startCounter() {
    const value = estimatedDebtNow();

    if (reducedMotion.matches) {
        liveDebtElement.textContent = formatPeso(value);
    } else {
        buildMechanicalOdometer(value);
        updateMechanicalOdometer(value, true);
    }

    if (!counterRunning) {
        counterRunning = true;
        requestAnimationFrame(animateMechanicalOdometer);
    }
}

// =========================================
// Chart.js charts: initially empty
// =========================================

const debtChart = new Chart(
    document.getElementById("debt-chart"),
    {
        type: "line",

        data: {
            labels: [],
            datasets: [{
                label: "National Government Debt",
                data: [],
                borderColor: "#FF4500",
                backgroundColor: "rgba(255, 69, 0, 0.15)",
                borderWidth: 3,
                tension: 0.25
            }]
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
                        label: context => formatPeso(context.raw)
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
                        callback: value =>
                            `₱${(value / 1_000_000_000_000).toFixed(1)}T`
                    },
                    grid: {
                        color: "rgba(143, 164, 191, 0.10)"
                    }
                }
            }
        }
    }
);

const compositionChart = new Chart(
    document.getElementById("composition-chart"),
    {
        type: "doughnut",

        data: {
            labels: [
                "Domestic Debt",
                "External Debt"
            ],
            datasets: [{
                data: [0, 0],
                backgroundColor: [
                    "#FF4500",
                    "#808080"
                ],
                borderColor: "#121212",
                borderWidth: 2,
                hoverOffset: 6
            }]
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
                        label: context =>
                            `${context.label}: ${formatPeso(context.raw)}`
                    }
                }
            }
        }
    }
);

// =========================================
// V0.6 motion effects
// =========================================

// Cursor-reactive background glow
document.addEventListener("mousemove", event => {
    document.documentElement.style.setProperty(
        "--mouse-x",
        `${event.clientX / window.innerWidth * 100}%`
    );

    document.documentElement.style.setProperty(
        "--mouse-y",
        `${event.clientY / window.innerHeight * 100}%`
    );
});

// Scroll reveal and fade-out
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            entry.target.classList.toggle(
                "visible",
                entry.isIntersecting
            );
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

// Hero cursor parallax
const hero = document.querySelector(".hero");

if (hero && !reducedMotion.matches) {
    hero.addEventListener("mousemove", event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        hero.style.setProperty(
            "--hero-x",
            `${50 + (x - 0.5) * 16}%`
        );

        hero.style.setProperty(
            "--hero-y",
            `${50 + (y - 0.5) * 16}%`
        );
    });

    hero.addEventListener("mouseleave", () => {
        hero.style.setProperty("--hero-x", "50%");
        hero.style.setProperty("--hero-y", "50%");
    });
}

// =========================================
// V0.7: Load validated official Treasury JSON
// =========================================

function updateMethodology(first, latest) {
    const firstDate = formatReportDate(first.date);
    const latestDate = formatReportDate(latest.date);

    const disclaimer = document.querySelector(".hero-disclaimer");

    if (disclaimer) {
        disclaimer.textContent =
            `Estimated using the average change from ${firstDate} to ` +
            `${latestDate}. Not an official real-time Treasury balance.`;
    }

    const paragraphs = [
        ...document.querySelectorAll(".methodology-card p")
    ];

    const baselineParagraph = paragraphs.find(p =>
        p.textContent.includes(
            "official National Government debt baseline"
        )
    );

    if (baselineParagraph) {
        baselineParagraph.textContent =
            `The official National Government debt baseline is ` +
            `${formatPeso(nationalDebt)} as of ${latestDate}, ` +
            `based on Bureau of the Treasury data.`;
    }

    const trendParagraph = paragraphs.find(p =>
        p.textContent.includes(
            "live debt counter is an estimate"
        )
    );

    if (trendParagraph) {
        trendParagraph.textContent =
            `The live debt counter is an estimate based on the average ` +
            `change from ${firstDate} to ${latestDate}: ` +
            `${signedRate(estimatedIncreasePerSecond)}. Actual debt may ` +
            `increase or decrease between reporting dates.`;
    }
}

async function loadDebtChartsFromJSON() {
    try {
        const response = await fetch(
            "./data/processed/ph_debt_history.json",
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            throw new Error(
                `Treasury data unavailable: HTTP ${response.status}`
            );
        }

        const json = await response.json();

        if (
            !Array.isArray(json.records) ||
            json.records.length < 2
        ) {
            throw new Error(
                "At least two monthly records are required."
            );
        }

        const records = [...json.records].sort(
            (a, b) => a.month.localeCompare(b.month)
        );

        // Validate monthly records
        let previousTime = -Infinity;

        for (const record of records) {
            if (
                typeof record.month !== "string" ||
                !/^\d{4}-(0[1-9]|1[0-2])$/.test(record.month) ||
                typeof record.date !== "string" ||
                !record.date.startsWith(`${record.month}-`) ||
                ![
                    record.total_debt_php,
                    record.domestic_debt_php,
                    record.external_debt_php
                ].every(value =>
                    Number.isSafeInteger(value) && value >= 0
                )
            ) {
                throw new Error(
                    `Invalid record: ${record.month}`
                );
            }

            const timestamp = reportTimestamp(record.date);

            if (timestamp <= previousTime) {
                throw new Error(
                    `Duplicate or out-of-order month: ${record.month}`
                );
            }

            previousTime = timestamp;

            if (
                record.domestic_debt_php +
                record.external_debt_php !==
                record.total_debt_php
            ) {
                throw new Error(
                    `Debt total mismatch: ${record.month}`
                );
            }
        }

        const first = records[0];
        const latest = records[records.length - 1];

        const elapsedSeconds =
            (
                reportTimestamp(latest.date) -
                reportTimestamp(first.date)
            ) / 1000;

        const rate =
            (
                latest.total_debt_php -
                first.total_debt_php
            ) / elapsedSeconds;

        if (!Number.isFinite(rate)) {
            throw new Error(
                "Could not calculate estimated growth rate."
            );
        }

        // Set official debt and estimated growth
        nationalDebt = latest.total_debt_php;
        debtReferenceDate = new Date(
            reportTimestamp(latest.date)
        );
        estimatedIncreasePerSecond = rate;

        // Update dashboard headline numbers
        document.getElementById("national-debt").textContent =
            formatPeso(nationalDebt);

        document.getElementById("debt-per-citizen").textContent =
            formatPeso(nationalDebt / population);

        document.getElementById("increase-per-second").textContent =
            signedRate(rate);

        // Update official baseline date
        const officialDate = document.querySelector(
            ".official-meta span:first-child"
        );

        if (officialDate) {
            officialDate.textContent =
                `As of ${formatReportDate(latest.date)}`;
        }

        // Update historical chart
        debtChart.data.labels = records.map(record => {
            const [year, month] = record.month.split("-");

            const shortMonths = [
                "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug",
                "Sep", "Oct", "Nov", "Dec"
            ];

            return `${shortMonths[Number(month) - 1]} ${year}`;
        });

        debtChart.data.datasets[0].data =
            records.map(record => record.total_debt_php);

        debtChart.update();

        // Update domestic/external debt chart
        compositionChart.data.datasets[0].data = [
            latest.domestic_debt_php,
            latest.external_debt_php
        ];

        compositionChart.update();

        // Update reporting-period titles
        const firstYear = first.month.slice(0, 4);
        const lastYear = latest.month.slice(0, 4);

        const trendTitle = firstYear === lastYear
            ? `${formatMonth(first.month)}–${formatMonth(latest.month)} ${lastYear}`
            : `${formatMonth(first.month)} ${firstYear}–` +
              `${formatMonth(latest.month)} ${lastYear}`;

        document.getElementById("debt-trend-title").textContent =
            trendTitle;

        document.getElementById("composition-title").textContent =
            `Domestic vs External Debt — ${formatMonth(latest.month)} ${lastYear}`;

        // Update methodology and start live counter
        updateMethodology(first, latest);
        startCounter();

        console.log(
            `PH Debt Clock: validated ${records.length} months; ` +
            `latest ${latest.date}; trend ${signedRate(rate)}`
        );

    } catch (error) {
        console.error(
            "PH Debt Clock data loading error:",
            error
        );

        document.getElementById("national-debt").textContent =
            "Data unavailable";

        liveDebtElement.textContent =
            "Data unavailable";

        document.getElementById("debt-per-citizen").textContent =
            "—";

        document.getElementById("increase-per-second").textContent =
            "—";
    }
}


// =========================================
// V0.8 - Interactive Historical Debt Chart
// =========================================

let fullDebtRecords = [];


// Display the selected historical period
function displayHistoricalPeriod(months) {

    const selectedRecords = months === "all"
        ? fullDebtRecords
        : fullDebtRecords.slice(-Number(months));


    // Update chart labels
    debtChart.data.labels = selectedRecords.map(record => {

        const year = record.month.slice(0, 4);

        const month = formatMonth(record.month).slice(0, 3);

        return `${month} ${year}`;
    });


    // Update debt values
    debtChart.data.datasets[0].data =
        selectedRecords.map(record => record.total_debt_php);


    // Update the chart title
    const first = selectedRecords[0];

    const last = selectedRecords[selectedRecords.length - 1];

    document.getElementById("debt-trend-title").textContent =
        `${formatMonth(first.month)} ${first.month.slice(0, 4)}` +
        ` – ${formatMonth(last.month)} ${last.month.slice(0, 4)}`;


    // Update active button
    document.querySelectorAll(".period-button").forEach(button => {

        const isActive = button.dataset.months === months;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));
    });

    // Adjust chart appearance based on the selected period

    debtChart.data.datasets[0].pointRadius =
        selectedRecords.length > 60 ? 0 : 3;

    debtChart.data.datasets[0].pointHoverRadius = 5;

    debtChart.data.datasets[0].pointHitRadius = 12;

    debtChart.data.datasets[0].borderWidth = 2;

    debtChart.data.datasets[0].tension = 0;


    // Keep horizontal date labels readable

    debtChart.options.scales.x.ticks.autoSkip = true;

    debtChart.options.scales.x.ticks.maxTicksLimit = 10;

    debtChart.options.scales.x.ticks.maxRotation = 0;

    debtChart.options.scales.x.ticks.minRotation = 0;

    debtChart.update();
}


// Load the complete historical dataset
async function loadFullDebtHistory() {

    const buttons =
        document.querySelectorAll(".period-button");

    try {

        const response = await fetch(
            "./data/processed/ph_debt_history_full.json",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error(
                `Historical data unavailable: ${response.status}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data.records) ||
            data.records.length === 0) {

            throw new Error("No historical debt records found.");
        }


        const records = [...data.records].sort(
            (a, b) => a.month.localeCompare(b.month)
        );

        const exceptions =
            data.metadata?.rounding_exceptions || [];


        // Validate official historical figures
        for (const record of records) {

            const values = [
                record.domestic_debt_php,
                record.external_debt_php,
                record.total_debt_php
            ];

            if (!values.every(value =>
                Number.isSafeInteger(value) && value >= 0
            )) {
                throw new Error(
                    `Invalid debt record: ${record.month}`
                );
            }

            const difference =
                record.domestic_debt_php +
                record.external_debt_php -
                record.total_debt_php;

            const documentedException = exceptions.some(item =>
                item.month === record.month &&
                item.difference_php === difference
            );

            if (difference !== 0 &&
                !(documentedException &&
                  Math.abs(difference) <= 1000000)) {

                throw new Error(
                    `Debt reconciliation error: ${record.month}`
                );
            }
        }


        // Confirm both datasets have the same latest baseline
        const latest = records[records.length - 1];

        if (!debtReferenceDate ||
            latest.total_debt_php !== nationalDebt ||
            reportTimestamp(latest.date) !== debtReferenceDate.getTime()) {

            throw new Error("Recent and historical datasets do not match.");
        }


        fullDebtRecords = records;


        // Activate the period buttons
        buttons.forEach(button => {

            button.disabled = false;

            button.onclick = function() {

                displayHistoricalPeriod(
                    button.dataset.months
                );
            };
        });


        // Default view: five years
        displayHistoricalPeriod("60");


        console.log(
            `PH Debt Clock: loaded ${fullDebtRecords.length} historical months`
        );

    } catch (error) {

        console.error("Historical data loading error:", error);

        // Keep the existing recent-period chart
        buttons.forEach(button => {
            button.disabled = true;
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });
    }
}


// Initialize the recent dataset first,
// then load the complete historical dataset.

loadDebtChartsFromJSON().then(loadFullDebtHistory);
