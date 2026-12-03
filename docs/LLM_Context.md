# PH Debt Clock — LLM Context

**Checkpoint:** V1.0.2 production validated, December 3, 2026 (Asia/Manila)

**Purpose:** Read this document at the beginning of a new AI-assisted development session. It records verified project state, decisions, constraints and the next tasks. It is not a substitute for inspecting the current repository. Update it after meaningful milestones; do not include credentials, wallet details, private user information or local account paths in this public file.

## 1. Project identity and working approach

PH Debt Clock is an independent Philippine National Government debt dashboard and economic analytics project. It is an educational and AI/ML engineering portfolio project, not a government service. The longer-term goal is reproducible economic data engineering, fiscal analytics, statistical forecasting and evaluated machine learning. V1.0 contains no trained ML model. The live debt counter is statistical extrapolation, not a real-time government balance or an ML forecast.

Working preferences: incremental development, beginner-friendly Python and JavaScript, explain what each change does, avoid unnecessary abstractions and complicated loops when simpler code is suitable. Give small copy/paste edits and test instructions; let the developer perform local tests and commit via GitHub Desktop. Do not claim a test was run unless it was actually run or reported. Inspect local files supplied by the developer or current GitHub sources before prescribing exact replacements. Remote GitHub cannot reveal uncommitted local edits. Aim for manageable work sessions (approximately 3–4 hours per week). Major visual redesigns are no longer a priority; focus on data quality and analytics.

## 2. Verified release and deployment

- Repository: https://github.com/EricksonT15/PH-Debt-Clock
- Production: https://ericksont15.github.io/PH-Debt-Clock/
- Release: https://github.com/EricksonT15/PH-Debt-Clock/releases/tag/v1.0.0
- Tag: `v1.0.0`, published November 30, 2026, 11:34:28 AM PHT (03:34:28 UTC), verified latest stable release; not a draft or prerelease.
- Release tag and remote `main` at checkpoint: `8cb92da9b3fa944b51cd1b001c2b750e616443ec` (documentation-only finalization).
- PR #3 merged November 30, 2026, 10:27:07 AM PHT; merge commit `2ba391f0a9608565efd61cdcf0bd5e2d2d25da80`. Nine commits, 17 changed files; datasets unchanged.
- Release candidate commit `003f7e719604c6b61c478332de5bcd0b2240cdf9`; metadata correction `a4dc53b1bf7f46ca813d1dd309c7c6ed660763f5`.
- Latest verified Pages deployment workflow: https://github.com/EricksonT15/PH-Debt-Clock/actions/runs/46347244594 — success for release commit.
- GitHub Pages: deploy from `main`, `/ (root)`; enforce HTTPS. No backend/database required. Custom domain is optional, not purchased or configured at checkpoint. Do not assume name availability or prices.
- Keep historical release tag fixed. Any subsequent documentation or application change is a new commit, not a retag of V1.0.0.

### V1.0.1 — Estimated Live Debt per Citizen

- Development date: December 3, 2026.
- Feature branch: `feature/live-debt-per-citizen`.
- Feature commit: `7794805`.
- Pull Request #4 successfully merged into main.
- Merge commit: `44c0b9a3361c9fe85199256aa1ff8acfe9e9a6c9`.
- Production deployment completed successfully.
- GitHub Pages workflow: https://github.com/EricksonT15/PH-Debt-Clock/actions/runs/47030627124
- Deployment completed at 11:50:33 AM PHT.
- Official release v1.0.1 published December 3, 2026, at 12:26:17 PM PHT.
- Release commit: `6fee37bd1fcfc91fdbb74aab3f919406ecb1a440`.
- Release: https://github.com/EricksonT15/PH-Debt-Clock/releases/tag/v1.0.1

#### Implementation

- Added estimated live debt per citizen to the hero section.
- Positioned the new metric opposite estimated increase.
- Preserved the approved Eclipse Orange visual identity.
- Displayed the estimated figure with two decimal places.
- Reused the existing national debt calculation and timer.
- Added `updateLiveDebtPerCitizen(value)` in script.js.
- Synchronized pause, resume and background-tab behavior.
- Added responsive mobile styling and data failure handling.
- Expanded the methodology and population disclaimer.
- Preserved the existing official debt per citizen statistic.

Only index.html, style.css and script.js were modified.
Datasets, dependencies, population baseline and security
policy remain unchanged.

#### Validation

- Local functional testing: 12/12 passed.
- Reliability testing: 5/5 passed.
- Production validation: 11/11 passed.
- Combined reported tests: 28/28 passed.
- Desktop visual inspection and mathematical verification passed.
- GitHub code review passed.
- Data failure and recovery tests passed.

Production Lighthouse results, December 3, 2026:

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Device modes are attributed according to the testing sequence.
Lighthouse scores are laboratory measurements.

#### Remaining Maintenance Backlog

- Dedicated 16:9 livestream mode for OBS and YouTube.
- Extended livestream endurance testing.
- Monitor the non-blocking Node.js 20 deprecation warning
  in the automatically generated GitHub Pages workflow.

V1.1 Data Engineering and Automation remains the next
major development phase.

### V1.0.2 — Website Analytics and Performance Optimization

Development date: December 3, 2026.

#### Cloudflare Web Analytics

- Cloudflare account created with two-factor authentication.
- Registered hostname: ericksont15.github.io.
- Manual JavaScript snippet installation.
- Feature branch: `feature/web-analytics`.
- Feature commit: `bbae073`.
- Pull Request #5 merged: `6a8f642`.
- GitHub Pages deployment succeeded.
- Beacon script returned HTTP 200.
- Analytics reporting returned HTTP 204.
- Initial dashboard recorded 2 page views and 2 visits.
- Initial traffic may include developer test visits.
- Privacy disclosure and policy link added.
- Website remains operational when analytics is blocked.

#### Security Policy Changes

The CSP permits the following additional resources:

- script-src: https://static.cloudflareinsights.com/beacon.min.js
- connect-src: https://cloudflareinsights.com

All other existing CSP restrictions remain unchanged.
Cloudflare is an external JavaScript dependency.
Do not expose private API tokens or recovery codes.

Localhost encountered analytics CORS errors.
Production analytics reporting was successful.
Brave Shields may block analytics collection.
Do not bypass visitors' privacy controls.

#### Mobile Performance Investigation

- Initial production mobile performance: 87.
- Initial production mobile CLS: 0.191.
- Six Shields comparison tests all scored 87.
- No observed performance score difference between conditions.
- Analytics blocking was not independently confirmed in every audit.
- Performance profiling identified web font loading as a contributor.
- Expanded initial hero disclaimer.
- Reserved separate lines for mobile supporting metrics.
- Preloaded Geist and Geist Mono fonts.
- Retained font-display: swap.
- Optimized localhost scores: 89, 90, 87, 89.
- Optimized localhost median: 89.
- Best measured localhost CLS: 0.004.

#### Optimization Deployment

- Feature branch: `feature/mobile-layout-stability`.
- Feature commit: `fedf775`.
- Pull Request #6 merged successfully.
- Merge commit: `2bed1dd9dbe745e072a14ff7b2edb60d7404fdcc`.
- Deployment workflow: https://github.com/EricksonT15/PH-Debt-Clock/actions/runs/47052225660
- Deployment completed successfully.
- CSS cache version: 1.0.2.2.
- Footer version: 1.0.2.

#### Final Validation

- Local analytics regression: 10/10.
- Initial production validation: 10/10.
- Mobile optimization regression: 10/10.
- Final production regression: 8/8.
- Total reported validation tests: 38/38.

Production Lighthouse results:

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 96 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Mobile FCP: 1.6 seconds.
Mobile LCP: 2.5 seconds.
Desktop FCP and LCP: 0.5 seconds.

Final production CLS, TBT and Speed Index were not recorded.
Do not substitute localhost measurements.

Production performance was accepted without pursuing
another perfect Lighthouse score.

Existing datasets, Python scripts, debt calculations
and population baseline remain unchanged.

#### Next Actions

- Finalize documentation and publish v1.0.2.
- Conduct initial OBS and YouTube livestream testing.
- Consider dedicated 16:9 livestream mode as V1.0.3.
- Continue V1.1 Data Engineering and Automation.
- Monitor website analytics and production reliability.

## 3. Development environment and workflow

Windows 11, VS Code, PowerShell, GitHub Desktop, Python 3.14.6, Git, Brave; Edge and iPhone Safari available for testing. Repository folder name `PH-Debt-Clock`. Use project-relative paths. Open PowerShell at repository root.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1
```

Local site: http://localhost:8000/ . Server stays running until Ctrl+C. Do not open `index.html` as a file because JSON fetching needs HTTP. Ctrl+Shift+R hard refresh; F12 Developer Tools; Ctrl+Shift+M responsive mode; Ctrl+Shift+V VS Code Markdown preview. Browser extensions can affect Lighthouse and console output; temporarily disable them during benchmarking, do not uninstall wallet extensions. Windows LF/CRLF warnings alone are not application errors.

Before starting: check `git status --short`, `git branch --show-current`, fetch/pull `main` in GitHub Desktop; verify release state remotely if needed. Create a new feature branch for substantial V1.1 work, e.g. `feature/data-engineering` (suggested, not yet created). Review diffs and `git diff --check`, stage only intended files, test, commit, push, open PR, verify merge. Do not assume local work has been pushed. Preserve older unrelated Git stashes.

## 4. Repository architecture at release

```text
PH-Debt-Clock/
  index.html
  style.css
  script.js
  favicon.svg
  README.md
  CHANGELOG.md
  LICENSE
  .gitignore
  requirements.txt
  assets/brand/
    logo.svg
    logo-light.svg
    logo-512.png
    og-image.png
  docs/
    BRAND_GUIDELINES.md
    ROADMAP.md
    LLM_Context.md          # this post-release handover file
  data/raw/
    NG-Debt-web_June2026.xlsx
    NG-Debt-web_Sept2026.xlsx
    OSDEBT_1993-2025.xlsx
    2_Table A - Population and Annual PGR for the Philippines and its Regions, Provinces, and HUCs_0.xlsx
  data/processed/
    ph_debt_history.csv
    ph_debt_history.json
    ph_debt_history_full.csv
    ph_debt_history_full.json
  scripts/
    build_debt_history.py
    build_historical_debt.py
  vendor/
    chart.umd.min.js
    Chart.js-LICENSE.txt
    fonts/Geist.woff2
    fonts/GeistMono.woff2
    fonts/OFL.txt
```

HTML5, CSS, vanilla JS, Chart.js 4.6.2, self-hosted Geist/Geist Mono 1.7.2. `requirements.txt` pins `openpyxl==3.1.5`; observed transitive dependency et-xmlfile 2.0.0. Python is for offline data processing and local HTTP serving, not a production backend. All dashboard resources and fetch URLs are relative to the project root; social image and website metadata use absolute HTTPS production URLs. Do not replace relative resource paths with `/assets/...` or `/data/...` when hosting under `/PH-Debt-Clock/`.

## 5. Dataset checkpoint and methodology

The latest **included** Treasury snapshot is September 30, 2026. This is not a claim that September is the most recent release available today. Check BTr before the next refresh.

| Metric | V1.0.0 baseline |
|---|---:|
| National Government outstanding debt | PHP 19,660,294,300,000 |
| Domestic debt | PHP 13,248,308,300,000 |
| External debt | PHP 6,411,986,000,000 |
| Domestic / external shares | 67.39% / 32.61% |
| Official population, July 1, 2024 | 112,729,484 |
| Debt per citizen (rounded) | PHP 174,402 |
| Estimated rate (rounded) | PHP 89,998/second |
| Recent dataset | April–September 2026, six observations |
| Full dataset | January 1993–September 2026, 405 monthly observations |
| First historical debt total | PHP 959,041,000,000 (January 31, 1993) |

Sources (direct links used in website):
- BTr outstanding debt: https://www.treasury.gov.ph/?page_id=12407
- PSA 2024 census: https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president
- Presidential tenure: https://lawphil.net/administ/tenure.html

Methodology:
- Rate = (last total − first total) / elapsed seconds between recent reporting snapshots. April 30 baseline PHP 18,470,595,300,000; September 30 baseline PHP 19,660,294,300,000. Six observations span five months. JavaScript uses reporting dates at 23:59:59 PHT; compute the unrounded rate before displaying it.
- Live estimate = latest official debt + rate × elapsed seconds since reporting cutoff; floor at zero. This is not an actual live balance; the official snapshot remains distinct. No ML model is deployed.
- Official debt per citizen = latest official debt / fixed official population, rounded to the nearest peso.
- Estimated live debt per citizen = estimated live national debt / fixed official population, displayed with two decimal places and updated using the existing counter timer.
- Both figures are statistical per-capita equivalents, not personal financial liabilities. Population projections have not been implemented.
- Historical charts show official published monthly totals, not live estimates. Administration transitions provide context, not causal attribution.
- BTr source values in millions of pesos converted to integer pesos with Decimal; preserve published totals. Full dataset records use `month` (YYYY-MM), `date` (YYYY-MM-DD), `domestic_debt_php`, `external_debt_php`, `total_debt_php`; JSON contains `metadata` and `records`.
- One documented rounding exception: January 2014, domestic + external − official total = −PHP 1,000,000. Preserve official total and metadata (`rounding_tolerance_php: 1000000`, explicit exception). Do not silently correct official figures.
- September refresh: BTr sheet `2026`, primary outstanding debt only, headings in row 5, domestic row 7, external row 15, total row 24 in that workbook. Supplemental contingent/guaranteed debt excluded. Historical repeated month headings resolved using rightmost positive reconciled source column. Reinspect structure on subsequent workbooks, do not hard-code assumptions for other years without validation.
- V1.0 validation confirmed no changes to tracked datasets and scripts relative to V0.9.5; counts, metadata and first/last records inspected. Not a new row-by-row audit against original workbooks.

Rebuild both datasets when updating a supported 2026 workbook:

```powershell
.\.venv\Scripts\python.exe scripts\build_debt_history.py data/raw/NG-Debt-web_Sept2026.xlsx
.\.venv\Scripts\python.exe scripts\build_historical_debt.py data/raw/NG-Debt-web_Sept2026.xlsx
```

Replace filename with verified new source workbook when appropriate. Keep raw files unchanged and retain provenance. Both scripts accept a required source argument; some docstrings/default references still mention June 2026. Extractor still specifically supports 2026 and full historical loader combines 1993–2025 with 2026; automatic year rollover and cross-year rolling windows are unresolved. Do not blindly run on 2027 files. Check source permissions and redistribution terms before publishing additional raw or derived files.

## 6. Frontend behavior to preserve

- Navigation anchors: `#overview`, `#debt-analytics`, `#methodology`, `#sources`.
- `loadDebtChartsFromJSON()` loads and validates recent JSON, sets official baseline, date, rate, per-capita and composition, updates methodology and starts counter; full loader starts only after primary success.
- `loadFullDebtHistory()` validates full history and documented rounding exceptions and checks consistency with recent latest snapshot; `displayHistoricalPeriod()` provides 1Y/5Y (default)/10Y/all. At checkpoint: 1Y Oct 2025–Sep 2026; 5Y Oct 2021–Sep 2026; 10Y Oct 2016–Sep 2026; all Jan 1993–Sep 2026.
- If full history unavailable, retain recent chart and disable full-history filters with status warning. If primary unavailable, mark data unavailable and do not start counter/full fetch. Re-test failure paths after relevant changes.
- `estimatedDebtNow()`, `buildMechanicalOdometer()`, `updateMechanicalOdometer()`, `animateMechanicalOdometer()`, `startCounter()` manage live debt. Timer 1 second, skips visual updates in hidden tabs and when paused; resumes immediately. `updateAccessibleDebtLabel()` updates meaningful label with `aria-live="off"`; digit visuals aria-hidden. Reduced motion switches to plain number and disables chart motion. Pause also suspends decorative animation.
- Historical chart uses administration markers and context toggle `#show-administrations`; current incumbent context determined from first visible month-end. Dates: Ramos June 30 1992; Estrada June 30 1998; Arroyo Jan 20 2001; Aquino III June 30 2010; Duterte June 30 2016; Marcos Jr June 30 2022. Verify changes to chronology from official records. Mark transition month, not causal responsibility.
- Composition chart center displays official total; proportional bar and percentages reflect official snapshot. Legend cannot hide segments. Chart canvas accessible descriptions update with data. No complete accessible monthly data table yet.
- Cursor glow coalesced by requestAnimationFrame, reduced-motion support; CSS focus outlines; self-hosted defer scripts in order Chart.js then script.js.
- CSP in HTML head before resource references: `default-src 'none'; script-src 'self' https://static.cloudflareinsights.com/beacon.min.js; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'none'; frame-src 'none'; form-action 'none';`. Do not weaken merely to improve Lighthouse. Meta CSP cannot implement frame-ancestors or HSTS. Open Graph/Twitter metadata must be inside head exactly once; prior bug fixed in `a4dc53b`.

## 7. Approved brand and visual specifications

Source of truth: `docs/BRAND_GUIDELINES.md`. Fiscal Clock: circular silver clock ring/ticks, two horizontal strokes in peso symbol, orange quarter arc with bright endpoint; arc is decorative, not a ratio. Not a government seal. Wordmark PH silver, Debt Clock orange. Eclipse Black #050505; Dark Steel #121212; Graphite #292929; Solar Orange #FF4500; Titanium Grey #808080 (external debt), Silver #E5E5E5, Bright Silver #F5F5F5, Accent Light #FF773D; muted #A3A3A3. Domestic debt and historical line orange, external grey, total silver. Geist interface text, Geist Mono figures. Logo SVG font-independent, 72px desktop and 52px mobile; social image 1200×630 evergreen, Inter raster fallback only; 512×512 app icon. Approved 2:1 Bento Grid charts on desktop, single column at <=1000px. Solar Horizon under counter, restrained glow and motion. Maintain approved identity; do not launch another major redesign without explicit approval.

The brand guidelines' original implementation-status paragraph is stale: assets **are** integrated, committed and publicly deployed, with local and production tests passed. Update that paragraph in a post-release documentation cleanup. No trademark clearance performed.

## 8. Quality assurance and security evidence

Developer-reported tests: local Edge 14/14; production Brave 13/13; production iPhone Safari 14/14. Local Brave, mobile layout, CSP, data fallback tests also passed during development. HTTPS and Facebook sharing preview verified; Meta debugger HTTP 206 with correct image, title, description, canonical URL. Other social platforms not independently tested. Firefox and production Edge untested. No full assistive technology testing or WCAG certification.

Lighthouse laboratory benchmarks (developer screenshots):

| Environment/date | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| V0.9.5 localhost desktop, Nov 29 | 100 | 100 | 100 | 100 |
| V0.9.5 localhost mobile, Nov 29 | 94 | 100 | 100 | 100 |
| V1.0 production desktop, Nov 30 | 100 | 100 | 100 | 100 |
| V1.0 production mobile, Nov 30 | 99 | 100 | 100 | 100 |

Initial production desktop 98/100/92/100; Ready X extension console error and CSP issue. Retest with extensions disabled yielded all 100 without changing application code. Audited URL contained `utm_source=chatgpt.com`. These are lab measurements, not controlled local-vs-production comparisons or guarantees. Preserve historical benchmark attribution. No need to chase mobile 100.

- `python -m pip_audit -r requirements.txt` reported no known vulnerabilities (pip-audit 2.10.1; November 30). Tool is not an application requirement. Scan reflects resolved requirements and known advisories at audit time, not all future risks or vendor files.
- Preliminary tracked filename and `git grep` credential keyword scan returned no obvious findings. Not comprehensive secret scanning of untracked/binary/history or penetration testing.
- MIT project and Chart.js licenses inspected; Geist OFL header verified; Python package license metadata verified. Full vendor integrity hashes and source redistribution terms still need review. Public root deployment may expose tracked files as resources. Do not store secrets in repo. Gitignore covers `.venv`, `.env` variants, caches, temporary files and local reports; does not remove previously committed files.

## 9. Roadmap and next actions

`docs/ROADMAP.md` is the detailed planning source. Future versions are provisional; no fixed dates.

| Version | Focus |
|---|---|
| V1.0.0 | Released public dashboard |
| V1.0.1 | Estimated live debt per citizen |
| V1.0.2 | Website analytics and mobile performance optimization |
| V1.1 | Data engineering and automation |
| V1.2 | Economic indicators (GDP, inflation, population, rates, FX, etc.) |
| V1.3 | Fiscal analytics (debt/GDP, revenue, expenditure, deficit, debt servicing) |
| V1.4 | Exploratory data analysis and reproducible notebooks |
| V1.5 | Statistical forecasting baselines, chronological/rolling-origin validation, MAE/RMSE and uncertainty |
| V1.6 | ML feature engineering and model evaluation against baselines |
| V1.7 | AI Lab with model outputs, uncertainty and limitations |
| V2.0 | Integrated economic intelligence platform and Open Data, where permitted |

Immediate handover tasks:
1. V1.0.0 and V1.0.1 officially released. V1.0.2 production validation completed. Finalize documentation and publish the official v1.0.2 release tag. Proceed with initial livestream testing and resume V1.1 data engineering.
2. Start new session with current context and current remote/working-tree status. Create new feature branch for V1.1 when ready.
3. Review the latest official BTr release and source layout, redistribution terms and publication date; distinguish latest available from latest included. Do not assume a new workbook is available or change data without verifying it.
4. Inspect both Python build scripts and sample workbooks. Define acceptance criteria: correct units, monthly continuity, duplicate/missing handling, source provenance, preserve rounding exceptions, recent/full/CSV/JSON agreement, predictable cross-year behavior, regression tests and readable quality report. Establish reproducible manual workflow first, then evaluate automation/GitHub Actions. Review existing current-year assumptions and June-specific docstrings.
5. Maintain the public site while improving data pipeline; keep the official vs estimated distinction and independent disclaimer. Consider release freshness marker and formal data dictionary. Do not skip directly to complex ML.
6. Before forecasting: define target and horizon, ensure publication timing and revisions do not leak future information, chronological split and rolling-origin backtesting, naive and statistical baseline first, MAE/RMSE, uncertainty; compare candidate ML models only if justified by data (405 monthly observations at release). GDP and other mixed-frequency data require careful alignment. Do not infer causal effects from administration markers or correlation.

Backlog: secret scanning incl. history; vendor hashes and dependency monitoring; source licensing review; Firefox and assistive technology testing; automated regression tests; population updates; production monitoring; optional custom domain. If custom domain is acquired, verify ownership/DNS/HTTPS, update metadata and canonical links, README and repository website; verify asset paths and social previews again.

## 10. Session maintenance

At the end of meaningful work, update this file with exact version, commit/branch, dataset coverage, decisions, tested results, blockers and next action. Avoid recording unverified claims as facts. Keep roadmap for future direction, changelog for historical releases, README for public setup, brand guidelines for design, this file for AI-assisted handover. Source of truth is current code/data and official source releases, not memory alone.
