# PH Debt Clock

Philippine National Government debt dashboard and
economic analytics platform.

**Version: 1.0.2**

**Status: Publicly deployed — production validated**

**Live website:** [PH Debt Clock](https://ericksont15.github.io/PH-Debt-Clock/)

![PH Debt Clock](assets/brand/og-image.png)

An independent, data-driven project designed to improve
public understanding of Philippine government debt
using official government datasets, interactive
visualizations, and transparent statistical methodology.

Future development will include economic analytics
and machine learning forecasting.

## Current Features

- Estimated live National Government debt counter
- Estimated live debt per citizen counter
- Synchronized national and per-citizen debt estimates
- Official Bureau of the Treasury debt baseline
- Population and debt-per-citizen statistics
- Interactive historical debt analysis
- 1-year, 5-year, 10-year, and all-history views
- Domestic and external debt composition
- Presidential administration transition markers
- Administration visibility control
- Mechanical odometer and Solar Horizon animations
- Responsive Eclipse Orange Bento Grid interface
- Live counter pause and resume control
- Keyboard navigation and accessible chart descriptions
- Reduced-motion accessibility support
- Graceful degradation during dataset failures
- Self-hosted JavaScript and font dependencies
- Official Fiscal Clock brand identity
- Custom website favicon and brand assets
- Open Graph and social sharing metadata
- Direct links to official government data sources
- Independent project disclaimer
- Restrictive Content Security Policy
- Self-hosted assets for improved reliability
- Cloudflare Web Analytics for website traffic monitoring
- Cookie-free analytics and privacy disclosure
- Critical font preloading
- Improved mobile layout stability

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Responsive design and animations |
| Vanilla JavaScript | Application logic |
| Chart.js 4.6.2 | Interactive data visualization |
| Python | Data extraction and processing |
| openpyxl | Excel workbook processing |
| JSON and CSV | Processed economic datasets |
| Geist and Geist Mono | Typography |
| Git and GitHub | Version control |

## Performance and Accessibility

Google Lighthouse benchmarks recorded on
November 29, 2026, using localhost.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 94 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Mobile performance optimization results:

| Metric | Before | After |
|---|---:|---:|
| First Contentful Paint | 3.0 s | 1.8 s |
| Largest Contentful Paint | 3.0 s | 2.8 s |
| Speed Index | 3.0 s | 1.8 s |
| Total Blocking Time | 40 ms | 60 ms |
| Cumulative Layout Shift | 0.022 | 0.022 |

These are laboratory benchmarks and may differ
from production performance.

Automated accessibility scores do not establish
full WCAG compliance.

### V1.0.2 Production Benchmarks

Google Lighthouse results recorded on
December 3, 2026, using GitHub Pages.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 96 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Mobile performance recovered from 87 to 96
following font preloading and layout optimization.

Cloudflare Web Analytics remains operational.

Local and production regression testing:
38/38 reported tests passed.

### V1.0.1 Production Benchmarks

Google Lighthouse results recorded on
December 3, 2026, using GitHub Pages.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

All four Lighthouse categories achieved perfect
scores on both desktop and mobile.

The live per-citizen counter was introduced without
an observed performance regression in these audits.

Functional, reliability, and production testing:
28/28 passed.


### V1.0 Production Benchmarks

Google Lighthouse results recorded on
November 30, 2026, using GitHub Pages.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Audits were performed with browser extensions
disabled to minimize external interference.

### V0.9.5 Local Benchmarks


## Running PH Debt Clock Locally

### Requirements

- Python 3.14 or compatible Python 3 version
- Modern web browser
- Local project repository

An internet connection is not required to run
the dashboard once all project files are available.

Internet access may be required to install Python
packages or download updated government datasets.

### 1. Set up the Python environment

Open a terminal in the project root directory.

Create a virtual environment:

```powershell
python -m venv .venv
```

Install the data-processing dependencies:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Activating the virtual environment is optional.

### 2. Start the website

From the project root, run:

```powershell
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1
```

Open the website at:

http://localhost:8000

Leave the terminal running while using the website.

To stop the server, press Ctrl + C.

### 3. Rebuild the datasets

Download the latest National Government Outstanding
Debt Excel workbook from the Bureau of the Treasury
and save it in `data/raw/`.

Preserve previous source workbooks for reproducibility.

Generate the recent-period dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_debt_history.py data/raw/NG-Debt-web_Sept2026.xlsx
```

Generate the complete historical dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_historical_debt.py data/raw/NG-Debt-web_Sept2026.xlsx
```

The scripts accept the Treasury workbook filename
as a command-line argument.

Processed CSV and JSON files are written to
`data/processed/`.

For subsequent supported data releases, replace
the workbook filename in both commands.

## Dataset Coverage

| Dataset | Coverage |
|---|---|
| Recent dataset | April–September 2026 |
| Recent observations | 6 |
| Historical dataset | January 1993–September 2026 |
| Historical observations | 405 |
| Latest reporting date | September 30, 2026 |

### Official Debt Baseline

| Indicator | Value |
|---|---:|
| National Government debt | PHP 19,660,294,300,000 |
| Domestic debt | PHP 13,248,308,300,000 |
| External debt | PHP 6,411,986,000,000 |
| Domestic share | 67.39% |
| External share | 32.61% |
| Population reference | 112,729,484 |

## Data Sources

| Source | Purpose |
|---|---|
| [Bureau of the Treasury](https://www.treasury.gov.ph/?page_id=12407) | National Government outstanding debt |
| [Philippine Statistics Authority](https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president) | Official population baseline |
| [The Lawphil Project](https://lawphil.net/administ/tenure.html) | Presidential administration dates |

Population is based on the official July 1, 2024
census count, not a live population estimate.

Government datasets remain attributed to their
original publishers. The project's MIT software
license does not automatically extend to third-party
datasets.

## Methodology

### Estimated Live Debt

The live debt counter is a statistical extrapolation
based on the latest official debt baseline and the
average rate of change in the recent dataset.

Estimated debt growth per second:

```
(Latest debt - First debt) / Elapsed seconds
```

Estimated live debt:

```
Latest official debt + (Growth rate x Elapsed seconds)
```

The displayed estimate is not allowed to fall
below zero.

The live counter is not an official real-time
government debt balance or a machine learning forecast.

### Debt per Citizen

Official debt per citizen:

```
Official National Government debt / Official population
```

Estimated live debt per citizen:

```
Estimated live National Government debt / Official population
```

The estimated per-citizen figure is updated using
the same timer and calculated debt value as the
live National Government debt counter.

The live estimate is displayed with two decimal
places, while the official per-citizen equivalent
is rounded to the nearest peso.

Both calculations use the official PSA population
count of 112,729,484 as of July 1, 2024.

These figures are statistical per-capita equivalents,
not individual personal financial liabilities.

### Historical Data

Published official debt totals are preserved.

Documented component rounding differences are
retained in the historical dataset metadata.

Presidential administration markers identify
reporting months in which presidential transitions
occurred.

These markers provide historical context and do
not establish causal responsibility for debt changes.

## Reliability and Accessibility

The dashboard includes:

- Validation of debt data before calculation
- Recent-period fallback when full historical data
  is unavailable
- Suspension of live estimates when primary data fails
- Reduced-motion support
- Keyboard-accessible controls
- Accessible debt figures and chart descriptions
- Pause and resume functionality
- Background-tab rendering optimization
- Deferred JavaScript loading

## Third-Party Dependencies

The following dependencies are self-hosted:

| Dependency | Version | License |
|---|---|---|
| Chart.js | 4.6.2 | MIT |
| Geist | 1.7.2 | SIL Open Font License |
| Geist Mono | 1.7.2 | SIL Open Font License |

Third-party library files and license notices
are stored in `vendor/`.

- [Chart.js license](vendor/Chart.js-LICENSE.txt)
- [Font license](vendor/fonts/OFL.txt)


## Security and Quality Assurance

V1.0 introduces additional security and deployment
readiness controls:

- Restrictive Content Security Policy (CSP)
- Self-hosted JavaScript, fonts, and brand assets
- Secure external link attributes
- Project-specific Git exclusion rules
- Preliminary repository secret inspection
- Python dependency vulnerability scanning
- Third-party license documentation
- Historical data integrity verification
- GitHub Pages resource-path compatibility

### Dependency Security Audit

| Dependency | Version | License |
|---|---|---|
| Chart.js | 4.6.2 | MIT |
| Geist | 1.7.2 | SIL OFL 1.1 |
| Geist Mono | 1.7.2 | SIL OFL 1.1 |
| openpyxl | 3.1.5 | MIT |
| et-xmlfile | 2.0.0 | MIT |

Python requirements were scanned using pip-audit
2.10.1.

Audit result: No known vulnerabilities found.

Run the dependency audit locally:

    python -m pip_audit -r requirements.txt

The pip-audit package is a development tool and
is not required to run the application.

### Browser Compatibility

| Browser | Environment | Result |
|---|---|---|
| Brave | Production | 13/13 passed |
| Microsoft Edge | Local | 14/14 passed |
| Safari (iPhone 11) | Production | 14/14 passed |
| Firefox | Not tested | Pending |

Additional production verification:

- HTTPS connection verified.
- Facebook social sharing preview verified.
- Content Security Policy compatibility verified.
- Mobile portrait and landscape layouts verified.
- Touch interactions verified.

Security checks are preliminary and do not
constitute a comprehensive security certification.

### Brand Identity

PH Debt Clock uses the Fiscal Clock visual identity,
Eclipse Orange color palette, and Geist typography.

See [Brand Guidelines](docs/BRAND_GUIDELINES.md)
for the official design specifications.

## Website Analytics and Privacy

PH Debt Clock uses Cloudflare Web Analytics
to measure website traffic and performance.

The analytics service does not use cookies
for visitor tracking.

Website functionality remains available when
analytics is blocked by browser privacy controls.

Recorded visits do not necessarily represent
unique individuals or all website visitors.

See the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/).

## Development Roadmap

| Version | Milestone | Status |
|---|---|---|
| V0.8 | Full historical debt dataset | Complete |
| V0.8.2 | September 2026 data refresh | Complete |
| V0.9.1 | Website structure and navigation | Complete |
| V0.9.2 | Eclipse Orange design system | Complete |
| V0.9.3 | Solar Horizon and mechanical debt counter | Complete |
| V0.9.4 | Bento Grid and analytical chart redesign | Complete |
| V0.9.5 | Accessibility and performance optimization | Complete |
| V1.0 | Branding, security, and public deployment | Production validated |
| V1.0.1 | Estimated live debt per citizen | Production validated |
| V1.0.2 | Website analytics and mobile performance optimization | Production validated |
| V1.1 | Data engineering and automation | Next |
| V1.1+ | Economic indicators and fiscal analytics | Planned |
| Future | Exploratory data analysis | Planned |
| Future | Statistical forecasting baseline | Planned |
| Future | Machine learning forecasting | Planned |
| Future | Forecast evaluation and uncertainty analysis | Planned |

## Current Limitations

- Treasury workbooks are downloaded manually.
- The current extractor supports 2026 workbooks.
- Automatic year transitions and cross-year rolling
  estimation windows remain planned improvements.
- Population projections have not been implemented.
- Machine learning forecasting has not been implemented.
- Comprehensive security and Git history scanning
  remain pending.
- Firefox compatibility has not been verified.
- Government dataset redistribution terms require
  further review.
- Lighthouse benchmarks are laboratory measurements.
- Full assistive technology testing remains pending.

## Troubleshooting

**Terminal appears stuck:** This is normal while
the HTTP server is running.

**Port 8000 is occupied:** Stop the existing server
or use another port.

**PowerShell blocks activation:** Use the virtual
environment's Python executable directly.

**Charts do not appear:** Verify the local Chart.js
library, processed JSON files, and browser console.

**Fonts do not appear correctly:** Verify the
WOFF2 files inside `vendor/fonts/`.

**Recent changes do not appear:** Hard refresh
the browser using Ctrl + Shift + R.

## Disclaimer

PH Debt Clock is an independent educational and
economic analytics project.

It is not affiliated with the Philippine government.

Official government publications remain the
authoritative source of national debt information.

Estimated figures are provided for informational
and educational purposes.