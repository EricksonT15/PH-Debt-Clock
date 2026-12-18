
// PH Debt Clock — V0.9.5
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
const officialReportElement = document.getElementById("hero-official-report");
const projectionAgeElement = document.getElementById("hero-projection-age");
const odometerWheels = [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let counterRunning = false;
let counterPaused = false;

function secondsSinceReport() {
    return Math.max(0, (Date.now() - debtReferenceDate.getTime()) / 1000);
}

function estimatedDebtNow(seconds) {
    return Math.max(0, nationalDebt + seconds * estimatedIncreasePerSecond);
}

function updateProjectionAge(seconds) {
    const days = Math.floor(seconds / 86400);
    const dayLabel = days === 1 ? "day" : "days";
    const projectionAge = `Projected ${formatNumber(days)} ${dayLabel} past the official report`;

    if (projectionAgeElement.textContent !== projectionAge) {
        projectionAgeElement.textContent = projectionAge;
    }
    projectionAgeElement.hidden = false;
}

function buildMechanicalOdometer(value) {
    liveDebtElement.replaceChildren();
    odometerWheels.length = 0;

    const currency = document.createElement("span");
    currency.className = "odometer-currency";
    currency.setAttribute("aria-hidden", "true");
    currency.textContent = "₱";
    liveDebtElement.appendChild(currency);

    const formatted = Math.floor(value).toLocaleString("en-PH");

    for (const character of formatted) {
        if (!/\d/.test(character)) {
            const separator = document.createElement("span");
            separator.className = "odometer-separator";
            separator.setAttribute("aria-hidden", "true");
            separator.textContent = character;
            liveDebtElement.appendChild(separator);
            continue;
        }

        const digitCell = document.createElement("span");
        digitCell.className = "odometer-digit";
        digitCell.setAttribute("aria-hidden", "true");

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


// V0.9.5 — Accessible debt counter label

function updateAccessibleDebtLabel(value) {

    const displayedValue = reducedMotion.matches
        ? value
        : Math.floor(value);

    liveDebtElement.setAttribute(
        "aria-label",
        `Estimated live National Government debt: ${formatPeso(displayedValue)}`
    );
}


// V1.0.1 — Estimated live debt per citizen

function updateLiveDebtPerCitizen(value) {

    const debtPerCitizen = value / population;

    document.getElementById("live-debt-per-citizen").textContent =
        debtPerCitizen.toLocaleString("en-PH", {
            style: "currency",
            currency: "PHP",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

}


function animateMechanicalOdometer() {

    // Skip visual updates when the browser tab is hidden
    if (document.hidden || counterPaused) return;

    const seconds = secondsSinceReport();
    const value = estimatedDebtNow(seconds);
    updateProjectionAge(seconds);

    updateAccessibleDebtLabel(value);

    updateLiveDebtPerCitizen(value);

    if (reducedMotion.matches) {
        liveDebtElement.textContent = formatPeso(value);
        odometerWheels.length = 0;
    } else {
        updateMechanicalOdometer(value);
    }
}

function startCounter() {
    document.getElementById("counter-toggle").disabled = false;
    const seconds = secondsSinceReport();
    const value = estimatedDebtNow(seconds);
    updateProjectionAge(seconds);

    updateAccessibleDebtLabel(value);

    updateLiveDebtPerCitizen(value);

    if (reducedMotion.matches) {
        liveDebtElement.textContent = formatPeso(value);
    } else {
        buildMechanicalOdometer(value);
        updateMechanicalOdometer(value, true);
    }

    if (!counterRunning) {
        counterRunning = true;
        setInterval(animateMechanicalOdometer, 1000);
    }
}

// =========================================
// Chart.js charts: initially empty
// =========================================

// V0.9.4 — Chart typography
Chart.defaults.font.family = "Geist, Arial, sans-serif";
Chart.defaults.font.size = 12;

// V0.9.4 — Latest debt indicator

// V0.9.4 — Presidential administration reference data

const administrations = [
    { name: "Ramos", start: "1992-06-30" },
    { name: "Estrada", start: "1998-06-30" },
    { name: "Arroyo", start: "2001-01-20" },
    { name: "Aquino III", start: "2010-06-30" },
    { name: "Duterte", start: "2016-06-30" },
    { name: "Marcos Jr.", start: "2022-06-30" }
];

// Identify administration at the first observation

function updateAdministrationContext(firstRecord) {

    let currentAdministration = "Unknown";

    for (const admin of administrations) {

        if (admin.start <= firstRecord.date) {
            currentAdministration = admin.name;
        }

    }

    document.getElementById("administration-context").textContent =
        `Administration at first observation: ${currentAdministration}`;
}


// V0.9.4 — Presidential administration markers

const administrationMarkers = {
    id: "administrationMarkers",

    beforeDatasetsDraw(chart) {

        const toggle =
            document.getElementById("show-administrations");

        if (toggle && !toggle.checked) return;

        const { ctx, chartArea } = chart;
        const labels = chart.data.labels;

        if (!labels || labels.length === 0) return;

        ctx.save();

        ctx.strokeStyle = "rgba(128, 128, 128, 0.65)";
        ctx.lineWidth = 1;
        ctx.font = "500 11px Geist, sans-serif";
        ctx.fillStyle = "#A3A3A3";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        let markerCount = 0;

        administrations.forEach(admin => {

            const month = admin.start.slice(0, 7);
            const year = admin.start.slice(0, 4);

            const chartLabel =
                `${formatMonth(month).slice(0, 3)} ${year}`;

            const index = labels.indexOf(chartLabel);

            if (index === -1) return;

            const x = chart.scales.x.getPixelForValue(index);

            // Draw vertical dashed line

            ctx.setLineDash([4, 5]);

            ctx.beginPath();
            ctx.moveTo(x, chartArea.top);
            ctx.lineTo(x, chartArea.bottom);
            ctx.stroke();

            ctx.setLineDash([]);

            // Position administration name above the chart

            const textWidth = ctx.measureText(admin.name).width;

            const labelX = Math.max(
                chartArea.left + textWidth / 2,
                Math.min(
                    x,
                    chartArea.right - textWidth / 2
                )
            );

            const rows = chart.width < 450 ? 3 : 1;

            const labelY =
                chartArea.top - 15 -
                (markerCount % rows) * 13;

            ctx.fillText(admin.name, labelX, labelY);

            markerCount++;
        });

        ctx.restore();
    }
};


const latestDebtMarker = {
    id: "latestDebtMarker",

    afterDatasetsDraw(chart) {

        if (!debtReferenceDate) return;
        if (!chart.isDatasetVisible(0)) return;

        const { ctx, chartArea } = chart;
        const points = chart.getDatasetMeta(0).data;
        const point = points[points.length - 1];

        if (!point || point.skip) return;

        const x = point.x;
        const y = point.y;

        ctx.save();

        // Outer orange glow
        const glow = ctx.createRadialGradient(
            x, y, 0,
            x, y, 22
        );

        glow.addColorStop(0, "rgba(255, 69, 0, 0.85)");
        glow.addColorStop(0.4, "rgba(255, 69, 0, 0.35)");
        glow.addColorStop(1, "rgba(255, 69, 0, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        // Bright center of the orb
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#FF4500";
        ctx.fill();

        ctx.strokeStyle = "#FFB38A";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Latest official reporting date
        const dateLabel = new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "Asia/Manila"
        }).format(debtReferenceDate);

        // Latest official debt amount
        const amountLabel =
            `₱${(nationalDebt / 1_000_000_000_000).toFixed(2)}T`;

        // Position the label above the plotting area

        const labelWidth = 132;
        const labelHeight = 46;


        const labelX = Math.max(
            4,
            Math.min(
                x - labelWidth / 2,
                chart.width - labelWidth - 4
            )
        );

        const labelY = 8;

        // Label background
        ctx.fillStyle = "#1C1C1C";
        ctx.strokeStyle = "#FF4500";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.roundRect(
            labelX,
            labelY,
            labelWidth,
            labelHeight,
            6
        );

        ctx.fill();
        ctx.stroke();


        // Connector line from label to latest point

        const labelAnchorX = labelX + labelWidth / 2;
        const labelAnchorY = labelY + labelHeight;
        const pointAnchorY = y - 10;

        ctx.beginPath();
        ctx.moveTo(labelAnchorX, labelAnchorY);
        ctx.lineTo(x, pointAnchorY);

        ctx.strokeStyle = "rgba(255, 69, 0, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Small anchor dot at the chart point end
        ctx.beginPath();
        ctx.arc(x, pointAnchorY, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#FFB38A";
        ctx.fill();

        // Reporting month
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "500 12px Geist, sans-serif";
        ctx.fillStyle = "#E5E5E5";

        ctx.fillText(
            dateLabel,
            labelX + labelWidth / 2,
            labelY + 13
        );

        // Official debt figure
        ctx.font = "700 17px Geist Mono, monospace";
        ctx.fillStyle = "#F5F5F5";

        ctx.fillText(
            amountLabel,
            labelX + labelWidth / 2,
            labelY + 32
        );

        ctx.restore();
    }
};


const debtChart = new Chart(
    document.getElementById("debt-chart"),
    {
        type: "line",

        plugins: [
            administrationMarkers,
            latestDebtMarker
        ],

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

            animation: reducedMotion.matches
                ? false
                : { duration: 1000 },

            layout: {
                padding: {
                    right: 20,
                    top: 92,
                    bottom: 46
                }
            },

            plugins: {
                legend: {
                    display: false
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
                        color: "#A3A3A3"
                    },
                    grid: {
                        color: "#292929"
                    }
                },

                y: {
                    ticks: {
                        color: "#A3A3A3",
                        maxTicksLimit: 6,
                        callback: value =>
                            `₱${(value / 1_000_000_000_000).toFixed(1)}T`
                    },
                    grid: {
                        color: "#292929"
                    }
                }
            }
        }
    }
);


// V0.9.4 — Doughnut chart center text

const compositionCenterText = {
    id: "compositionCenterText",

    afterDatasetsDraw(chart) {

        if (!debtReferenceDate) return;

        const { ctx } = chart;
        const arc = chart.getDatasetMeta(0).data[0];

        if (!arc || !arc.innerRadius) return;

        const centerX = arc.x;
        const centerY = arc.y;

        const fontSize = Math.min(
            28,
            arc.innerRadius * 0.32
        );

        const totalText =
            `₱${(nationalDebt / 1_000_000_000_000).toFixed(2)}T`;

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = `700 ${fontSize}px Geist Mono, monospace`;
        ctx.fillStyle = "#F5F5F5";

        ctx.fillText(
            totalText,
            centerX,
            centerY - fontSize * 0.3
        );

        ctx.font = `500 ${fontSize * 0.4}px Geist, sans-serif`;
        ctx.fillStyle = "#A3A3A3";

        ctx.fillText(
            "TOTAL DEBT",
            centerX,
            centerY + fontSize * 0.65
        );

        ctx.restore();
    }
};


const compositionChart = new Chart(
    document.getElementById("composition-chart"),
    {
        type: "doughnut",

        plugins: [compositionCenterText],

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

            animation: reducedMotion.matches
                ? false
                : { duration: 1000 },

            plugins: {
                legend: {
                    onClick: () => {},
                    labels: {
                        color: "#E5E5E5"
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

// V0.9.5 — Optimized cursor-reactive background glow

let mouseX = 50;
let mouseY = 50;
let glowFramePending = false;

document.addEventListener("mousemove", event => {

    if (reducedMotion.matches) return;

    mouseX = event.clientX / window.innerWidth * 100;
    mouseY = event.clientY / window.innerHeight * 100;

    if (glowFramePending) return;

    glowFramePending = true;

    requestAnimationFrame(() => {

        document.documentElement.style.setProperty(
            "--mouse-x",
            `${mouseX}%`
        );

        document.documentElement.style.setProperty(
            "--mouse-y",
            `${mouseY}%`
        );

        glowFramePending = false;

    });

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
            `${latestDate}. Not an official real-time Treasury balance. ` +
            `Per-citizen estimate uses the PSA July 1, 2024 population ` +
            `of ${formatNumber(population)} and is not a personal liability.`;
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

        updateAdministrationContext(first);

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

        officialReportElement.textContent =
            `Latest official debt was ${formatPeso(nationalDebt)} as of ${formatReportDate(latest.date)}.`;

        // Update official baseline date
        const officialDate = document.querySelector(
            ".official-meta span:first-child"
        );

        if (officialDate) {
            officialDate.textContent =
                `As of ${formatReportDate(latest.date)}`;
        }

        // Accessible description for the recent-period chart

        document.getElementById("debt-chart").setAttribute(
            "aria-label",
            `National Government debt from ` +
            `${formatReportDate(first.date)} to ` +
            `${formatReportDate(latest.date)}. ` +
            `Starting debt ${formatPeso(first.total_debt_php)}. ` +
            `Ending debt ${formatPeso(latest.total_debt_php)}.`
        );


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


        // V0.9.4 — Debt composition summary

        const domesticPercent = nationalDebt > 0
            ? (latest.domestic_debt_php / nationalDebt) * 100
            : 0;

        const externalPercent = nationalDebt > 0
            ? (latest.external_debt_php / nationalDebt) * 100
            : 0;

        document.getElementById("domestic-debt-amount").textContent =
            `₱${(latest.domestic_debt_php / 1_000_000_000_000).toFixed(3)}T`;

        document.getElementById("external-debt-amount").textContent =
            `₱${(latest.external_debt_php / 1_000_000_000_000).toFixed(3)}T`;

        document.getElementById("domestic-debt-percent").textContent =
            `${domesticPercent.toFixed(2)}%`;

        document.getElementById("external-debt-percent").textContent =
            `${externalPercent.toFixed(2)}%`;

        // Accessible debt composition description

        document.getElementById("composition-chart").setAttribute(
            "aria-label",
            `National Government debt composition: ` +
            `Domestic debt ${domesticPercent.toFixed(2)}%, ` +
            `External debt ${externalPercent.toFixed(2)}%. ` +
            `Total debt ${formatPeso(nationalDebt)}.`
        );

        document.getElementById("domestic-debt-bar").style.width =
            `${domesticPercent}%`;

        document.getElementById("external-debt-bar").style.width =
            `${externalPercent}%`;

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

        return true;

    } catch (error) {
        console.error(
            "PH Debt Clock data loading error:",
            error
        );

        document.getElementById("national-debt").textContent =
            "Data unavailable";

        officialReportElement.textContent = "Latest official debt report unavailable";
        projectionAgeElement.hidden = true;

        liveDebtElement.textContent =
            "Data unavailable";

        liveDebtElement.setAttribute(
            "aria-label",
            "Estimated live National Government debt: Data unavailable"
        );

        document.getElementById("debt-per-citizen").textContent =
            "—";

        document.getElementById("live-debt-per-citizen").textContent =
            "—";

        document.getElementById("increase-per-second").textContent =
            "—";

        // V0.9.5 — Primary dataset failure state

        document.querySelector(".hero-status").textContent =
            "Data unavailable";

        document.querySelector(".hero-disclaimer").textContent =
            "Official debt data is currently unavailable. " +
            "The live estimate has been suspended. " +
            "Please refresh the page later.";

        document.querySelector(".official-meta span:first-child")
            .textContent = "Reporting date unavailable";

        document.getElementById("debt-trend-title").textContent =
            "Historical data unavailable";

        document.getElementById("composition-title").textContent =
            "Debt composition unavailable";

        document.getElementById("domestic-debt-amount").textContent =
            "Unavailable";

        document.getElementById("external-debt-amount").textContent =
            "Unavailable";

        document.getElementById("administration-context").hidden = true;

        document.getElementById("show-administrations").disabled = true;

        document.querySelectorAll(".period-button").forEach(button => {
            button.disabled = true;
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

        const statusMessage =
            document.getElementById("historical-data-status");

        statusMessage.textContent =
            "Official debt data is currently unavailable.";

        statusMessage.hidden = false;

        document.getElementById("debt-chart").setAttribute(
            "aria-label",
            "Historical debt data unavailable"
        );

        document.getElementById("composition-chart").setAttribute(
            "aria-label",
            "Debt composition data unavailable"
        );

        return false;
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

    updateAdministrationContext(first);

    // Accessible historical chart description

    document.getElementById("debt-chart").setAttribute(
        "aria-label",
        `National Government debt from ` +
        `${formatReportDate(first.date)} to ` +
        `${formatReportDate(last.date)}. ` +
        `Starting debt ${formatPeso(first.total_debt_php)}. ` +
        `Ending debt ${formatPeso(last.total_debt_php)}.`
    );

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

        const statusMessage =
            document.getElementById("historical-data-status");

        statusMessage.textContent = debtReferenceDate
            ? "Full historical data is currently unavailable. Showing recent official debt records instead."
            : "Historical debt data is currently unavailable.";

        statusMessage.hidden = false;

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

loadDebtChartsFromJSON().then(success => {

    if (success) {
        loadFullDebtHistory();
    }

});


// Administration visibility control

document.getElementById("show-administrations")
    .addEventListener("change", () => {

        document.getElementById("administration-context").hidden =
            !document.getElementById("show-administrations").checked;

        debtChart.draw();
    });


// V0.9.5 — Refresh counter when browser tab becomes visible

document.addEventListener("visibilitychange", () => {

    if (!document.hidden && counterRunning) {
        animateMechanicalOdometer();
    }

});


// V0.9.5 — Chart reduced-motion accessibility

reducedMotion.addEventListener("change", () => {

    debtChart.options.animation = reducedMotion.matches
        ? false
        : { duration: 1000 };

    compositionChart.options.animation = reducedMotion.matches
        ? false
        : { duration: 1000 };

    debtChart.update("none");
    compositionChart.update("none");

});


// V0.9.5 — Live debt counter pause control

const counterToggle =
    document.getElementById("counter-toggle");

counterToggle.addEventListener("click", () => {

    if (!counterRunning) return;

    counterPaused = !counterPaused;

    counterToggle.textContent = counterPaused
        ? "Resume counter"
        : "Pause counter";

    document.querySelector(".hero-status").textContent =
        counterPaused
            ? "Display paused"
            : "Estimated Live";

    document.querySelector(".hero").classList.toggle(
        "counter-paused",
        counterPaused
    );

    if (!counterPaused) {
        animateMechanicalOdometer();
    }

});